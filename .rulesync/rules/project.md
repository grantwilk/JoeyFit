---
root: true
---

# Agent Rules

## Getting Started

- Establish context from the [README](README.md), documentation in the `docs/` folder, relevant files, and related issues and PRs.

## Workflow

- Edit agent rules in `.rulesync/rules/project.md`. Write relative links from the repository root. Regenerate `AGENTS.md` with `npx rulesync@53.1.0 generate` and commit both files.
- Always use the repository’s [issue template](.github/ISSUE_TEMPLATE/task.md) and [PR template](.github/pull_request_template.md) when creating issues and pull requests.
- Link each PR to an issue assigned to the maintainer. Use the repository’s available status labels to reflect progress and clear stale labels on closure.
- Start new work from the latest default branch. Commit and push only to the task branch, named `codex/<issue-number>-<short-description>`.
- Agree on scope and acceptance criteria with the maintainer before implementation.
- For functional changes, run the configured formatters, linters, and unit tests before committing. Verify affected workflows and downstream behavior.
- Open a ready-for-review PR unless the maintainer requests a draft. Share the PR link and stop. After handoff, do not wait for external automated reviewers or poll for replies.
- Never merge without explicit permission. Use squash merge only with the PR title and number as the commit message.

## Discovery

- Start with the people, the problem, and the desired outcome. Check the vision, goals, glossary, stories, and use cases for decisions already made.
- Work through one related set of paths at a time. Ask free-form questions about consequential choices before filling in unanswered paths. Include context, consequences, and a recommendation.
- Summarize the maintainer’s decisions and test them against general cases, including exceptions. Keep personal examples and implementation choices out of discovery.
- Preserve existing IDs. Update affected definitions, stories, milestone assignments, and use case references together within the agreed scope.

## Design

- Trace each design decision to an agreed need. If a choice changes product behavior, bring it back to the maintainer before treating it as settled.
- Agree on document boundaries. Describe responsibilities, data ownership, permissions, normal behavior, and recovery where relevant.
- Explain significant trade-offs and how to verify them. Record unresolved assumptions and feasibility checks in the PR. Keep design descriptions independent of milestones and rollout status.

## Review and Iteration

- Before opening or updating a PR, have a second agent independently review discovery and design changes when available. Ask for specific findings on gaps, contradictions, duplication, and readability.
- Check findings against the source decisions. Trace an ordinary case and a failure across documents. Look for decisions a new reader would have to guess.
- Resolve supported findings within scope. Recheck affected links, IDs, diagrams, and examples after revisions. Put remaining questions and their consequences in Human Review.
- Apply maintainer feedback to the same PR, repeat the affected checks, and remove resolved questions.

## Privacy and Security

- Use role names and fictional examples. Never publish personal details, real user records, or credentials.

## Documentation

- Use the `docs/` folder to maintain project-specific documentation.
- Never make changes to documentation in `docs/` unless specifically requested by the user. When the user gives permission, only edit docs on the scope that you were given permission to.
- Never record project status in repository documentation, including this file. Track progress, active phases, blockers, and next steps in GitHub issues, PRs, and milestones.
- Never duplicate information. Keep one source of truth for each topic and link to it instead of repeating details elsewhere.
- Use plain language and Title Case headings. Remove obsolete guidance and check links, formatting, and consistency after edits.
