# Test checklists

Shared across every project, whatever its stack. Every change ends with a test report: what you tested and the
results, then a short checklist for what is left. Trust the
user's test results. An app's own docs add what its checklists
must cover, such as a phone width.

## Before the checklist

**Verify it yourself first** where you can: run the tests, build, curl the endpoint or check the
database. The checklist is for what you could not check, and for the subjective pass.

**A checklist for the user is a taste pass plus real-device steps.** Click through every UI flow a
browser, an emulator or a simulator reaches yourself. The user gets one to three steps that take
them to where the change shows, to look for anything that feels off, also outside the change. Numbered
steps with an expected result stay only for what needs a real device.

## Before a step goes on the list

- Check whether an emulator or a simulator can do the step, per `device-testing.md`. Then the step
  is yours.
- When a step needs a real device, ask once which devices the user has at hand.
- Say which build each device needs, and what it takes to get there.

## What a checklist covers

- Desktop (1920x1080) and phone (iPhone 12 Pro, 390x844) where it matters.
- UX quality next to the function, the part automated checks cannot judge:
  - **Alignment and layout**: grouped elements, consistent spacing, an ellipsis instead of
    overflow.
  - **Visual hierarchy**: the primary action stands out, secondary actions stay quiet.
  - **Flow and feedback**: a logical order, feedback on every state change, empty states, a way
    back from an error.
  - **Touch**: targets of at least 44x44px, no destructive action one stray tap away, nothing
    that only shows on hover.
- A change with no UI (an SDK, an endpoint, an MCP tool) gets the pastable command or code that
  exercises it, and what to expect.

## Pastable inputs

A checklist gives inputs to paste, never descriptions. "Try an empty name" is useless. "Paste
this 300-character string" is testable.

- Give the concrete string. Do not make the user build a 300-character string himself.
- When an input cannot go through the UI, such as a newline that a single-line input strips,
  give a full DevTools `fetch(...)` snippet. Use placeholders for ids and the JWT, and say what
  to put in.
- Give the expected result for each input: the status code and the message body.
- Give every typed or pasted value, titles and multi-line descriptions included, in its own
  fenced block. When the value needs formatting that paste cannot carry, such as bold or a
  list, give the plain text and name the one formatting action.

## Numbered click paths

Number every action 1. 2. 3., never with letters or bullets. Keep bullets for unordered
expectations, outside the numbered list. When an action has a fenced code block, write it as
its own paragraph with an escaped dot ("1\.") and put the block after it, so the chat keeps the
numbering.

## Edge-case test data

Use these whenever you stress a string input.

| Case | Value to paste | What it stresses |
|---|---|---|
| Unicode and quotes | `Café "résumé" 日本語.pdf` | UTF-8 handling, header sanitization, `"` in filenames |
| Whitespace only | `   ` (3 spaces) | Trim then reject |
| Just over 255 chars | `a` × 252 + `.pdf` (= 256) | Length boundary |
| Clearly oversized | `a` × 296 + `.pdf` (= 300) | Length far over limit |
| Header injection probe | `evil\r\nX-Injected: yes.pdf` (via fetch) | CR/LF rejection |
| NUL byte | `foo\0bar.pdf` (via fetch) | Control-char rejection |
| Emoji and RTL | `📎مرحبا.pdf` | Surrogate pairs, right-to-left text |
| SQL-injection probe | `'; DROP TABLE x; --` | Parameterized query sanity |
| XSS probe | `<script>alert(1)</script>` | Output encoding sanity |
| Path traversal | `../../etc/passwd` | Filename to blob key sanitization |
