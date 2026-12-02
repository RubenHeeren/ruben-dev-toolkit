# Issue tracker: Azure Boards

Organization `https://dev.azure.com/<org>`, project `<Project name>`. Keys are work item ids, such
as `AB#123`.

## Operations

Use the Azure CLI with the `azure-devops` extension.

| Operation | Command |
|---|---|
| Check access | `az devops project show --org https://dev.azure.com/<org> --project "<Project name>"` |
| List tickets | `az boards query --org https://dev.azure.com/<org> --project "<Project name>" --wiql "SELECT [System.Id], [System.Title], [System.State] FROM workitems WHERE [System.TeamProject] = @project AND [System.State] = '<state>'"` |
| Read a ticket | `az boards work-item show --org https://dev.azure.com/<org> --id 123 --expand all` |
| Read its comments | `az devops invoke --org https://dev.azure.com/<org> --area wit --resource comments --route-parameters project="<Project name>" workItemId=123 --api-version 7.1-preview` |
| Create a ticket | `az boards work-item create --org https://dev.azure.com/<org> --project "<Project name>" --type "<type>" --title "<title>" --description "<html>"` |
| Edit a ticket | `az boards work-item update --org https://dev.azure.com/<org> --id 123 --fields "System.Tags=<tags>"` |
| Move a ticket | `az boards work-item update --org https://dev.azure.com/<org> --id 123 --state "<state>"` |
| Comment | `az boards work-item update --org https://dev.azure.com/<org> --id 123 --discussion "<html>"` |

Descriptions and comments are HTML. Setting tags replaces all tags, so read the current ones first.
Link a ticket as `https://dev.azure.com/<org>/<project>/_workitems/edit/123`.

## Statuses

| Role | State |
|---|---|
| Backlog | `<state>` |
| Ready to build | `<state>` |
| In progress | `<state>` |
| In review | `<state or none>` |
| Ready to test | `<state>` |
| Testing | `<state or none>` |
| Rejected by test | `<state>` |
| Done testing | `<state>` |

## Types and tags

| Role | Type or tag |
|---|---|
| Bug | `<type>` |
| Feature | `<type>` |
| Chore | `<type>` |
| Needs info | `<tag or none>` |
| Ready for an agent | `<tag or none>` |
| Needs a person | `<tag or none>` |
| Blocked | `<tag or none>` |

## Candidates

When the user names no ticket: <`[System.AssignedTo] = @Me`> in the state the skill works on.

## How work ships

- One ticket: <a branch `feature/123-short-name`, then a pull request into `<branch>`>.
- Several tickets: <one pull request per ticket>.
- A push to `<branch>` deploys: <what, or nothing>.

## Confirmation

Reading is free. Show every create, edit, move, comment or delete and wait for the user's OK.
Loosened for: <nothing>.
