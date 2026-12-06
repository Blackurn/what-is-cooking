import express from 'express';
import { fileURLToPath } from 'node:url';
import { createRecipeRouter } from './routes/recipe.js';
import rewriteRouter from './routes/rewrite.js';
import substituteRouter from './routes/substitute.js';

export function createApp(options = {}) {
  const app = express();
  app.use(express.json());
  app.use('/api/recipe', createRecipeRouter(options.generateRecipe));
  app.use('/api/rewrite', rewriteRouter);
  app.use('/api/substitute', substituteRouter);
  app.use(express.static(fileURLToPath(new URL('../client', import.meta.url))));
  return app;
}
