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
    WORKOUT o|--o{ REPORT : receives
    ACTIVITY o|--o{ REPORT : receives
    CRITERION o|--o{ REPORT : receives
    REPORT ||--o{ EVIDENCE : supports
    REPORT ||--o{ CONTRIBUTION : provides
    CRITERION ||--o{ CONTRIBUTION : counts
```

A trainer can plan before the invited trainee joins. The diagram shows the original trainer and the trainee who accepted the invitation, if any. Each pair has a separate relationship. A trainee has one active trainer at a time.

The relationship records each participant’s departure separately. Historical account links identify who participated. [Access rules](authentication.md#access-by-role) determine who can still see the records.

## Records and Ownership

| Record | What It Preserves |
| --- | --- |
| Account and invitation | A stable identity link, the intended recipient, and the invitation’s expiry and acceptance status. See [authentication](authentication.md). |
| Shared training context | Each coaching relationship holds the trainee’s experience, available equipment, availability, and preferences. Both participants can update these inputs. |
| Private account settings | Each account owns its notification preferences. Its sessions and push subscriptions are tracked separately by device for [revocation](authentication.md#private-data-and-recovery). |
| Program | Relationship, starting state, target, current level, lifecycle state, time zone, check-in schedule, and current revision. |
| Program revision | The effective level order, guidance, and criteria at a point in time. Stable identifiers connect versions of the same level or criterion. |
| Training limit | The trainee, affected work, effective period, and person who set the restriction. A temporary limit can expire without changing the program state. |
| Level | Purpose, order, readiness, and workout guidance. A prepared level can specify no workouts. |
| Criterion | Program target, level completion, or maintenance scope. Store the measurable rule and time window or the standard for trainer judgment. |
| Activity | Assigned task, associated criterion, and any trainer permission to replace a workout. |
| Workout | Scheduled local day, source revision, exercises with sets, repetitions, weight, time, or distance, and whether the trainer replaced the generated plan. |
| Report and evidence | The work performed, its local date, the submission time, an optional note, and private evidence references. |
| Contribution | The report, criterion, and measurement it supports. Count one effort once per applicable rule. |
| Trainer decision | Actor, time, subject, and resulting status. Record exceptions separately from measured results. |
| Scheduled work | Due time, program revision, intended action, retry history, and result. Link confirmed failures to affected obligations. |

## Reports and Credit

Each report identifies the workout, activity, or criterion it addresses in the same program. A trainer-authorized substitute names both the activity and the scheduled workout it replaces.

| Report | When It Counts |
| --- | --- |
| Workout with required evidence | The backend records the report and workout credit together. Retrying the same submission returns the original result. |
| Assigned activity or criterion claim | The claim stays pending until the trainer approves it. Rejecting the claim leaves unrelated workout credit intact. |
| Trainer-authorized substitute | An on-time report prevents an automatic miss while review is pending. Once the trainer approves the activity, the same effort can satisfy the activity and the scheduled workout. It counts once toward attendance. |

Weekly reviews match reports to obligations by identifier. Progress uses the day the work took place in the program’s time zone. Deadlines use the submission time. Recovery preserves the original day of work.

## Changes Over Time

| Event | Records Affected |
| --- | --- |
| The trainer edits a level or criterion. | The trainer confirms the active level. The backend saves a revision, recalculates results, and retires removed obligations. |
| The trainer removes an invalid workout. | Totals exclude the effort. The scheduled obligation and trainer decision remain on record. |
| Training pauses. | The pause has a start and an optional end. Paused time contributes neither qualifying days nor misses. |
| The trainee changes levels. | The trainer’s decision triggers a revised schedule. Prior results remain available even when a foundation must be rebuilt. |
| The trainer closes a program. | Obligations end. Both participants retain [access to completed programs](authentication.md#access-by-role). |
| The last participant leaves. | The backend invalidates outstanding invitations and removes the orphaned programs, their scheduled work, records and evidence files. |

## Consistency Rules

The backend publishes a plan only if its source revision still matches the program. A changed limit or trainer override must also invalidate older pending generation work. The backend saves the change and its follow-up task together so interrupted delivery can resume. Recalculating totals never changes a level automatically.
