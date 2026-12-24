# Automation

The [Workout and Notification Coordinator](architecture.md#components) assembles plans. The backend applies [training rules](training_logic.md) and holds the only authority to publish generated work.

## Generation Contracts

| Request | Input | Output and Approval |
| --- | --- | --- |
| Program proposal | Starting abilities, constraints, available time, motivation, and target | Ordered level suggestions with criteria and activities. The trainer can edit, discard, or plan manually. |
| Workout | Approved guidance, selected slot, permitted movements, equipment, remaining maintenance, and recent workload | Ordered exercises with instructions, purpose, quantities, and estimated duration. Valid sessions publish automatically unless the trainer has overridden the slot. |

Use only relevant constraints. Exclude identity, contact details, private evidence, and raw report notes. Treat free text as guidance within the contract. The Program and Workout Generator cannot change restrictions, criteria, dates, or permissions.

## Validate and Publish

Check each program proposal for verifiable criteria before trainer approval. For scheduled workouts, apply the following checks.

1. Skip generation for rest days, paused programs, and closed programs.
2. Check required fields, known exercise identifiers, applicable units, positive quantities, equipment, duration, and restrictions. Unknown movement compatibility requires trainer review.
3. Verify coverage across the week. Reject a result that exceeds a hard limit. Flag unmet maintenance without adding time or changing commitments.
4. Check the input revision again and publish once per slot and revision. A later trainer edit takes precedence over a pending response.

## Recovery

A retry uses the same logical task. Discard stale results. Retry transient failure within a bounded attempt and cost budget. If exhausted, show the trainer the unresolved slot and offer retry or manual replacement. Preserve valid work. Follow [failure handling](architecture.md#failure-handling) when training cannot proceed.

Compute weekly totals, trends, missed commitments, and eligibility directly from records. A missing model response cannot block those calculations or turn an explanation into a coaching decision.
