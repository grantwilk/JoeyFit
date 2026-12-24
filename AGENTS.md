# Agent Rules

## Getting Started

- Establish context from the [README](README.md), documentation in the `docs/` folder, relevant files, and related issues and PRs.

## Workflow

- Always use the repository’s [issue template](.github/ISSUE_TEMPLATE/task.md) and [PR template](.github/pull_request_template.md) when creating issues and pull requests.
- Link each PR to an issue assigned to the maintainer. Use the repository’s available status labels to reflect progress and clear stale labels on closure.
- Start new work from the latest default branch. Commit and push only to the task branch, named `codex/<issue-number>-<short-description>`.
- Agree on scope and acceptance criteria with the maintainer before implementation.
- For functional changes, run the configured formatters, linters, and unit tests before committing. Verify affected workflows and downstream behavior.
- Share the PR link and stop. Do not wait for automated reviewers or poll for replies.
- Never merge without explicit permission. Use squash merge only with the PR title and number as the commit message.

## Privacy and Security

- Use role names and fictional examples. Never publish personal details, real user records, or credentials.

## Documentation

- Use the `docs/`folder to maintain project-specific documentation.
- Never make changes to documentation in `docs/` unless specifically requested by the user. When the user gives permission, only edit docs on the scope that you were given permission to.
- Never record project status in repository documentation, including this file. Track progress, active phases, blockers, and next steps in GitHub issues, PRs, and milestones.
- Never duplicate information. Keep one source of truth for each topic and link to it instead of repeating details elsewhere.
- Use plain language and Title Case headings. Remove obsolete guidance and check links, formatting, and consistency after edits.
