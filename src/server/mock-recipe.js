import { setTimeout as delay } from 'node:timers/promises';

export async function* generateMockRecipe(ingredients, { signal }) {
  const chunks = [
    'Mock recipe: Kitchen cupboard meal\n\n',
    `Ingredients:\n${ingredients}\n\n`,
    'Method:\n1. Prepare the ingredients.\n',
    '2. Cook together until ready to serve.\n',
  ];

  for (const chunk of chunks) {
    await delay(200, undefined, { signal });
    yield chunk;
  }
}
