# Agent Rules

## Getting Started

This fitness platform helps trainers and trainees plan activities and review progress together. The private pilot supports one pair who already work together.

- Use the [README](README.md) to find the vision, milestones, and user stories.
- Keep the maintainer involved in discovery and design. Ask free-form questions in chat with enough context to explain the trade-offs and your recommendation.
- Treat the repository as public. Use role names and fictional examples. Never publish personal details, real training records, or credentials.

## Workflow

- Always use the [issue template](.github/ISSUE_TEMPLATE/task.md) and [pull request template](.github/pull_request_template.md) when creating issues and PRs.
- Link each PR to a GitHub issue assigned to the maintainer. Use **In Progress** during development and **In Review** during review. Clear the review label when the issue closes.
- Branch from the latest `main` using `codex/<issue-number>-<short-description>`. Commit and push only to that branch, including review fixes.
- Agree on scope and acceptance criteria with the maintainer before implementation.
- Check documentation links, rendered tables, and consistency. For functional changes, run the project’s formatter, linter, and unit tests before committing. Verify affected roles and downstream behavior.
- Default to draft PRs. Report validation gaps and flag every risk as a specific question for human review.
- Share the PR link and stop. Do not wait for automated reviewers or poll for replies.
- Never merge without explicit permission. Use squash merge only.
