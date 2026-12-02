---
name: ruben-dev-setup
description: Connect a repo to its issue tracker (Jira, GitHub Issues, Azure Boards or Snug Planner) so the ruben-dev ticket skills know how to read, move and test its tickets. Use only when the user explicitly invokes it.
disable-model-invocation: true
---

# Set up a repo

Writes two files that the other ruben-dev skills read. Ask one question at a time, each with your
recommendation. Look up what you can before you ask.

| File | Holds |
|---|---|
| `issue-tracker.md` | Which tracker, which project, how to read and change a ticket, and how work ships |
| `verification.md` | The environments and the exact test commands |

They go in `Docs/agents/`, or `docs/agents/` when the repo already has a lowercase `docs` folder.
When a file exists, show what is missing from it and add only that.

## 1. Tracker

Ask which tracker the repo uses: Jira, GitHub Issues, Azure Boards or Snug Planner. Recommend the
one that the git remote and recent commit messages point to. Then check that you can reach it with
one read-only call, as its template describes. When you cannot, say what is missing and stop. Write
no files until that call works. For Jira, follow "Connect Jira" below.

For another tracker, copy the closest template and fill in its operations together with the user.

### Connect Jira

Jira goes through the Atlassian MCP server. Search for its tools with ToolSearch: "jira", then
"atlassian".

- **Tools found and a read works:** go on.
- **Only a sign-in tool, or a read asks for sign-in:** ask the user to open `/mcp`, choose
  Atlassian and sign in. Then check again.
- **No tools:** ask which way to connect, and recommend the first.
  1. In a terminal: `claude mcp add --transport http --scope user atlassian https://mcp.atlassian.com/v2/mcp`.
     Run it only on the user's OK. Then they restart Claude Code, sign in through `/mcp` and run
     this skill again.
  2. On claude.ai: **Settings** > **Connectors** > **Atlassian**. This needs Claude Code signed in
     with that same claude.ai account. Restart afterwards.

Never ask for a password or API token. When the sign-in is refused, the company may have to allow
it: say so and stop.

## 2. issue-tracker.md

Copy `templates/issue-tracker-<tracker>.md`, next to this file, and fill in every `<placeholder>`:

- **Project and keys.** Read them from the tracker.
- **Jira tools.** Fill in the tool names this session has. They differ between server versions.
- **Statuses.** Read the real status names and map each role to one. Ask about a role that has no
  clear match. Write "none" for a role the team does not use.
- **Labels.** Read the existing ones. Map each role, or write "none". Create a label only on the
  user's OK.
- **Candidates.** Which tickets a skill offers when the user names none. Recommend the user's own
  tickets on a shared board.
- **How work ships.** One pull request per ticket, or commits on the current branch. Ask for the
  branch name pattern, the target branch, and whether a push deploys anything.
- **Confirmation.** Keep the default unless the user loosens it.

## 3. verification.md

Copy `templates/verification.md` and fill it from the repo's own docs, scripts and pipelines. When the
user has an own QA skill for this project, read it as a source and leave it as it is. Leave
out a section that does not apply. Write "unknown" where nobody knows yet, never a guess. Never
write a password, token or customer name in it.

## 4. Point to the files

In `AGENTS.md`, or else `CLAUDE.md`, add one line when it is missing: "Before you read, file, move
or test a ticket, read `<path>/issue-tracker.md`." When neither file exists, ask which to create.

Show all files before you write them. Afterwards, name what is still unknown.
