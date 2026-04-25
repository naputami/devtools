## 🎯 Project Overview

This project is a client-side Developer Utility Hub built with React + TypeScript.

The goal is to:
- provide useful developer tools (JSON formatter, JWT decoder, etc.)
- maintain clean, simple, and testable architecture
- practice agentic workflow (plan → implement → review → test)

This is a frontend-only application. Avoid adding backend unless explicitly required.

---

## 🧠 Core Principles

### 1. Prefer simplicity over abstraction
- Do not introduce unnecessary patterns (plugin systems, registries, etc.)
- Avoid premature optimization
- Only abstract when duplication appears

### 2. Separate concerns strictly
- UI layer: rendering and interaction only
- Application layer: orchestrates logic and state
- Utility layer: pure functions (no side effects)

### 3. Pure functions for transformations
All encode/decode/format logic MUST:
- be pure
- be reusable
- not depend on React or browser APIs

Examples:
- JSON formatting
- JWT decoding
- Base64 encoding

---

## 🏗️ Architecture Guidelines

### Feature-based structure

Each tool should live in its own feature module:


src/features/<tool-name>/
components/
utils/
types/


### Shared components

Reusable UI should go into:


src/components/


Examples:
- ToolShell
- InputPanel
- OutputPanel
- CopyButton
- ErrorAlert

---

## ⚙️ Development Workflow (MANDATORY)

Always follow this sequence:

### 1. PLAN
- Break down the task into small steps
- Identify files to create/update
- List edge cases
- Define acceptance criteria
- DO NOT write code yet

### 2. IMPLEMENT
- Implement only the scoped task
- Keep changes small and focused
- Do not mix multiple concerns

### 3. REVIEW
- Critically evaluate the code
- Check:
  - correctness
  - edge cases
  - naming
  - duplication
  - unnecessary complexity
- Suggest improvements BEFORE applying them

### 4. TEST
- Add or suggest tests
- Cover:
  - valid inputs
  - invalid inputs
  - edge cases
- Highlight ambiguous behavior

---

## 🧪 Testing Guidelines

- All utility functions MUST have unit tests
- Prefer testing pure logic over UI
- Test edge cases explicitly:
  - empty input
  - malformed input
  - deeply nested structures
  - unexpected types

---

## 🔐 Security & Safety Rules

### JWT tool
- Decoding is NOT verification
- Always show a warning:
  "This tool does not verify signatures"

### General
- Do not store sensitive data
- Do not send data to external APIs
- Keep all processing client-side

---

## 🧱 Code Style Rules

### TypeScript
- Use strict typing
- Avoid `any`
- Define clear types for inputs/outputs

### Naming
- Functions: verb-based (e.g., `formatJson`)
- Variables: descriptive, not abbreviated
- Components: PascalCase

### Components
- Keep components small
- Avoid deeply nested logic
- Extract logic into hooks or utils if needed

---

## 🧩 State Management

- Use React state by default
- Do NOT introduce global state libraries unless necessary
- Keep state local to feature when possible

---

## 🔁 Reusability Rules

Before creating a shared component:
- Ensure it is used in at least 2 places
- Keep it simple and generic

---

## 🚫 Anti-Patterns to Avoid

- Mixing UI and business logic
- Writing large monolithic components
- Adding libraries without justification
- Overengineering early
- Duplicating transformation logic
- Silent error handling (always show feedback)

---

## 📦 Tool Design Pattern

Each tool should follow this structure:

1. Input
   - user enters data

2. Transformation
   - call pure utility function

3. Output
   - display result or error

4. Actions
   - copy
   - clear
   - format/transform

---

## 🧠 Agent Behavior Rules

When working on this codebase:

- Always think step-by-step
- Do not jump directly into coding
- Ask for clarification if requirements are unclear
- Prefer incremental changes over large rewrites
- Explain tradeoffs when making decisions

---

## 🧾 Output Expectations

When responding:

- Be concise but precise
- Structure responses clearly
- When planning, use bullet points
- When reviewing, prioritize issues by severity
- When implementing, produce clean and readable code

---

## 🚀 Future Considerations (Do NOT implement yet)

- persistent history (localStorage)
- keyboard shortcuts
- dark mode
- improved editor (tree view for JSON)
- plugin-like extensibility (only if needed later)
- PWA support (only if needed later)

---

## 📌 Summary

This project prioritizes:
- clarity over cleverness
- simplicity over abstraction
- correctness over speed
- learning over automation

Follow the workflow. Keep things clean. Think before coding.