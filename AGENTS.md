# Agent Rules

## Getting Started

- Establish context from the [README](README.md), relevant files, and related issues and PRs. Check the working tree before editing and preserve unrelated changes.
- Ask free-form questions in chat. Restate the context, explain the trade-offs, and recommend a path.
- Use role names and fictional examples. Never publish personal details, real user records, or credentials.

## Workflow

- Always use the repository’s [issue template](.github/ISSUE_TEMPLATE/task.md) and [PR template](.github/pull_request_template.md) when creating issues and pull requests.
- Link each PR to an issue assigned to the maintainer. Use the repository’s available status labels to reflect progress and clear stale labels on closure.
- Start new work from the latest default branch. Commit and push only to the task branch, named `codex/<issue-number>-<short-description>`.
- Agree on scope and acceptance criteria with the maintainer before implementation.
- For functional changes, run the configured formatters, linters, and unit tests before committing. Verify affected workflows and downstream behavior.
- Default to draft PRs. Report validation gaps and turn each risk into a specific question for human review.
- Share the PR link and stop. Do not wait for automated reviewers or poll for replies.
- Never merge without explicit permission. Use squash merge only.

## Documentation

- Never record project status in repository documentation, including this file. Track progress, active phases, blockers, and next steps in GitHub issues and PRs.
- Describe lasting goals, behavior, and design decisions. For example, explain what a milestone covers without saying whether work has started.
- Keep one source of truth for each topic. Link to it instead of repeating details elsewhere.
- Use plain language and Title Case headings. Remove obsolete guidance and check links, formatting, and consistency after edits.
