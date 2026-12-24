# Program Use Cases

Program setup and trainee onboarding can happen in either order or together. Training can begin once the trainee has joined and the trainer has approved the first level.

## USECASE-1: Establish a Program

### Starting Conditions

- The trainer is preparing a program for an existing trainee.
- The trainee can contribute before or during planning.
- The pair can discuss the program outside the platform.

### Main Path

1. The trainer and trainee describe the starting state and agree on a target state. The target can be a sustainable routine, an achievement, or both.
2. The trainer specifies how to verify the target using measurable rules or trainer judgment. If the criteria are too vague to assess, the platform prompts the trainer to clarify them before approval.
3. The platform proposes levels and criteria. The trainer reviews the proposal and can add, change, or remove levels throughout the program.
4. For the first level, the trainer defines its purpose, completion criteria, and any maintenance criteria. They assign any required activities and specify whether to generate workouts and what guidance to follow.
5. The trainer approves the first level.

### Other Paths

| Condition | Response |
| --- | --- |
| The trainer prefers to plan manually. | The trainer defines the levels directly or uses only selected parts of the proposal. |
| The trainer chooses how far ahead to plan. | The trainer can define only the first level, outline later levels, or prepare the entire program. A trainee can advance only to a level the trainer has defined and approved. |
| An edit removes the current level or changes earlier foundations. | The trainer confirms the active level and applicable maintenance before the change takes effect. The platform preserves history and replans affected future work. |
| A criterion needs human judgment. | The trainer specifies what to observe, such as whether a movement meets agreed technique standards. Automatic evaluation requires a measurable rule. |
| The trainer revises an active criterion. | The platform preserves history and counts prior work that meets the revised criterion. Removing a criterion ends the obligation without deleting results. The platform updates affected future work. |

### Outcome

- The program has a verifiable target.
- The trainer has approved the first level.
- Completing the last defined level does not automatically end the program.

### Related Stories

