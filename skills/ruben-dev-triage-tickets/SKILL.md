---
name: ruben-dev-triage-tickets
description: Triage one or more backlog tickets in this repo's issue tracker and decide what happens to each - ready to build, needs info, or drop. Use when the user invokes /ruben-dev-triage-tickets or asks to triage or refine tickets or the backlog.
---

# Triage tickets

Sort only. Never start building. Read `issue-tracker.md` in `Docs/agents/` or `docs/agents/`. When it
is missing, tell the user to run `/ruben-dev-setup` and stop.

## Which tickets

Use the keys the user gave. With none, list the Backlog candidates per `issue-tracker.md`, oldest
first, one line each, and ask which to triage. Put tickets that wait for info or are blocked in
their own group, and say whether anything changed.

## For each ticket

1. Read the ticket, its comments and the code it is about. It may already be fixed or half built.
2. For a bug, try to confirm it in the code. No clear steps and no proof means it needs info.
3. Pick one outcome. When only one question stands in the way, ask the user that question now.

| Outcome | What happens |
|---|---|
| Ready for an agent | The description says what to build, the acceptance criteria and the files involved. Move to Ready to build, with that label |
| Needs a person | The same, plus why an agent cannot do it. Move to Ready to build, with that label |
| Needs info | Stays in Backlog, with that label and a comment with the exact questions |
| Drop | Close or delete, with the reason |
| Not sure | Stays as it is |

4. For a ticket that is worth building but vague, offer `/ruben-dev-interview`. Keep facts from the
   reporter. What is not part of the spec moves to a comment.

Skip a label that `issue-tracker.md` maps to "none". Triage comments start with
`Triage notes (AI):`.

## Apply

Show one table with key, outcome, changes and reason. Then follow "Confirmation" in
`issue-tracker.md`: by default, one OK covers the table. A delete always needs its own OK, with the
tickets named. When the user says "move X" or "drop Y", those words are the OK for that change.
