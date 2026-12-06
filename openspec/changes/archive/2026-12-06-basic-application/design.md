## Context

[Issue #5](https://github.com/Blackurn/what-is-cooking/issues/5) establishes the first runnable application. The repository currently contains architecture and design documentation but no application or test infrastructure. `ARCHITECTURE.md` describes a single Express process serving a plain client and streaming recipe responses from Ollama; this change substitutes a mock for Ollama.

## Goals / Non-Goals

**Goals:**

- Provide a runnable local application with a progressively streamed recipe flow.
- Reflect submitted ingredients in a deterministic mock response.
- Separate recipe generation from HTTP handling so a real provider can replace the mock later.
- Make unsupported routes and failed requests visible rather than reporting false success.

**Non-Goals:**

- Real model inference, Kubernetes, production deployment, and persistence.
- Implementing dietary rewrites, substitutions, or the later React migration.

## Decisions

1. **One Express process serves the UI and API.** Serve HTML, CSS, and JavaScript from the same origin and organize recipe, rewrite, and substitute routes separately, following the planned architecture. Separate frontend and backend services would add deployment complexity before it is needed.
2. **Use a local generator boundary, not a mock HTTP server.** The recipe route consumes an asynchronous stream of text chunks from a mock generator; it does not contact Ollama. A deterministic mock incorporates the provided ingredients and clearly identifies the output as mock content. An HTTP stub would add another process without proving real Ollama compatibility.
3. **Stream SSE over a POST response.** The browser submits ingredients as JSON with `fetch` and consumes the response body incrementally; native `EventSource` cannot send the required POST body. Use `text/event-stream` with JSON-encoded `chunk`, `done`, and `error` events so text containing newlines is framed safely. The client treats a closed stream without `done` as an error and does not report an incomplete response as success. Render recipe text as text, not HTML.
4. **Validate and expose failures.** Reject missing or whitespace-only ingredients before streaming, with a client-visible error. After streaming starts, send an error event when possible; if the connection ends unexpectedly, the client displays an error. Stop producing mock chunks on client disconnect. Placeholder rewrite and substitute POST routes return an explicit not-implemented response rather than a successful result.
5. **Test observable behavior.** Use focused automated tests for server responses and the browser flow, including progressive delivery before completion, ingredient reflection, empty input, failure handling, and unsupported routes. Do not rely on an installed Ollama instance or external network access.

## Risks / Trade-offs

- **A mock is not proof of Ollama compatibility** → Keep the generator boundary small and defer real integration to a separate change.
- **Streaming can be buffered or interrupted** → Flush event data as it is produced and test delivery before stream completion and premature termination.
- **Ingredient text is untrusted** → Encode event payloads as JSON and render them as text rather than HTML.
- **Proposed behavior is not implementation approval** → A person reviews and agrees scope and acceptance criteria before work starts.
