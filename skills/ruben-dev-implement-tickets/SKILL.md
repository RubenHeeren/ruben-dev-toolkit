---
name: ruben-dev-implement-tickets
description: Implement one or more tickets from this repo's issue tracker. One ticket is built in this session on the current branch. Several tickets get one subagent and git worktree each. Use when the user invokes /ruben-dev-implement-tickets, or asks to implement, build or work through tickets.
---

# Implement tickets

Read `issue-tracker.md` and `verification.md` in `Docs/agents/` or `docs/agents/`. When
`issue-tracker.md` is missing, tell the user to run `/ruben-dev-setup` and stop. Without
`verification.md`, find the build and test commands in the repo's own docs.

## Which tickets

| The user gives | Do |
|---|---|
| One key | "One ticket" below |
| Several keys | "Several tickets" below |
| Nothing | List the Ready to build candidates per `issue-tracker.md` and ask which |

## Before you build

1. `git fetch` and `git status`. Note the branch and the uncommitted files. Those files belong to
   the user or another session: never stage, stash or overwrite them.
2. Read each ticket, its comments and the code it points at.
3. Say which tickets cannot start: already done, blocked, or needs a person.
4. When a decision is missing, or the code disagrees with the ticket, settle it first. One question
   goes straight to the user. More than one goes through `/ruben-dev-interview`. A new description
   is written to the ticket only after the user's OK on the text.

## One ticket

Work in this session, on the current branch, without a subagent, worktree or plan.

1. Move the ticket to In progress, per "Confirmation" in `issue-tracker.md`.
2. Build it, following the repo's own rules.
3. Run the build and tests, and check the change yourself in the running app. `verification.md` has
   the commands.
4. Compare the result with each acceptance criterion.
5. Show the test report, per "Close". Commit, push or open a pull request only when the user asks.
   When they do, follow "How work ships" in `issue-tracker.md`. Then apply "Close" step 4 again, so
   the ticket's status follows the work.

## Several tickets

This session plans, reviews and merges. Subagents write the code.

**Running this skill on several tickets is the ask for** local worktrees, local `agent/<KEY>`
branches, and commits on them. It is also the ask for the squash commits on the current branch when
"How work ships" says commits on the current branch. A push or pull request still needs the user's
OK.

### Plan

List the files each ticket will likely touch. Tickets that share code go in one chain and run one
after another. The rest run at the same time. Show key, title, files and chain, and how many agents
start at once. Wait for the OK. That OK also covers moving these tickets to In progress, and one
comment per ticket with its result.

### Run

For each ticket that can start:

1. Create the worktree from the current commit. When each ticket gets its own pull request, start
   from `origin/<target>` after the fetch. When local commits are missing there, name them and ask
   first, because the tickets would be built without them.

   ```
   git worktree add --no-track .claude/worktrees/<KEY>/<repo> -b agent/<KEY> <start commit>
   ```

   `--no-track` keeps a later push away from the target branch.

   Use a name without `#` or spaces for the key. When `git status` shows the folder, add
   `.claude/worktrees/` to `.git/info/exclude`. When the build needs a sibling repo, give the ticket
   a worktree of that repo too, next to its own. When the branch or folder already exists, stop and
   ask. Never use `isolation: "worktree"`.
2. Give each ticket its own ports for the app, away from the default ones.
3. Move the ticket to In progress and start a background subagent.

The subagent sees only its brief, so include:

- The ticket in full, with its comments.
- Its worktree path. It works only there and never in the main checkout.
- The repo rules to read, the build and test commands, and its ports.
- The user's uncommitted files, which it stays out of.
- What was merged before it in the same area.
- Commit on `agent/<KEY>`, staging by path, with the key in the message. Never push, merge or
  switch branches.
- Test the change in the running app with its own test data, then remove that data and stop
  everything it started.
- Stop and report a question, with a recommendation, when the ticket does not settle a decision.
- Report what changed, the test results, what it could not check, and the commit hash.

### Review and deliver

As each subagent reports:

1. Read the diff against the ticket and the repo rules. Send problems back to the same subagent.
2. Pass its questions to the user, with its recommendation.
3. Deliver, per "How work ships":
   - **Commits on the current branch:** `git merge --squash agent/<KEY>`, then commit with the key.
     When an uncommitted file of the user blocks the merge, stop and ask. Resolve a conflict by hand
     and keep both changes.
   - **One pull request per ticket:** keep the branch. After the user's OK, rename it to the repo's
     pattern, push it with `git push -u origin <new name>` and open the pull request. A later ticket
     in a chain starts from this local branch without waiting for that OK, and its pull request
     says so.
4. Remove the worktree with `git worktree remove`, and then the empty `<KEY>` folder. When git
   refuses because of changes, never use `--force`: look at them and ask. Delete `agent/<KEY>` only
   after its squash commit is in the log. A pull request branch stays. Never delete a branch whose
   work is not merged.
5. Comment on the ticket, starting with `Implementation notes (AI):`, with what changed and where.
6. Start the next ticket in the chain.

When a ticket cannot be finished, leave its branch, comment on what is done and what blocks it, and
move it back to Ready to build.

### Check the whole

For commits on one branch, run the build and tests once on the merged result, and open each changed
screen. For pull requests, say that the tickets were not tested together.

## Close

1. A table: ticket, result, commit or pull request, and the riskiest part to read.
2. What was tested, how, and the result. Then a short checklist with only what no machine could
   check. Skip it when nothing is left.
3. Stop everything you started and remove your test data. List leftover worktrees and branches by
   full path.
4. A ticket moves to In review when its pull request is open. It moves to Ready to test only when
   the work is there to test: deployed, or ready to check out in a repo without a test environment.
   Until then it stays where it is. Follow "Confirmation".
5. When something still has to ship, ask one question about that step. Never deploy without an OK.
