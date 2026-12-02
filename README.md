# ruben-dev-toolkit

Working rules and UX principles for [Claude Code](https://claude.com/claude-code), plus skills to
plan, triage, build, review and test tickets in Jira, GitHub Issues, Azure Boards or Snug Planner.

## What is in here

| File | What it does |
|---|---|
| `rules/working-rules.md` | How Claude works with you: ask first, test its own work, never push unasked |
| `rules/ux-principles.md` | How the products you build should behave |
| `rules/test-checklists.md` | How Claude writes a test checklist for you |
| `rules/device-testing.md` | How Claude tests a change on each platform |

You choose the working rules, the UX principles or both. The two testing files are read only when
they are needed. Your project's own instructions come first when they disagree.

## Skills

Run `/ruben-dev-setup` once per repo. It records which tracker the repo uses, what your statuses are
called and how you test.

| Skill | What it does |
|---|---|
| `/ruben-dev-setup` | Connects a repo to its issue tracker |
| `/ruben-dev-interview` | Asks one question at a time until a plan or idea is clear |
| `/ruben-dev-create-ticket` | Files a ticket |
| `/ruben-dev-triage-tickets` | Sorts the backlog |
| `/ruben-dev-implement-tickets` | Builds one or more tickets |
| `/ruben-dev-review-tickets` | Reviews the code of one or more tickets |
| `/ruben-dev-qa-tickets` | Tests the behavior of one or more tickets |

Give one ticket, such as `/ruben-dev-qa-tickets ABC-123`, or several. Without a ticket, the skill
lists candidates and asks. Changes to tickets, pushes and pull requests ask first.

## Install

With [claude-config](https://github.com/RubenHeeren/claude-config) installed, run
`/ruben-dev-add-toolkit` in Claude Code. The toolkit then updates itself when Claude Code starts,
as long as your clone has no local changes. Every change pushed to this repo reaches you that way.

To update by hand instead, clone this repo to any folder except `~/ruben-dev-toolkit`. Then create
`~/.claude/rules/ruben-dev-toolkit.md` with the lines you want, using the full path of your clone:

```
@/home/you/code/ruben-dev-toolkit/rules/working-rules.md
@/home/you/code/ruben-dev-toolkit/rules/ux-principles.md
```

On Windows, use forward slashes, such as `@C:/code/ruben-dev-toolkit/rules/working-rules.md`. Run
`git pull` in the clone to update, and restart Claude Code afterwards. For the skills, run
`/plugin marketplace add <path of your clone>`, then
`/plugin install ruben-dev-toolkit@ruben-dev-toolkit`.

## License

MIT. See `LICENSE`.