- [Trainee](user_stories.md#trainee): STORY-TRAINEE-1, STORY-TRAINEE-13
- [Trainer](user_stories.md#trainer): STORY-TRAINER-1, STORY-TRAINER-2, STORY-TRAINER-5, STORY-TRAINER-9, STORY-TRAINER-10, STORY-TRAINER-26, STORY-TRAINER-27, STORY-TRAINER-28, STORY-TRAINER-29

## USECASE-2: Onboard a Trainee

### Starting Conditions

- The trainer and trainee already work together.
- The trainer can invite the trainee at any stage of planning.

### Main Path

1. The trainer invites the trainee, who accepts and joins the existing coaching relationship.
2. The trainee confirms information already supplied and adds any missing details they can provide, such as availability, equipment, and limitations.
3. The trainer reviews the shared information and resolves any discrepancies with the trainee. The trainer can edit all trainee-provided fields and retains authority over commitments and progression criteria.
4. The trainee sets up access and notifications.

### Other Paths

| Condition | Response |
| --- | --- |
| The trainer already coaches another trainee on the platform. | In M2, the trainer can invite another trainee with a separate program. Each trainee works with one trainer. |
| The trainer already has the information. | The trainer records it on the trainee’s behalf. The trainee can review it without entering it again. |
| The pair work through setup together. | Either person can enter shared information during the same conversation. |
| The first level is still being planned. | The trainee can finish onboarding without taking on training obligations. |

### Outcome

- The trainee has access through their trainer.
- Once training begins, the trainee can see their commitments.
- The active plan explains how to report progress.

### Related Stories

- [Trainee](user_stories.md#trainee): STORY-TRAINEE-13, STORY-TRAINEE-14, STORY-TRAINEE-16, STORY-TRAINEE-24
- [Trainer](user_stories.md#trainer): STORY-TRAINER-9, STORY-TRAINER-12, STORY-TRAINER-35

## USECASE-3: Follow a Training Week

### Starting Conditions

- The trainee has joined an active program.
- The current level sets the week’s requirements.
- Any maintenance criteria from earlier levels still apply.

### Main Path

1. The weekly summary in USECASE-4 shows scheduled workouts, outstanding activities, and time estimates. The trainee can see detailed plans for the next three days.
2. The platform generates any scheduled workouts using the trainer’s guidance and current restrictions. It combines applicable maintenance work into the same sessions.
3. The trainee follows each applicable path below. Workouts and activities can occur independently or in the same week.
4. The platform credits a workout as soon as the trainee reports completion with the required evidence. The trainer can inspect unusual results.

### Other Paths

| Condition | Response |
| --- | --- |
| A workout is scheduled. | The workout notification gives the day’s plan and may preview upcoming sessions. The trainee reviews exercise guidance as needed and submits one report with evidence after the workout. |
| The trainee completes only part of a workout. | The workout counts as reported. The trainee can mention partial work in an optional note without logging individual exercises. |
| A temporary limit changes. | Either person can set the limit. The platform revises affected workouts for that period. If training needs to stop, the pair discuss a pause outside the platform under USECASE-8. |
| A generated workout is unsuitable. | The trainer can replace or adjust it within current limits without reviewing every workout. |
| A workout or its evidence is still outstanding later that day. | In M2, the trainee can receive one optional reminder. |
| A trainer-assigned activity is outstanding. | The trainee sees it until they can complete it, then submits an explanation or evidence for trainer review. A pending activity alone does not trigger daily workout reminders. |
| The trainee reports meeting a criterion. | The report requires trainer approval. The trainer can receive an immediate alert or review the report in the weekly summary. The same process applies to level and program criteria. |
| No workout is scheduled. | The trainee receives no workout notification and accrues no missed workout. If no activity is due either, no report is required. |
| A commitment is missed or performance falls below an agreed target. | The platform respects notification limits when explaining the gap and how to recover. The trainer decides whether the program needs to change. |
| The trainee spots a mistake after submission. | In M2, the trainee can correct the original report or update its evidence. |
| Automation fails. | The platform identifies the affected work and offers a way to retry it. USECASE-7 covers failures that prevent completion or reporting. |

### Outcome

- Both people can see completed work.
- Both can identify outstanding commitments.
- Both can see which decisions are pending.
- The trainer decides whether the trainee stays, advances, or returns to an earlier level.

### Related Stories

- [Trainee](user_stories.md#trainee): STORY-TRAINEE-3, STORY-TRAINEE-6, STORY-TRAINEE-7, STORY-TRAINEE-8, STORY-TRAINEE-15, STORY-TRAINEE-16, STORY-TRAINEE-18, STORY-TRAINEE-21, STORY-TRAINEE-26, STORY-TRAINEE-27, STORY-TRAINEE-32, STORY-TRAINEE-35
- [Trainer](user_stories.md#trainer): STORY-TRAINER-3, STORY-TRAINER-4, STORY-TRAINER-5, STORY-TRAINER-8, STORY-TRAINER-10, STORY-TRAINER-11, STORY-TRAINER-12, STORY-TRAINER-14, STORY-TRAINER-24, STORY-TRAINER-28

## USECASE-4: Conduct a Weekly Review

### Starting Conditions

- The program has a recurring weekly check-in schedule.

### Main Path

1. At check-in time, the platform compares completed work with planned work and highlights trends and gaps.
2. The platform sends both people a phone notification that their weekly summary is ready.
3. The trainee sees the upcoming schedule first, followed by a recap of the past week.
4. The trainer sees the past week’s results first, followed by the upcoming plan.
5. The trainer checks anomalies and decides whether to approve pending activity and criterion reports.
6. The trainer uses the summary to decide when to contact the trainee or adjust the plan.

### Other Paths

| Condition | Response |
| --- | --- |
| The trainer takes no action. | Training continues without a formal sign-off. Pending decisions appear in each weekly summary until resolved. |
| A decision arises between check-ins. | The trainer can review evidence, approve activities, or change levels at any time. |
| Evidence is unclear. | The pair discuss it outside the platform. In M2, the trainee can correct the original report. |
| A credited workout did not happen. | The trainer removes the reported workout. It no longer counts toward any criterion. |
| The trainer rejects a pending criterion report. | The criterion returns to unmet. The trainer gives feedback outside the platform. |
| A level change may be appropriate. | The trainer considers advancement under USECASE-5 or regression under USECASE-9. |

### Outcome

- The trainee knows what to expect this week.
- The trainer sees only the results, evidence, and decisions needed to judge whether to intervene.

### Related Stories

- [Trainee](user_stories.md#trainee): STORY-TRAINEE-3, STORY-TRAINEE-5, STORY-TRAINEE-18, STORY-TRAINEE-32, STORY-TRAINEE-35
- [Trainer](user_stories.md#trainer): STORY-TRAINER-3, STORY-TRAINER-4, STORY-TRAINER-6, STORY-TRAINER-8, STORY-TRAINER-14, STORY-TRAINER-16, STORY-TRAINER-24, STORY-TRAINER-30

## USECASE-5: Complete a Level

### Starting Conditions

- The current level has defined completion criteria.

### Main Path

1. The platform applies measurable rules to recorded results. The trainer evaluates criteria that require judgment and approves or rejects trainee claims.
2. When all level criteria are satisfied, the platform shows the trainer that the trainee is eligible to advance.
3. The trainer confirms readiness and checks that earlier foundations still hold.
4. The trainer confirms the next level is ready and promotes the trainee.
5. The platform celebrates the achievement with a personal highlight, such as a statistic showing how far the trainee has come.
6. The platform introduces the next level and explains how expectations change.
7. The platform replans the rest of the week and sends the trainee a revised schedule.

### Other Paths

| Condition | Response |
| --- | --- |
| An activity needs approval. | The trainer can approve the activity upon submission or during the weekly review. It counts once approved. |
| A criterion remains unmet. | The trainer can grant credit for that criterion without changing the rule or the reported results. |
| An earlier foundation has lapsed. | The trainer reassesses that foundation using USECASE-9. |
| The next level is unfinished or promotion is pending. | The platform continues following the current level’s workout guidance. The weekly summary flags the pending decision. |
| The program target appears satisfied. | The trainer follows USECASE-10 to complete the program. |

### Outcome

- The trainee never needs to request promotion.
- Only the trainer can promote the trainee to a prepared level.
- The previous level’s maintenance criteria take effect upon promotion.

### Related Stories

- [Trainee](user_stories.md#trainee): STORY-TRAINEE-1, STORY-TRAINEE-2, STORY-TRAINEE-3, STORY-TRAINEE-5, STORY-TRAINEE-33, STORY-TRAINEE-34, STORY-TRAINEE-35
- [Trainer](user_stories.md#trainer): STORY-TRAINER-2, STORY-TRAINER-4, STORY-TRAINER-5, STORY-TRAINER-8, STORY-TRAINER-16, STORY-TRAINER-24, STORY-TRAINER-31, STORY-TRAINER-32

## USECASE-6: Maintain Earlier Levels

### Starting Conditions

- The trainee has progressed beyond at least one level.
- An earlier level has an ongoing maintenance criterion.

### Main Path

1. The trainer plans each level so its demands and all earlier maintenance requirements fit the trainee’s available time.
2. The platform checks which requirements the planned workouts already cover. For example, three scheduled workouts can meet a three-day routine requirement without extra exercises.
3. The platform spreads any extra maintenance exercises across the week’s workouts within the trainee’s limits.
4. The trainee submits one report per workout.
5. The platform counts the same work toward every applicable criterion for the trainer to review.

### Other Paths

| Condition | Response |
| --- | --- |
| The trainer allows an activity to replace a workout. | One report can satisfy the activity requirement and count toward the workout schedule. |
| An activity does not qualify as a substitute. | Completing it leaves the scheduled workout outstanding. |
| The combined work still exceeds the available time. | The platform flags the conflict for the trainer to revise the plan. |
| Training limits prevent the planned work. | The trainer adjusts the plan within those limits or discusses a pause with the trainee. |

### Outcome

- Maintenance criteria remain mandatory throughout the program.
- The trainee reports each effort once.
- The trainer can distinguish current progress from ongoing maintenance.

### Related Stories

- [Trainee](user_stories.md#trainee): STORY-TRAINEE-7, STORY-TRAINEE-15, STORY-TRAINEE-28
- [Trainer](user_stories.md#trainer): STORY-TRAINER-5, STORY-TRAINER-10, STORY-TRAINER-12, STORY-TRAINER-20, STORY-TRAINER-21, STORY-TRAINER-28, STORY-TRAINER-33

## USECASE-7: Address Missed Commitments

### Starting Conditions

- A scheduled commitment is due or an agreed performance target is ready for review.
- The program was active during the relevant period.

### Main Path

1. The platform marks a workout missed at day’s end if the required submission is missing and no confirmed platform failure prevented it.
2. The next day’s status update acknowledges the miss and points to the next scheduled workout. On training days, this feedback appears in the workout notification.
3. The trainee continues with the existing schedule. Missed workouts do not roll over automatically.
4. The trainer reviews the pattern and decides whether to intervene.

### Other Paths

| Condition | Response |
| --- | --- |
| Misses form a pattern. | The platform calls out the pattern directly and suggests how to resume. Notification limits still apply. |
| Required evidence arrives after the deadline. | The workout remains missed in M1. In M2, the trainee can submit late evidence for credit against the original workout. |
| The trainee anticipates a scheduling conflict. | In M2, the trainee can reschedule before missing the workout. |
| A confirmed platform failure prevents training or reporting on time. | The affected automation can be rerun. The failure triggers no missed workout, loss of progress, or negative feedback, even if recovery takes until the next day. |
| Work was reported but performance fell below target. | Feedback identifies the shortfall while preserving the completed work. |
| The trainee does not respond. | Automated follow-up stops at the notification limit. Further follow-up belongs to the trainer. |

### Outcome

- The trainee has a clear way to resume.
- A miss alone never changes the trainee’s level.

### Related Stories

- [Trainee](user_stories.md#trainee): STORY-TRAINEE-9, STORY-TRAINEE-10, STORY-TRAINEE-21, STORY-TRAINEE-26, STORY-TRAINEE-29
- [Trainer](user_stories.md#trainer): STORY-TRAINER-3, STORY-TRAINER-6, STORY-TRAINER-7, STORY-TRAINER-8, STORY-TRAINER-14

## USECASE-8: Pause and Resume Training

### Starting Conditions

- The trainer and trainee agree outside the platform to take a break.

### Main Path

1. The trainer pauses the active program.
2. The platform notifies the trainee and suspends all obligations and reminders.
3. Without an end date, the pause continues until the trainer resumes training.
4. The platform replans from the point of interruption using current training limits.
5. The platform notifies the trainee that training has resumed and sends the revised schedule for the rest of the week.

### Other Paths

| Condition | Response |
| --- | --- |
| The break starts later. | In M2, the trainer can schedule the pause to start on the agreed date. |
| The pair agree on a return date. | In M2, the trainer can set an end date on the pause. Training resumes automatically on that date. |
| Activities or approvals are pending. | They remain open. The trainee may submit work and the trainer may review it voluntarily during the pause. |
| The break interrupts a qualifying period. | Time already earned still counts. The break neither advances nor resets the qualifying period. |
| The trainee’s circumstances have changed. | The pair update shared limitations. The trainer reassesses the plan before incompatible work resumes. |

### Outcome

- Both people see the same program status.
- The break adds no missed workouts.
- A pause alone leaves the trainee’s level unchanged.

### Related Stories

- [Trainee](user_stories.md#trainee): STORY-TRAINEE-16, STORY-TRAINEE-17, STORY-TRAINEE-34
- [Trainer](user_stories.md#trainer): STORY-TRAINER-12, STORY-TRAINER-15, STORY-TRAINER-22

## USECASE-9: Reestablish an Earlier Foundation

### Starting Conditions

- Evidence or changed circumstances call an earlier foundation into question.

### Main Path

1. The trainer compares results with each maintenance criterion on the dashboard.
2. If a foundation has lapsed, the trainer discusses the setback and the path back with the trainee outside the platform.
3. The trainer selects the level to revisit and decides what the trainee must demonstrate again.
4. The platform adapts upcoming work to the selected level and current restrictions.
5. The trainee receives a revised schedule for the rest of the week.
6. Once the foundation is restored, the trainer chooses where the trainee resumes and the platform refreshes the schedule.

### Other Paths

| Condition | Response |
| --- | --- |
| A maintenance criterion goes unmet. | In M2, the platform alerts the trainer. It neither recommends nor initiates a level change. |
| The trainer confirms the foundation still holds. | The trainee stays at the current level. The trainer can adjust the plan if needed. |
| The trainee needs a break. | The trainer can pause training by agreement under USECASE-8. |
| Earlier results still establish intermediate levels. | The trainer can return the trainee directly to their previous level without repeating those levels. |

### Outcome

- Historical results remain intact.
- The trainee knows which foundation needs attention.
- The trainer determines what qualifies the trainee to return.

### Related Stories

- [Trainee](user_stories.md#trainee): STORY-TRAINEE-2, STORY-TRAINEE-5, STORY-TRAINEE-16, STORY-TRAINEE-34
- [Trainer](user_stories.md#trainer): STORY-TRAINER-5, STORY-TRAINER-6, STORY-TRAINER-12, STORY-TRAINER-21, STORY-TRAINER-23, STORY-TRAINER-34

## USECASE-10: Complete a Program

### Starting Conditions

- The program has a target state with verifiable criteria.

### Main Path

1. The trainer checks target criteria using the same evaluation rules as level criteria in USECASE-5.
2. Once all target criteria are satisfied, the trainer closes the program.
3. The platform immediately stops generating workouts, tracking obligations, sending reminders, and issuing weekly summaries.
4. The platform celebrates completion on a larger scale than a level promotion and gives the trainee a unique reward.

### Other Paths

| Condition | Response |
| --- | --- |
| The last defined level is complete but the target remains unmet. | The program stays open. The trainer identifies the remaining gap and updates the plan. |
| The trainee wants to continue training on the platform. | The trainer and trainee start a new program from scratch using USECASE-1. |

### Outcome

- All automated follow-up for the completed program ends.
- The trainee retains full access to everything in the completed program.
- Further training requires a new program.

### Related Stories

- [Trainee](user_stories.md#trainee): STORY-TRAINEE-25, STORY-TRAINEE-30, STORY-TRAINEE-31, STORY-TRAINEE-35
- [Trainer](user_stories.md#trainer): STORY-TRAINER-2, STORY-TRAINER-8, STORY-TRAINER-14, STORY-TRAINER-24, STORY-TRAINER-25
