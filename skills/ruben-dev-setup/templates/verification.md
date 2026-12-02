# Verifying <Project name>

The exact commands for building, reviewing and testing a ticket. Keep passwords, tokens and
customer data out of this file. Say where to find them instead.

## Build and test commands

- Build: `<command>`
- Tests: `<command>`
- Run locally: `<command>`, at `<URL>`

## Environments

| | Local | Test | Production |
|---|---|---|---|
| App | `<URL>` | `<URL>` | `<URL>` |
| API | `<URL>` | `<URL>` | `<URL>` |
| Deployed version | none | `<URL or command>` | `<URL or command>` |
| Errors and logs | `<where>` | `<where>` | `<where>` |
| Test accounts | `<where to find them>` | `<where to find them>` | never |

## Test addresses

Skills send test calls and changes only to these hosts: `<host>`, `<host>`.

## What reaches real people on test

| Channel | On test |
|---|---|
| Email | <off, sandboxed or real> |
| Text messages | <off, sandboxed or real> |
| Push notifications | <off, sandboxed or real> |
| Payments | <off, sandboxed or real> |
| Calls to outside systems | <off, sandboxed or real> |

"Unknown" counts as real.

## Shared on test

Settings, accounts and data that colleagues also use, so changes ask first: <list>.

## Is the ticket deployed

<Without a test environment, write "No test environment" and keep only the first line, with `--all`.>

- Find its commits: `git log origin/<branch> --format="%h %ad %s" --date=short | grep -E "<KEY>-12([^0-9]|$)"`
- Read the deployed commit: `<command>`
- When it is missing: <which pipeline, and whether the skill may start it>

## Checks by area

| When the change touches | Check | How |
|---|---|---|
| <the API> | <server errors since the deploy> | `<command>` |
| <the database> | <migration and data> | `<read-only query command>` |

## API replay

<Remove this section when there are no production logs to read.>

- Read 30 days of calls: `<log query>`
- Leave out: <paths>

## Report format

<Remove this section to use the skill's own format. Otherwise: language, headings, extra fields.>
