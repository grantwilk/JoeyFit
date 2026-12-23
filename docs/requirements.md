# Program Requirements

The goal is to complete a HYROX. The first milestones are getting health questions answered and making time for the program. A calendar date alone never qualifies someone for the next level.

These draft requirements build on the [user stories](user-stories.md). The examples illustrate what could be measured. The trainer still needs to define the actual targets.

## Five Levels

Each level builds on every level below it. The trainee can always see the purpose of each level, what earns it, and what it takes to keep it.

| Level | What the trainee works on | Example of what could be verified |
| --- | --- | --- |
| 1. Health Foundation | Get heart and joint concerns assessed and understand any limits on activity. | A qualified clinician has addressed the required questions and provided guidance on activity. |
| 2. Routine | Reserve time consistently, even when the activity is light. | Dated records show how many planned sessions happened over an agreed period. |
| 3. Fitness Foundation | Build the strength, control, and stability needed for later training. | A trainer observes an agreed movement and checks it against specific form criteria. |
| 4. Fitness Training | Build the capacity to complete HYROX activities together. | A recorded practice session meets the agreed workload and completion criteria. |
| 5. HYROX | Put the preparation into practice by completing the event. | An event result confirms completion. |

## Daily Guidance and Weekly Coaching

| ID | What the program must do | Stories |
| --- | --- | --- |
| P1 | Turn the trainer's guidance, the current level, earlier commitments, and trainee feedback into today's steps. Include expected time and what proof to submit. Provide the plan even on days without trainer contact. | T1, T2, R1 |
| P2 | Show the week at a glance and the next three days in detail beyond today, including days in the following week when necessary. Keep both views consistent when the plan changes. | T3 |
| P3 | When time or energy is limited, offer an option within the trainer's guidance and explain what it counts toward. If none fits, flag the obstacle for review. Respect clinician restrictions even while a level decision is pending. | T4, R1 |
| P4 | Link proof to the activity and explain what it supports or what is missing. Let the trainee add missing evidence without logging the activity again. Follow up with the trainee daily about outstanding work and acknowledge progress. | T5, T6 |
| P5 | For the weekly check-in, show planned versus completed work, supporting evidence, gaps, obstacles, and the status of earlier levels. Let the trainer give feedback and adjust future guidance without recreating individual days. | R3, R4 |
| P6 | Show both people the current level, the reason for the latest decision, and what to do next. Keep past results visible when a level changes. | T7, R5 |

## How Levels Change

These rules govern the trainer's weekly review (T5, T7, R2, R5).

1. **Define the target before the work.** Each achievement needs a measurable outcome, a target, a time window where relevant, and acceptable evidence. Specify separately what must continue after the level is earned and how often to check it.
2. **Separate doing the work from proving it.** A trainee can report completing a task. Until the evidence meets the agreed standard, that report cannot satisfy a required achievement. A missing record alone does not establish that the trainee skipped the activity.
3. **Move up one level at a time.** All current achievements need proof, all lower levels must still be maintained, and the trainer must sign off at a weekly check-in. Meeting the targets makes the trainee eligible for review. The level stays the same until sign-off.
4. **Review gaps with the trainer.** A missed day or missing evidence triggers follow-up. The trainer decides at the weekly check-in whether the gap means a foundation has lapsed. A single miss never moves the trainee down automatically.
5. **Rebuild a lapsed foundation.** If the trainer confirms a lapse, return to the level that needs work. Show what must be reestablished before progressing again. The trainer cannot waive a required achievement to move the trainee up.

The trainer reviews progress. A clinician determines medical restrictions. Neither the trainer nor the software can use a level change to override those restrictions.

## Operating Requirements

- **D1** — The developer can identify a missed plan or follow-up, and recover from the failure without creating duplicate plans or reminders.
- **D2** — The developer can check the scenarios below with fictional records. Routine trainer edits to goals, evidence rules, and activities require no code changes.
- **D3** — The developer can see the total monthly running cost and its main contributors. An affordability target is still open.

## Acceptance Examples

| Situation | Expected result |
| --- | --- |
| It is Friday and the trainer is unavailable until the weekly check-in. | The trainee has Friday's instructions, a week overview, and details for Saturday through Monday. |
| The trainee has less time than planned. The trainer has allowed a shorter activity for Routine only. | The trainee sees the shorter option and knows it counts toward Routine but does not satisfy a Fitness Training target. |
| The Routine target is three sessions in a week. Two have proof and the third is only marked done. | The trainee sees what is missing. The trainer sees two verified sessions and one unresolved report. The trainee cannot advance. |
| The trainee adds proof to the third session and Health Foundation is current. | The review shows three verified sessions. The trainee stays in Routine until the trainer signs off at the weekly check-in. The next plan then reflects Fitness Foundation and the ongoing Routine commitments. |
| A trainee in Fitness Training misses a scheduled activity. | Daily follow-up continues. At review, the trainer can keep the current level or identify a lapse. If Routine has lapsed, the next plan focuses on reestablishing Routine. |
| A new restriction rules out a planned activity midweek. | The plan stops recommending that activity immediately, even though the trainer has yet to review the level. |

## Open Decisions

- Which evidence is practical for each level? What is the least health information needed, who may see it, and how long should it be kept?
- What should happen when a trainee repeatedly ignores daily follow-ups?
- After a lapse, which higher-level achievements can still count, and which need fresh proof?
- What monthly cost and maintenance effort would be sustainable?
