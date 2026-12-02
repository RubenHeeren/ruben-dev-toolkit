# Issue tracker: Jira

Project **<Project name>**, key `<KEY>`, site `<site>.atlassian.net`.

## Operations

Use the Atlassian MCP server. Find its tools with ToolSearch, because the prefix differs per session,
and read a tool's schema before the first call. When there are no Jira tools, or Jira asks for
sign-in, tell the user to run `/ruben-dev-setup` and stop.

| Operation | Tool | Notes |
|---|---|---|
| Check access | `<tool>` | Any read-only call |
| List tickets | `<tool>` | Example: `project = <KEY> AND status = "<status>" ORDER BY rank` |
| Read a ticket | `<tool>` | Read the comments too |
| Create a ticket | `<tool>` | |
| Edit a ticket | `<tool>` | Labels and description |
| Move a ticket | `<tool>` | Read the possible moves each time, because they depend on the current status |
| Comment | `<tool>` | |
| Attach a file | `<tool or none>` | |
| Find a person | `<tool>` | |

Link a ticket as `https://<site>.atlassian.net/browse/<KEY>-123`.

## Statuses

| Role | Status |
|---|---|
| Backlog | `<status>` |
| Ready to build | `<status>` |
| In progress | `<status>` |
| In review | `<status or none>` |
| Ready to test | `<status>` |
| Testing | `<status or none>` |
| Rejected by test | `<status>` |
| Done testing | `<status>` |

## Labels and types

| Role | Label or type |
|---|---|
| Bug | `<type>` |
| Feature | `<type>` |
| Chore | `<type>` |
| Needs info | `<label or none>` |
| Ready for an agent | `<label or none>` |
| Needs a person | `<label or none>` |
| Blocked | `<label or none>` |

## Candidates

When the user names no ticket: <`assignee = currentUser()`> in the status the skill works on. For
QA: <`Tester = currentUser()`, or the whole test column>.

## How work ships

- One ticket: <a branch `feature/<KEY>-123-short-name`, then a pull request into `<branch>`>.
- Several tickets: <one pull request per ticket>.
- A push to `<branch>` deploys: <what, or nothing>.

## Confirmation

Reading is free. Show every create, edit, move, comment or delete and wait for the user's OK.
Loosened for: <nothing>.

## Writing in Jira

- Column layouts are refused. Use a table.
- A link on code-formatted text is dropped. Put the link on plain text.
- In an HTML comment, a mention is `<span data-type="mention" data-user-id="<account id>">`.
- An assignee given as a plain account id string can be ignored without an error. Read the ticket
  back after you assign it.
- Screenshots inside a comment, where the server has `uploadAttachmentToJiraIssue`. Otherwise attach
  the files to the ticket:
  1. Run `uploadAttachmentToJiraIssue`, phase 1 only. Phase 2 makes duplicate attachments.
  2. Upload each file with the curl command it returns, and keep the media id from each reply.
  3. Put each image in the HTML comment as a `<figure data-type="media-single">`.
