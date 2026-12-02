# Issue tracker: GitHub Issues

Repo `<owner>/<repo>`. Keys are issue numbers, such as `#12`.

## Operations

Use the `gh` command.

| Operation | Command |
|---|---|
| Check access | `gh auth status` |
| List tickets | `gh issue list -R <owner>/<repo> --label "<label>" --json number,title,labels,assignees,url` |
| Read a ticket | `gh issue view 12 -R <owner>/<repo> --comments` |
| Create a ticket | `gh issue create -R <owner>/<repo> --title "<title>" --body-file <file>` |
| Edit a ticket | `gh issue edit 12 -R <owner>/<repo> --body-file <file>` |
| Move a ticket | `gh issue edit 12 -R <owner>/<repo> --remove-label "<old>" --add-label "<new>"` |
| Close a ticket | `gh issue close 12 -R <owner>/<repo>` |
| Comment | `gh issue comment 12 -R <owner>/<repo> --body-file <file>` |

Link a ticket as `https://github.com/<owner>/<repo>/issues/12`. In text, a bare `@name` notifies
that person, so put it in backticks unless the user wants that.

## Statuses

GitHub Issues has only open and closed, so each role is a label. When the team uses a GitHub
Project board instead, replace "Move a ticket" with its `gh project item-edit` command.

| Role | Label |
|---|---|
| Backlog | `<none, an open issue without a status label>` |
| Ready to build | `<label>` |
| In progress | `<label>` |
| In review | `<label or none>` |
| Ready to test | `<label>` |
| Testing | `<label or none>` |
| Rejected by test | `<label>` |
| Done testing | `<closed, or a label>` |

## Labels

| Role | Label |
|---|---|
| Bug | `<label>` |
| Feature | `<label>` |
| Chore | `<label>` |
| Needs info | `<label or none>` |
| Ready for an agent | `<label or none>` |
| Needs a person | `<label or none>` |
| Blocked | `<label or none>` |

## Candidates

When the user names no ticket: <`--assignee @me`> in the status the skill works on.

## How work ships

- One ticket: <a branch `12-short-name`, then a pull request into `<branch>`>.
- Several tickets: <one pull request per ticket>.
- A push to `<branch>` deploys: <what, or nothing>.

## Confirmation

Reading is free. Show every create, edit, move, comment or close and wait for the user's OK.
Loosened for: <nothing>.
