---
name: ruben-dev-qa-tickets
description: Test the behavior of one or more tickets against what they promise, with screenshots and a result table, then report on the ticket and move it. Use when the user invokes /ruben-dev-qa-tickets, or asks to QA, test, verify or retest tickets. To review code, use ruben-dev-review-tickets.
---

# QA tickets

Test only. Never fix a failure during the run.

Read `issue-tracker.md` and `verification.md` in `Docs/agents/` or `docs/agents/`. When
`issue-tracker.md` is missing, tell the user to run `/ruben-dev-setup` and stop. Without
`verification.md`, ask for the test address before you change anything. For how to drive each
platform, read `../../rules/device-testing.md`, relative to this file.

## Principles

- **OK means you saw it work.** A guess, or reading the code, is "Not tested".
- **Ask before "Not tested".** The user may be able to help, such as with a login or a device.
- **One result per check**: OK, NOT OK or Not tested. Reasons go under Remarks.
- **Retest every earlier NOT OK** in its own row.
- **Every list has a regression row**: something nearby that must still work.
- **Take screenshots while you test**, so the proof matches the result.
- **An agent's earlier OK is a hint.** It never replaces the user's sign-off.

## What you may change

On a test environment you may create and change data without asking, within these limits:

- **Test addresses only.** Send calls and changes only to the hosts under "Test addresses" in
  `verification.md`. Refuse any other host. Reading production logs is allowed when
  `verification.md` says how.
- **Nothing reaches real people.** Skip an action that sends an email, text, push notification or
  payment, or calls an outside system, unless `verification.md` says that channel is off or
  sandboxed on test. Report the skipped check as "Not tested".
- **Nothing really breaks.** Ask before bulk deletes, resets, or changes to what is listed under
  "Shared on test".
- **Customer data stays masked** in reports, attachments and anything you send to test.

Note what you changed. Put existing records back, and remove your own test data unless the proof
needs it.

## Which tickets

Use the keys the user gave, one after another. With none, list the Ready to test candidates per
`issue-tracker.md`, highest priority first, and ask which.

## 1. Read

Read the ticket, its comments and its earlier test results. Find the commits or pull request, and
read which files changed. List what the ticket promises.

## 2. Find the build

Check whether the ticket is deployed, per `verification.md`.

- **Deployed:** test there, and note the version.
- **No test environment:** test the ticket's newest commit locally, also when it is not pushed.
- **Not deployed:** offer to test the branch locally. Code from outside the
  team needs the user's OK before you run it. Otherwise say what is missing and go to the next
  ticket.

For a local test, run `git worktree add --detach <folder> <commit>` and work there, so the user's
files stay as they are. Name the commit in the report.

Say so when the ticket was never moved to Ready to test. Move the ticket to Testing when the team uses that status, per "Confirmation".

## 3. Write the check list

One row per promise, plus the retest and regression rows. Add edge cases the change makes likely:
empty, very long, wrong rights, offline, double click. Give each row the cheapest place that really
proves it: an API call, a browser, an emulator, or a real device for what nothing else covers.

Show the list before you test. Go on without waiting, unless something is unclear.

## 4. Test

Run every row a machine can reach. For a failure, repeat it once, then write the steps, what you
expected and what happened. Also check the logs for new errors since the deploy.

**Optional API replay**, only when `verification.md` has that section and the change touches the API:

1. Read the recent production calls from the logs. Mask customer values.
2. Replay them on a test address. Start with reads. Replay a write only within "What you may
   change".
3. A call that worked in production and fails on test may be a regression. First rule out data or
   settings that differ between the two.

## 5. Report

| # | Check | Result | Remarks |
|---|---|---|---|
| 1 | <what was checked> | OK | <where, and which screenshot> |

Use the format and language from "Report format" in `verification.md` when it has one. Above the
table, put the build, the environment and one line with the overall result. Start the comment with
`QA notes (AI):`.

Then ask the user to check what is left: one to three steps that take them to the change, and
numbered steps only for what needs a real device.

## 6. Verdict

The user answers pass, fail or skip. Show the exact comment, the screenshots and the new status
together. Follow "Confirmation" in `issue-tracker.md`: by default, one OK covers those changes for
that ticket.

| Verdict | Changes |
|---|---|
| Pass | Comment, then move to Done testing |
| Fail | Comment with the steps, then move to Rejected by test |
| Skip | None |

A pass with an unbuilt promise: say so first, and offer one new ticket for what is missing. On a
later retest, add a new comment and leave the old one as it was.

## Close

A table with each ticket and its result. One line per failure. Stop what you started, remove
worktrees, and name any test data that stays.
