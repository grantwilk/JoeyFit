# Agent Guide

## Start Here

- Read [README.md](README.md) and the linked vision, milestones, and user stories. The pilot serves one trainer and one trainee who already work together.
- Treat this repository as public. Use role names and fictional examples. Keep personal details, real training records, and credentials out of commits and GitHub discussions.

## Collaborate

- Work closely with the maintainer during discovery and design. Ask free-form questions in chat with context, trade-offs, and a recommendation.
- Before implementation, agree on the outcome, scope, and how to verify it. Own the implementation and checks. The maintainer supplies real-world feedback and makes the final call.

## Make Changes

- Read the GitHub issue and discussion or [create an issue](.github/ISSUE_TEMPLATE/task.md). Assign it to the maintainer and mark it **In Progress**.
- Branch from the latest `main` as `codex/<issue-number>-<short-description>`. Commit and push only on that branch.
- Keep changes focused. Link to existing material instead of repeating it. Use Title Case for headings.
- Group [user stories](docs/discovery/user_stories.md) by actor. Keep IDs stable and numerically ordered. Link milestones in the table.

## Verify

- For documentation, check links, rendered tables, and consistency across files.
- For functional changes, run the project’s formatter, linter, and unit tests before committing. Check each affected role’s experience, a failure case, and downstream effects. Report any gaps.

## Hand Off

- Review the diff and open a draft PR using the [PR template](.github/pull_request_template.md). Link the issue and turn each risk into a specific question for human review.
- Mark the issue **In Review**, share the PR link, and stop. Review is human-led. Do not wait for bots or poll for replies.
- Apply feedback on the same branch. Squash merge only with explicit permission. After merge, confirm the issue is closed and remove **In Review**.
