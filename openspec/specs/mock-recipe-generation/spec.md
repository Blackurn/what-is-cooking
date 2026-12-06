## Purpose
Define the local mock recipe generation application.

## Requirements

### Requirement: Local application shell
The system SHALL run a single Express process on port 3000 by default and serve a plain HTML, CSS, and JavaScript client without requiring Ollama or Kubernetes.

#### Scenario: Start locally
- **WHEN** a user follows the documented local setup and starts the application
- **THEN** the browser can load the client from the application and no Ollama or Kubernetes service is required

### Requirement: Mock recipe stream
The system SHALL accept ingredients through `POST /api/recipe` and stream a deterministic, clearly identified mock recipe containing the submitted ingredients using Server-Sent Events. The mock SHALL NOT connect to Ollama.

#### Scenario: Generate a mock recipe
- **WHEN** a user submits non-empty ingredients
- **THEN** the client displays recipe text containing those ingredients incrementally before generation completes
- **AND** the response identifies the recipe as mock content and completes explicitly

#### Scenario: Replaceable generator
- **WHEN** the server generates a recipe
- **THEN** the route uses a generator boundary separate from HTTP handling so the mock can be replaced later

### Requirement: Input and stream errors
The system SHALL reject missing or whitespace-only ingredients and SHALL make request failures, generation errors, and premature stream termination visible to the user without presenting an incomplete result as successful.

#### Scenario: Empty ingredients
- **WHEN** a user submits missing or whitespace-only ingredients
- **THEN** the request is rejected and the client displays a helpful error instead of a recipe

#### Scenario: Stream failure
- **WHEN** generation fails or the stream ends before its completion signal
- **THEN** the client displays an error instead of indicating a successful completed recipe

#### Scenario: Client disconnects
- **WHEN** the client disconnects during generation
- **THEN** the server stops producing mock chunks for that request

### Requirement: Safe ingredient display
The system SHALL handle submitted ingredients as text and SHALL NOT interpret them as HTML in the recipe display.

#### Scenario: Ingredients contain HTML-like text
- **WHEN** ingredients include HTML-like text
- **THEN** the client displays the text without executing or rendering it as markup

### Requirement: Unsupported route behavior
The application SHALL provide separate route structure for `/api/rewrite` and `/api/substitute` without claiming those operations are implemented.

#### Scenario: Unsupported operation requested
- **WHEN** a client sends a POST request to either unsupported route
- **THEN** the server responds with an explicit not-implemented status and message

### Requirement: Local setup documentation
The repository SHALL document the prerequisites and commands needed to install dependencies, start the application, and run its relevant checks locally.

#### Scenario: Follow local instructions
- **WHEN** a developer follows the setup instructions
- **THEN** they can start the mock application and run the documented checks without Ollama or Kubernetes
