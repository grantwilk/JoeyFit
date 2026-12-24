# Training Logic

The [program use cases](../discovery/use_cases.md) define who decides. This document defines how one decision changes the plan, progress, and obligations.

## Activate and Revise

A trainer can prepare levels before inviting a trainee. A program needs a verifiable target and one prepared level to start. Activate only after the trainee joins and the trainer approves the first level. The trainer confirms each level’s purpose, completion rules, maintenance rules, activities, and workout guidance. An empty workout schedule is valid. Outlined levels cannot receive promotions.

For every edit, show the trainer which obligations would change. If the active level disappears, require a replacement before applying the edit. Save the [revision](data_model.md#consistency-rules) and recalculate eligibility from qualifying history. Retain the original record even when a rule is removed.

## Build the Week

1. Use the program’s time zone and agreed week boundary. Derive training days from trainer guidance and availability. Keep a rolling three-day detail view across week boundaries.
2. Match existing work to earlier maintenance rules first. Distribute remaining exercises within available time and equipment. Show unresolved conflicts to the trainer.
3. Publish one session per scheduled slot. A temporary restriction invalidates affected exercises immediately. Regenerate only incompatible, unfinished work. Withhold an incompatible session until resolved.
4. Compare the current local day with the assigned day at close. Apply [report credit](evidence.md) before recording a miss. Never roll missed sessions into tomorrow automatically.

## Evaluate Progress

| Rule | Evaluation |
| --- | --- |
| Measured | Define the measurement, comparison, threshold, evaluation window, and repetition count. Recompute when relevant work changes. |
| Trainer assessed | Describe observable evidence. A trainee claim remains pending until the trainer accepts it or returns it to unmet. |
| Exception | The trainer can grant or remove credit for an individual criterion without changing its measurement or definition. |

For example, three active days per week for three consecutive weeks counts distinct local dates. Two sessions on Tuesday earn one day. A completed week below threshold breaks the run. An unfinished week is still in progress. Maintenance can require three active days each week without repeating the initial qualifying period.

## Change State

| Decision | Effect |
| --- | --- |
| Eligible to advance | Show the trainer the satisfied criteria and any maintenance gaps. Continue current guidance until the trainer promotes. |
| Promote | Begin maintenance for completed levels, celebrate progress, explain the next level, and replace the remaining week. |
| Revisit a foundation | The trainer chooses the level and what must be demonstrated again. Suspend higher-level demands. Preserve history and allow direct return when the trainer confirms intermediate foundations. |
| Pause | Suspend obligations and freeze qualifying time. Pending work remains available voluntarily. Only the trainer initiates a pause after agreement outside the app. |
| Resume | Resume on the trainer’s command or a trainer-set end date. Continue the interrupted qualifying window with its remaining active days. Replan the rest of the week. |
| Finish | The trainer confirms target criteria. Stop scheduled work, celebrate the whole program, and retain access to history. Completing the last prepared level alone cannot close the program. |

A changed measurement never moves the trainee automatically. The trainer can review and act between scheduled check-ins.
