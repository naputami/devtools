# JWT Decoder PRD

Reference: `prd/developer-utility-hub-prd.md`

## 1. Problem Definition

Developers often need to inspect JSON Web Tokens copied from browser storage, API requests, logs, test fixtures, and  
 authentication debugging sessions. JWTs are compact and base64url-encoded, so their header and payload are difficult to  
 read directly.

This feature is for frontend developers, backend developers, QA engineers, DevOps engineers, support engineers, and  
 students who need a fast, local-only way to decode a compact JWT for inspection.

It matters because JWT contents may include sensitive data, and users should not need to paste tokens into third-party  
 tools. It also matters because decoding a token is not the same as verifying it. The tool must make token contents  
 readable while clearly warning that decoded output does not prove the token is valid or trusted.

Assumption for this PRD: the MVP supports compact JWT strings with three dot-separated sections. It decodes and displays
only the header and payload. It does not verify signatures.

## 2. Goals and Non-Goals

### Goals

- Let users paste or type a compact JWT.
- Decode the JWT header and payload for inspection.
- Display decoded header and payload separately as readable JSON.
- Show clear feedback for successful, malformed, and empty-input states.
- Always show the warning: This tool does not verify signatures.
- Keep all processing fully client-side.
- Keep the MVP small, predictable, and easy to test.  


### Non-Goals

- Signature verification
- JWK fetching or remote key lookup
- Token generation, signing, or editing
- Expiry monitoring or auth workflow handling
- Trust scoring or validity status
- Persistence, token history, or localStorage usage
- File import or export
- Advanced editor behavior
- Token diffing or comparison
- Backend services or external API calls  


## 3. User Scenarios

1. A frontend developer pastes a JWT from browser storage and decodes the payload to inspect user claims during local  
   debugging.
2. A backend developer pastes a token from an API request and checks whether expected issuer, audience, and subject  
   claims are present.
3. A QA engineer pastes a token from a failing test session and confirms whether the expected role or permission claim is included.
4. A DevOps engineer inspects a token from a log sample without sending token contents outside the browser.
5. A student pastes a sample compact JWT and learns how header, payload, and signature sections differ.  


## 4. Functional Requirements

### Input and Output

- The tool must provide a text input area for a compact JWT string.
- The tool must trim leading and trailing whitespace before decoding.
- The tool must treat whitespace inside token sections as invalid input.
- The tool must provide separate output areas for decoded header and decoded payload.
- The tool must provide visible feedback for decoded, malformed, and empty-input states.
- The tool must always display the warning: This tool does not verify signatures.  


### User Actions

- The user must be able to trigger Decode.
- The user must be able to trigger Copy Header when decoded header output exists.
- The user must be able to trigger Copy Payload when decoded payload output exists.
- The user must be able to trigger Clear.  


### Decoding Behavior

- When the user triggers Decode, the tool must split the trimmed input into exactly three dot-separated sections.
- The tool must base64url-decode only the header and payload sections.
- The tool must parse decoded header and payload content as JSON.
- The tool must show decoded header and payload as readable, consistently formatted JSON.
- The tool must not decode, validate, trust-score, or verify the signature section.
- The tool must not mutate the user's original input during decoding.  


### Error Behavior

- If the input is empty or whitespace only, Decode must show clear guidance to enter a JWT.
- If the token does not contain exactly three dot-separated sections, the tool must show a malformed-token error.
- If the header section is empty, invalid base64url, or not valid JSON, the tool must show a header-specific error.
- If the payload section is empty, invalid base64url, or not valid JSON, the tool must show a payload-specific error.
- If the signature section is empty, the tool must still decode header and payload, while keeping the non-verification  
  warning visible.
- If decoding fails, the tool must not show stale decoded output as if it applies to the current input.
- If the user triggers a copy action without available decoded output, the tool must show a clear, non-destructive  
  message.
- If the user triggers Clear, the tool must reset input, output, and transient feedback to the default empty state while
  preserving the persistent warning.  


## 5. UX Requirements

- The tool must clearly communicate that it decodes compact JWTs for inspection only.
- The signature non-verification warning must be visible without requiring user interaction.
- The main task flow must remain obvious: enter token, decode, review header and payload, copy needed output.
- Error feedback must identify whether the token structure, header, or payload caused the failure.
- Header and payload output should be visually distinct so users can inspect each section independently.
- The UI must make it clear that processing happens locally in the browser.
- Core actions must remain usable on both desktop and mobile layouts.
- The feature should avoid unnecessary loading indicators for normal usage because decoding is expected to be immediate.

## 6. Technical Constraints

- The feature must run entirely client-side in the browser.
- Core JWT splitting, base64url decoding, JSON parsing, and formatting logic must be implemented as pure TypeScript  
  functions.
- Core transformation logic must not depend on React, browser DOM APIs, component state, network calls, or side effects.
- The feature must remain consistent with the project's feature-based frontend architecture.
- The MVP should avoid new libraries unless native behavior is insufficient for correct base64url decoding.
- The core utility logic must be testable independently from the UI.
- Sensitive token input must not be persisted automatically.  


## 7. Edge Cases

- Empty or whitespace-only input must show guidance instead of producing no visible response.
- Leading and trailing whitespace around a pasted token must not cause failure.
- Whitespace inside token sections must produce a malformed-token or decoding error.
- Tokens with fewer or more than three dot-separated sections must be rejected as malformed.
- Tokens with an empty header or payload section must show a clear section-specific error.
- Tokens with invalid base64url characters in the header or payload must show a clear section-specific decoding error.
- Tokens whose decoded header or payload is not valid JSON must show a clear section-specific parsing error.
- Tokens with valid header and payload but an empty or non-empty signature section must still decode header and payload  
  while showing the non-verification warning.
- Previously decoded output must be replaced after a successful decode of a new token.
- Failed decoding must clear or invalidate previous decoded output.
- Large pasted tokens should remain stable and should not produce partial or misleading output.
- Repeated decode actions on unchanged input should keep feedback consistent and predictable.
- Copying with no decoded output available must not fail silently.  


## 8. Acceptance Criteria

- A user can enter a compact JWT into the tool.
- A user can decode a valid compact JWT and see readable, consistently formatted header JSON.
- A user can decode a valid compact JWT and see readable, consistently formatted payload JSON.
- The tool trims leading and trailing whitespace before decoding.
- The tool always displays: This tool does not verify signatures.
- Empty input produces explicit guidance when the user attempts decoding.
- A token without exactly three dot-separated sections produces a visible malformed-token error.
- Header-specific decoding or parsing failures produce visible header-specific errors.
- Payload-specific decoding or parsing failures produce visible payload-specific errors.
- A token with an empty signature section can still decode header and payload when both are valid.
- Failed decoding does not leave stale decoded output presented as current output.
- Decoded header output can be copied when present.
- Decoded payload output can be copied when present.
- Clear resets input, output, and transient feedback while keeping the warning visible.
- The feature works without backend or network dependency.
- The UI communicates that processing is local to the browser.
- Core JWT decoding logic is implemented as pure functions and is covered by unit tests.  


## 9. Future Enhancements

- Claim helper display for common fields such as iss, sub, aud, exp, nbf, and iat
- Human-readable timestamp rendering for time-based claims
- Optional local-only sample token for learning mode
- Signature verification as a separate feature PRD
- Token comparison or diffing
