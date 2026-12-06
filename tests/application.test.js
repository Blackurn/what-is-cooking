import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { chromium } from 'playwright';
import { createApp } from '../src/server/app.js';

async function startServer(t, generateRecipe) {
  const server = createApp({ generateRecipe }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => {
    server.closeAllConnections();
    return new Promise((resolve) => server.close(resolve));
  });
  return `http://127.0.0.1:${server.address().port}`;
}

function post(url, ingredients) {
  return fetch(`${url}/api/recipe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ingredients }),
  });
}

test('server serves the client and rejects empty input and unsupported operations', async (t) => {
  const url = await startServer(t);
  const page = await fetch(url);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /What is Cooking/);
  for (const ingredients of ['', '  ', undefined, 42]) {
    const response = await post(url, ingredients);
    assert.equal(response.status, 400);
    assert.match((await response.json()).error, /ingredients/i);
  }
  for (const endpoint of ['rewrite', 'substitute']) {
    const response = await fetch(`${url}/api/${endpoint}`, { method: 'POST' });
    assert.equal(response.status, 501);
    assert.match((await response.json()).error, /not implemented/i);
  }
});

test('recipe chunks arrive before explicit completion and reflect ingredients', async (t) => {
  const url = await startServer(t);
  const response = await post(url, 'tomatoes\npasta');
  assert.match(response.headers.get('content-type'), /text\/event-stream/);
  const reader = response.body.getReader();
  const first = await reader.read();
  const initial = new TextDecoder().decode(first.value);
  assert.match(initial, /event: chunk/);
  assert.doesNotMatch(initial, /event: done/);
  let rest = '';
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    rest += new TextDecoder().decode(value);
  }
  assert.match(initial + rest, /Mock recipe/);
  assert.match(initial + rest, /tomatoes\\npasta/);
  assert.match(rest, /event: done/);
});

test('generation failures are reported as SSE errors', async (t) => {
  async function* fail() {
    yield 'partial';
    throw new Error('test failure');
  }
  const url = await startServer(t, fail);
  const response = await post(url, 'pasta');
  const body = await response.text();
  assert.match(body, /event: chunk/);
  assert.match(body, /event: error/);
  assert.doesNotMatch(body, /event: done/);
});

test('disconnect aborts the generator', async (t) => {
  let onAbort;
  const aborted = new Promise((resolve) => { onAbort = resolve; });
  async function* waitForDisconnect(_ingredients, { signal }) {
    yield 'first';
    if (!signal.aborted) await once(signal, 'abort');
    onAbort();
  }
  const url = await startServer(t, waitForDisconnect);
  const controller = new AbortController();
  const response = await fetch(`${url}/api/recipe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ingredients: 'pasta' }),
    signal: controller.signal,
  });
  await response.body.getReader().read();
  controller.abort();
  await Promise.race([
    aborted,
    new Promise((_, reject) => setTimeout(() => reject(new Error('Generator was not aborted')), 2000)),
  ]);
});

test('browser renders chunks safely before completion and displays failures', async (t) => {
  let release;
  const gate = new Promise((resolve) => { release = resolve; });
  async function* controlled(ingredients) {
    yield `Mock recipe: ${ingredients}`;
    await gate;
    yield '\nMethod: Cook.';
  }
  const url = await startServer(t, controlled);
  const browser = await chromium.launch({ headless: true });
  t.after(() => browser.close());
  const page = await browser.newPage();
  await page.goto(url);
  await page.locator('#ingredients').fill('<img src=x onerror=alert(1)>');
  await page.getByRole('button', { name: 'Generate recipe' }).click();
  await page.getByText('Mock recipe: <img src=x onerror=alert(1)>').waitFor();
  assert.equal(await page.locator('#recipe img').count(), 0);
  assert.match(await page.locator('#status').textContent(), /Generating/);
  release();
  await page.getByText('Mock recipe complete.').waitFor();
  assert.match(await page.locator('#recipe').textContent(), /Method: Cook/);

  await page.locator('#ingredients').fill('   ');
  await page.getByRole('button', { name: 'Generate recipe' }).click();
  assert.match(await page.locator('#error').textContent(), /enter some ingredients/i);

  const failures = [
    { status: 400, contentType: 'application/json', body: JSON.stringify({ error: 'Request rejected' }), message: 'Request rejected' },
    { status: 200, contentType: 'text/event-stream', body: 'event: error\ndata: {"message":"Generation failed"}\n\n', message: 'Generation failed' },
    { status: 200, contentType: 'text/event-stream', body: 'event: chunk\ndata: {"text":"partial"}\n\n', message: 'ended before completion' },
  ];
  for (const failure of failures) {
    await page.route('**/api/recipe', (route) => route.fulfill(failure));
    await page.locator('#ingredients').fill('pasta');
    await page.getByRole('button', { name: 'Generate recipe' }).click();
    await page.getByRole('alert').getByText(failure.message, { exact: false }).waitFor();
    assert.match(await page.locator('#status').textContent(), /did not complete/);
    await page.unroute('**/api/recipe');
  }
});
