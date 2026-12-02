# Issue tracker: Snug Planner

Project **<Project name>**, id `<ID>`, keys `<KEY>-12`.

## Operations

Use the Snug Planner connector. Find its tools with ToolSearch, because the prefix differs per
session. When the session has more than one Snug Planner connector, use the one whose
`get_projects` lists project `<ID>`.

| Operation | Tool | Notes |
|---|---|---|
| Check access | `get_projects` | |
| List tickets | `list_todos` with `project_id: <ID>` | `status` defaults to open, which hides Done |
| Read a ticket | `get_todo` and `list_comments` | |
| Create a ticket | `add_todo` with `project_id: <ID>` | Without the project it becomes a personal to-do |
| Edit a ticket | `update_todo` | |
| Move a ticket | `update_todo` with `status` | |
| Reorder | `reorder_todos` | New tickets land at the top of their column |
| Delete a ticket | `delete_todo` | Read it right before |
| Comment | `add_comment` | |

Link a ticket with the exact link the tool returns.

## Statuses

| Role | Status |
|---|---|
| Backlog | `Backlog` |
| Ready to build | `Todo` |
| In progress | `Doing` |
| In review | none |
| Ready to test | `Test` |
| Testing | none |
| Rejected by test | `Todo` |
| Done testing | `Done` |

## Labels

| Role | Label |
|---|---|
| Bug | `Bug` |
| Feature | `Feature` |
| Chore | `Chore` |
| Needs info | `needs-info` |
| Ready for an agent | `ready-for-agent` |
| Needs a person | `ready-for-human` |
| Blocked | `Blocked` |

## Candidates

When the user names no ticket: <the whole column the skill works on>.

## How work ships

- One ticket: <a commit on the current branch>.
- Several tickets: <one squash commit per ticket on the current branch>.
- A push to `<branch>` deploys: <what, or nothing>.

## Confirmation

Reading is free. Show every create, edit, move, comment or delete and wait for the user's OK.
Loosened for: <nothing>.

## Writing in Snug Planner

- Use plain `- ` bullets. `- [ ]` shows as literal text.
- Put a bare `word:word`, such as `display:none`, in backticks.
