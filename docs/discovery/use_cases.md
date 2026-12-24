# Program Use Cases

Program setup and trainee onboarding can happen in either order or together. Training can begin once the trainee has joined and the trainer has approved the first level.

## USECASE-1: Establish a Program

The trainer and trainee agree on a starting point, a target, and how to recognize success. The trainer builds or refines the program and approves the first level so training can begin once the trainee joins.

### Starting Conditions

- The trainer is preparing a program for an existing trainee.
- The trainee can contribute before or during planning.
- The pair can discuss the program outside the platform.

### Main Path

1. The trainer and trainee describe the starting state and agree on a target state. The target can be a sustainable routine, an achievement, or both.
2. The trainer specifies how to verify the target. If the criteria are too vague to assess, the platform prompts the trainer to clarify them before approval.
3. The platform proposes levels and criteria. The trainer reviews the proposal and can add, change, or remove levels.
4. For the first level, the trainer defines its purpose, completion criteria, and any maintenance criteria. They assign any required activities and specify whether to generate workouts and what guidance to follow.
5. The trainer approves the first level.

### Other Paths

| Condition | Response |
| --- | --- |
| The trainer prefers to plan manually. | The trainer defines the levels directly or uses only selected parts of the proposal. |
| The trainer chooses how far ahead to plan. | The trainer can define only the first level, outline later levels, or prepare the entire program. A trainee can advance only to a level the trainer has defined and approved. |
| The trainer revises an active criterion. | The platform preserves history and counts prior work that meets the revised criterion. Removing a criterion ends the obligation without deleting results. |

### Outcome

- The program has a verifiable target.
- The trainer has approved the first level.
- Completing the last defined level does not automatically end the program.
- The trainer evaluates the target criteria separately.

### Related Stories

- [Trainee](user_stories.md#trainee): STORY-TRAINEE-1, STORY-TRAINEE-13
- [Trainer](user_stories.md#trainer): STORY-TRAINER-1, STORY-TRAINER-2, STORY-TRAINER-5, STORY-TRAINER-9, STORY-TRAINER-10

## USECASE-2: Onboard a Trainee

The trainer invites someone they already coach, and the pair confirm the information needed to personalize training. The trainee sets up access and notifications so they can follow the plan as soon as the first level is ready.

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
| The trainer already has the information. | The trainer records it on the trainee’s behalf. The trainee can review it without entering it again. |
| The pair work through setup together. | Either person can enter shared information during the same conversation. |
| The first level is still being planned. | The trainee can finish onboarding without taking on training obligations. |

### Outcome

- The trainee has access through their trainer.
- Once training begins, the trainee can see their commitments.
- The active plan explains how to report progress.

### Related Stories

- [Trainee](user_stories.md#trainee): STORY-TRAINEE-13, STORY-TRAINEE-14, STORY-TRAINEE-16, STORY-TRAINEE-24
- [Trainer](user_stories.md#trainer): STORY-TRAINER-9, STORY-TRAINER-12

## USECASE-3: Follow a Training Week

The trainee reviews the week’s commitments, completes any scheduled workouts and assigned activities, and reports progress. The trainer reviews the results and decides whether to continue at the current level, advance, or revisit an earlier one.

### Starting Conditions

- The trainee has joined an active program.
- The current level sets the week’s requirements.
- Maintenance criteria from earlier levels still apply.

### Main Path

1. The platform shows the trainee upcoming commitments, outstanding activities, and expected time requirements.
2. The platform generates any scheduled workouts using the trainer’s guidance and current restrictions. It combines applicable maintenance work into the same sessions.
3. The trainee follows each applicable path below. Workouts and activities can occur independently or in the same week.
4. The trainer reviews reported results, evidence, and gaps. The trainee can correct a report or supplement evidence without logging the same work twice.

### Other Paths

| Condition | Response |
| --- | --- |
| A workout is scheduled. | The trainee receives the day’s plan, performs the workout, and submits one report with supporting evidence. |
| A trainer-assigned activity is outstanding. | The trainee sees it until they can complete it, then submits an explanation or evidence for trainer review. A pending activity alone does not trigger daily workout reminders. |
| No workout is scheduled. | The trainee receives no workout notification and accrues no missed workout. If no activity is due either, no report is required. |
| A commitment is missed or performance falls below an agreed target. | The platform respects notification limits when explaining the gap and how to recover. The trainer decides whether the program needs to change. |
| A submission fails. | The platform explains how to recover so the trainee can distinguish a delivery failure from a missed commitment. |

### Notification Options

A proposed weekly digest would summarize outstanding activities and scheduled work. A training-day notification could preview upcoming sessions. The optional same-day reminder for unfinished work belongs to M2.

### Outcome

- Both people can see completed work.
- Both can identify outstanding commitments.
- Both can see which decisions are pending.
- The trainer decides whether the trainee stays, advances, or returns to an earlier level.

### Related Stories

- [Trainee](user_stories.md#trainee): STORY-TRAINEE-3, STORY-TRAINEE-7, STORY-TRAINEE-8, STORY-TRAINEE-15, STORY-TRAINEE-18, STORY-TRAINEE-21, STORY-TRAINEE-26, STORY-TRAINEE-27
- [Trainer](user_stories.md#trainer): STORY-TRAINER-3, STORY-TRAINER-4, STORY-TRAINER-5, STORY-TRAINER-10, STORY-TRAINER-12, STORY-TRAINER-14
