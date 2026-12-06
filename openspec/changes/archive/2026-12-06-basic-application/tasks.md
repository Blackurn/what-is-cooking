## 1. Application foundation

- [x] 1.1 Set up the Node.js package, Express dependency, run scripts, and test tooling.
- [x] 1.2 Create the single Express server and serve the plain HTML, CSS, and JavaScript client on port 3000 by default.
- [x] 1.3 Add separate recipe, rewrite, and substitute route modules; return explicit not-implemented responses from the latter two.

## 2. Mock recipe generation

- [x] 2.1 Implement a replaceable asynchronous generator that emits deterministic mock recipe chunks containing the submitted ingredients.
- [x] 2.2 Implement `POST /api/recipe` input validation and SSE chunk, completion, and error events; stop generation when the client disconnects.
- [x] 2.3 Build the ingredient form and incremental POST response reader, rendering text safely and displaying validation, request, and stream errors.

## 3. Verification and documentation

- [x] 3.1 Add automated server and browser-flow tests for incremental delivery, completion, ingredient reflection, and safe rendering.
- [x] 3.2 Add focused tests for empty input, failure and premature stream termination, client disconnect, and unsupported routes.
- [x] 3.3 Document prerequisites, local setup, run commands, and relevant checks; verify the instructions without Ollama or Kubernetes.
- [x] 3.4 Run applicable checks and record their results for review.

Verification: `npm ci` and `npm test` passed (5 tests, including Chromium browser flow). `npm start` served the client on port 3000 and a POST to `/api/recipe` returned chunk and done events without Ollama or Kubernetes.
