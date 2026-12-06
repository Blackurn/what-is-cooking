import { Router } from 'express';
import { generateMockRecipe } from '../mock-recipe.js';

export function createRecipeRouter(generateRecipe = generateMockRecipe) {
  const router = Router();

  router.post('/', async (req, res) => {
    const ingredients = req.body?.ingredients;
    if (typeof ingredients !== 'string' || !ingredients.trim()) {
      return res.status(400).json({ error: 'Please enter some ingredients.' });
    }

    const controller = new AbortController();
    res.on('close', () => {
      if (!res.writableFinished) controller.abort();
    });

    res.status(200).set({
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
    });
    res.flushHeaders();
    const send = (event, data) => res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);

    try {
      for await (const chunk of generateRecipe(ingredients.trim(), { signal: controller.signal })) {
        if (controller.signal.aborted) return;
        send('chunk', { text: chunk });
      }
      if (!controller.signal.aborted) {
        send('done', {});
        res.end();
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        console.error('Recipe generation failed:', error);
        send('error', { message: 'Recipe generation failed. Please try again.' });
        res.end();
      }
    }
  });

  return router;
}
