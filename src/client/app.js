const form = document.querySelector('#recipe-form');
const ingredients = document.querySelector('#ingredients');
const recipe = document.querySelector('#recipe');
const status = document.querySelector('#status');
const error = document.querySelector('#error');
const button = form.querySelector('button');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  error.hidden = true;
  error.textContent = '';
  recipe.textContent = '';
  const value = ingredients.value.trim();
  if (!value) {
    status.textContent = '';
    error.textContent = 'Please enter some ingredients.';
    error.hidden = false;
    return;
  }

  button.disabled = true;
  status.textContent = 'Generating your mock recipe...';
  try {
    const response = await fetch('/api/recipe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ingredients: value }),
    });
    if (!response.ok) {
      const body = await response.json();
      throw new Error(body.error || 'The recipe request failed.');
    }
    if (!response.body) throw new Error('The recipe stream is unavailable.');

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let complete = false;
    while (true) {
      const result = await reader.read();
      buffer += decoder.decode(result.value, { stream: !result.done });
      buffer = buffer.replace(/\r\n/g, '\n');
      let end;
      while ((end = buffer.indexOf('\n\n')) !== -1) {
        const frame = buffer.slice(0, end);
        buffer = buffer.slice(end + 2);
        let type = 'message';
        const data = [];
        for (const line of frame.split('\n')) {
          if (line.startsWith('event:')) type = line.slice(6).trim();
          if (line.startsWith('data:')) data.push(line.slice(5).trimStart());
        }
        if (!data.length) continue;
        const payload = JSON.parse(data.join('\n'));
        if (type === 'chunk') recipe.textContent += payload.text;
        if (type === 'error') throw new Error(payload.message || 'Recipe generation failed.');
        if (type === 'done') complete = true;
      }
      if (result.done) break;
    }
    if (!complete) throw new Error('The recipe stream ended before completion.');
    status.textContent = 'Mock recipe complete.';
  } catch (err) {
    status.textContent = 'Recipe generation did not complete.';
    error.textContent = err.message || 'The recipe request failed.';
    error.hidden = false;
  } finally {
    button.disabled = false;
  }
});
