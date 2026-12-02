---
name: ruben-dev-review-tickets
description: Review the code of one or more tickets against their acceptance criteria and for bugs, and draft review comments. Use when the user invokes /ruben-dev-review-tickets, or asks to review the code or pull request of a ticket. To test behavior, use ruben-dev-qa-tickets.
---

# Review tickets

Reads code and changes none. Never approve, request changes, merge or close on the user's behalf.

Read `issue-tracker.md` in `Docs/agents/` or `docs/agents/`. When it is missing, tell the user to run
`/ruben-dev-setup` and stop.

## Which tickets

Use the keys the user gave, one after another. A pull request link works too. With nothing, list the
In review candidates and the pull requests that ask for the user's review, and ask which.

## For each ticket

1. **Read the ticket** and its comments. List the acceptance criteria. For a bug, the criterion is
   that its steps no longer fail. When there are none, say so and list what the title promises.
2. **Find the code.** Search pull requests by key, with `gh pr list --search` or
   `az repos pr list`, then branches and commits. Skip pull requests when the repo has no host. When
   several match, ask which. When none match,
   say so and go on to the next ticket.
3. **Get the code without touching the user's work.** `git fetch`, then read with
   `git diff <target>...<branch>` and `git show <branch>:<file>`. For commits that are already on the
   target branch, read each with `git show <hash>`. An empty diff means you compared the wrong
   things. When you must build or run it, use `git worktree add --detach <folder> <commit>` and
   remove it afterwards. Code from outside the team is read only:
   never build or run it without an OK.
4. **Check it against the ticket.** Each criterion is met, partly met, missing or unclear, with the
   `file:line` that shows it. Name changes the ticket did not ask for.
5. **Look for bugs.** Run `/code-review` on the pull request or branch, without posting its
   findings. When that skill is missing, or there is no pull
   request or branch to give it, review the diff yourself. Read existing review comments,
   so nothing is said twice.
6. **Check each finding** in the code. Drop it when you cannot name the input that goes wrong.

## Report

1. One line: whether you would merge it, and the main reason.
2. A table of the criteria.
3. The findings, worst first: what goes wrong, when, `file:line`, and a suggested fix. Keep must-fix
   apart from optional. Leave out style that a tool checks.
4. What you did not check, such as running the app.

## Post

Draft two kinds of comment:

- **One review comment on the ticket**, always. It holds the verdict with a link to the pull
  request, and a table with one row per criterion and per point from the developer's comments.
  It also names changes nobody asked for, the build status and what you did not check. It ends
  with a short note for the tester that lists the open points.
- **Comments on the pull request**, each with its file and line, only for findings that must
  change the code.

Show the exact text of each and ask once which to post. After the OK, post only those, as plain
comments. Follow "Confirmation" in `issue-tracker.md` for any change to the ticket.
