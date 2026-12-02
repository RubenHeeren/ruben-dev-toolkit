---
name: ruben-dev-create-ticket
description: Create a ticket in this repo's issue tracker, after a check for duplicates and an optional interview. Use when the user invokes /ruben-dev-create-ticket or asks to file a ticket or issue for this repo.
---

# Create a ticket

Read `issue-tracker.md` in `Docs/agents/` or `docs/agents/`. When it is missing, tell the user to run
`/ruben-dev-setup` and stop. It names the operations, statuses, labels and writing rules used below.

1. **Draft.** Write a short title and a description of one to three sentences. Ask what the ticket
   is about when the user did not say.
   - A bug also needs steps, what happens and what should happen.
   - A feature also needs acceptance criteria: what must be true when it is done.
   - Never put a secret or customer data in a ticket.
2. **Check for duplicates.** Search the open tickets. When one matches, offer to comment on it.
3. **Offer an interview**, for a feature only, with one question. On yes, run
   `/ruben-dev-interview`. Its summary becomes the description. When one already ran on this topic,
   offer that summary instead.
4. **Pick one type**, the first that fits: something behaves wrong is a bug, something new is
   possible is a feature, anything else is a chore. Use the closest name the tracker has.
5. **Show the ticket** exactly as it will be created, in the Backlog status, and wait for the OK.
6. **Create it** and reply with its link.

For several tickets, show them all and take one OK. Create them in the order they should be built.
