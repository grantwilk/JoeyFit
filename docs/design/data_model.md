# Training Data Model

This logical model uses the [training glossary](../discovery/glossary.md). Each program belongs to a coaching relationship. The same people can start a new program without overwriting the one they finished.

## Ownership and Relationships

```mermaid
erDiagram
    ACCOUNT ||--o{ COACHING_RELATIONSHIP : coaches
    ACCOUNT o|--o{ COACHING_RELATIONSHIP : joins
    COACHING_RELATIONSHIP ||--o{ PROGRAM : contains
    PROGRAM ||--|{ PROGRAM_REVISION : records
    PROGRAM ||--o{ LEVEL : orders
    PROGRAM ||--o{ CRITERION : defines
    CRITERION ||--o{ ACTIVITY : requires
    PROGRAM ||--o{ WORKOUT : schedules
    WORKOUT ||--|{ EXERCISE : includes
    PROGRAM ||--o{ REPORT : receives
    REPORT ||--o{ EVIDENCE : supports
    REPORT ||--o{ CONTRIBUTION : provides
    CRITERION ||--o{ CONTRIBUTION : counts
```

A trainer can plan before the invited trainee joins. The relationship holds the trainer account and an optional trainee account until acceptance. Each trainer and trainee pair has a separate relationship that scopes access to its programs. A trainee has one trainer at a time.

## Records and Invariants

| Record | What It Preserves |
| --- | --- |
| Account and invitation | A stable identity link, the intended recipient, and the invitation’s expiry and acceptance status. See [authentication](authentication.md). |
| Program | Relationship, starting state, target, current level, lifecycle state, time zone, check-in schedule, and current revision. |
| Program revision | The effective level order, guidance, and criteria at a point in time. Stable identifiers connect versions of the same level or criterion. |
| Training limit | The affected work, effective period, and person who set the restriction. A temporary limit can expire without changing the program state. |
| Level | Purpose, order, readiness, and workout guidance. A prepared level can specify no workouts. |
| Criterion | Program target, level completion, or maintenance scope. Store the measurable rule and time window or the standard for trainer judgment. |
| Activity | Assigned task, associated criterion, and any trainer permission to replace a workout. |
| Workout | Scheduled local day, source revision, exercises and doses, and whether the trainer replaced the generated plan. |
| Report and evidence | The effort, submission time, optional note, and private file references. A substitute activity can reference the workout it replaces. |
| Contribution | The report, criterion, and measurement it supports. Count one effort once per applicable rule. |
| Trainer decision | Actor, time, subject, and resulting status. Record exceptions separately from measured results. |
| Scheduled work | Due time, program revision, intended action, retry history, and result. Link confirmed failures to affected obligations. |

## Changes Over Time

| Event | Records Affected |
| --- | --- |
| The trainer edits a level or criterion. | Save a revision, resolve the active level, and recompute qualifying results from existing records. Retire removed obligations. |
| A workout report arrives. | Record the report and its credit together. Use the submission identifier to recognize a retry. No trainer approval is pending for the workout. |
| The trainer removes an invalid workout. | Exclude the reported effort and its contributions from totals. Preserve the original scheduled obligation and the fact of the decision. |
| A criterion claim is rejected. | Return the criterion to unmet. Keep other valid workout credit intact. |
| Training pauses. | Record the start and optional end. Exclude paused time from qualifying periods and missed-workout calculations. |
| The trainee changes levels. | Record the trainer’s decision and revise future work. Prior results remain available even when a foundation must be rebuilt. |
| The trainer closes a program. | End outstanding obligations and scheduled work. Keep the program and its evidence accessible to the trainee. A new program starts from scratch. |

## Consistency Checks

Use the current revision when publishing a plan. A changed limit or trainer override must also invalidate older pending generation work. Save the change and any required follow-up task together so interrupted delivery can resume.

For weekly review, compare scheduled obligations with eligible reports for the same local dates. A single report can establish attendance and contribute to a maintenance rule without creating two workouts. Recalculate affected totals when a trainer removes credit. Never infer a level change from those totals.
