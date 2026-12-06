## Why

The repository describes a recipe application but does not yet contain a runnable app. [Issue #5](https://github.com/Blackurn/what-is-cooking/issues/5) establishes a minimal end-to-end foundation before Kubernetes deployment.

## What Changes

- Add a single Express application serving a plain HTML, CSS, and JavaScript client.
- Allow users to submit ingredients and receive a progressively streamed mock recipe containing those ingredients, without requiring Ollama.
- Establish the planned recipe, rewrite, and substitute route structure while leaving rewrite and substitution functionality unimplemented.
- Document local setup and verify the core flow and failure behavior.

## Capabilities

### New Capabilities

- `mock-recipe-generation`: Local application shell and streamed recipe generation using a replaceable mock.

### Modified Capabilities

None.

## Impact

- Introduces Node.js/Express application code, dependencies, tests, and local run instructions.
- Introduces the `/api/recipe` streaming endpoint and route structure for `/api/rewrite` and `/api/substitute`.
- Real Ollama inference, Kubernetes deployment, dietary rewrites, ingredient substitutions, and React migration remain out of scope.
