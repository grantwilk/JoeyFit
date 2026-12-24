# Agent Rules

## Getting Started

- Establish context from the [README](README.md), documentation in the `docs/` folder, relevant files, and related issues and PRs.

## Workflows

### Universal

- Always use the repository’s [issue template](.github/ISSUE_TEMPLATE/task.md) and [PR template](.github/pull_request_template.md) when creating issues and pull requests.
- Link each PR to an issue assigned to the maintainer. Use the repository’s available status labels to reflect progress and clear stale labels on closure.
- Start new work from the latest default branch. Commit and push only to the task branch, named `codex/<issue-number>-<short-description>`.
- Agree on scope and acceptance criteria with the maintainer before implementation.
- For functional changes, run the configured formatters, linters, and unit tests before committing. Verify affected workflows and downstream behavior.
- Before opening or updating a PR, review the changes against the acceptance criteria and applicable workflow rules. Request independent review from another agent when available.
- Verify findings, address them in the same PR, and repeat affected checks. Remove resolved review questions.
- Open a non-draft PR unless requested otherwise. Share the link and stop without polling for reviews.
- Never merge without explicit permission. Use squash merge only with the PR title and number as the commit message.

### Discovery

- Discuss related paths together. Ask free-form questions with context and a recommendation before assuming product behavior.
- Describe expected behavior without prescribing implementation. Preserve IDs and keep related documents in sync.
- Review normal and exceptional paths for missing decisions or conflicts across goals, glossary definitions, stories, and use cases.

### Design

- Tie decisions to agreed needs. Confirm behavior changes with the maintainer.
- Explain trade-offs, ownership, and failure handling independently of rollout milestones. Flag assumptions and unverified choices in the PR.
- Trace normal and failure scenarios across components. Check for missing responsibilities and conflicting assumptions.

## Documentation

- Use the `docs/` folder to maintain project-specific documentation.
- Edit `docs/` only when explicitly requested and stay within the agreed scope.
- Never record project status in repository documentation, including this file. Track progress, active phases, blockers, and next steps in GitHub issues, PRs, and milestones.
- Never duplicate information. Keep one source of truth for each topic and link to it instead of repeating details elsewhere.
- Use plain language and Title Case headings. Remove obsolete guidance.
- Review for clarity, repetition, and consistent terminology. Verify links, references, diagrams, and formatting.

## Privacy and Security

- Use role names and fictional examples. Never publish personal details, real user records, or credentials.
