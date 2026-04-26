# Developer Utility Hub

A client-side React + TypeScript utility hub for common developer tasks. The app keeps all transformations local in the browser and organizes each tool as a focused feature module with pure utility functions behind the UI.

## Current Tools

- JSON formatter + validator: formats valid JSON, validates input, reports parse errors, and supports copying formatted output.
- JWT decoder: decodes compact JWT header and payload sections for inspection and supports copying each decoded section.

Planned navigation placeholders currently exist for Base64 and URL encode/decode tools, but those tools are not implemented yet.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Vitest
- ESLint

## Getting Started

Install dependencies:

```sh
npm install
```

Start the development server:

```sh
npm run dev
```

Create a production build:

```sh
npm run build
```

Run linting:

```sh
npm run lint
```

Run tests:

```sh
npm run test
```

## Project Structure

```text
src/
  components/
    ToolWorkspace.tsx
    ui/
  features/
    json-formatter-validator/
      components/
      types/
      utils/
    jwt-decoder/
      components/
      types/
      utils/
  lib/
```

Each tool should live under `src/features/<tool-name>/`. UI components render and handle interaction, while transformation logic belongs in pure functions under `utils/`.

## Development Guidelines

- Keep the app frontend-only unless a task explicitly requires otherwise.
- Prefer simple, feature-based modules over broad abstractions.
- Keep transformation logic pure and independent of React or browser APIs.
- Add unit tests for utility functions and edge cases.
- Surface validation and copy failures clearly in the UI.
- Do not store or send user input to external services.

## JWT Safety Note

The JWT decoder only decodes token sections for local inspection. It does not verify signatures and must not be used to determine whether a token is trusted.
