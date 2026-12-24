# Program Use Cases

These use cases follow one trainer and trainee who already work together. Their example program starts with Health Foundation and Routine. Other programs can use different levels. Program setup and onboarding can happen in either order or together.

## UC-1 — Establish a Program

**Objective** — Turn a shared understanding of the trainee’s starting state and target state into a program the trainer can approve.

1. The pair discuss the trainee’s fitness, limitations, equipment, schedule, and motivation. The trainee wants to get in shape and eventually complete a fitness event.
2. The platform asks how the pair will know the trainee is “in shape.” The trainer cannot finalize the target with that phrase alone. They agree that an official finish result will demonstrate completion of the chosen event.
3. The platform proposes levels and criteria. The trainer reviews the proposal, defines Health Foundation in detail, and leaves Routine as an outline.
4. For Health Foundation, the trainer requires two activities, completing an assessment and obtaining clearance to begin training. They specify no workouts and approve the first level.

**Outcome** — The program has a verifiable target and a first level ready to use. A program focused on consistency could instead use a measurable routine as its target.

**Other paths**

- The trainer can plan manually, define only the first level, or prepare the entire program. They can add, edit, or remove levels later.
- Completing the last defined level does not establish that the trainee met the program target. The trainer checks the target criteria separately.
- If Routine is still an outline, the trainer must finish defining it before promoting the trainee.

**Related stories** — [T1, T13](user_stories.md#trainee) and [R1, R2, R5, R10](user_stories.md#trainer).

## UC-2 — Onboard a Trainee

**Objective** — Connect the pair without requiring either person to repeat an earlier conversation.

1. The trainer invites the trainee. They may already have recorded details the trainee provided outside the platform.
2. The trainee confirms those details or adds missing context. The trainer can review and edit everything the trainee can change.
3. The trainee sets up notifications. The trainer retains authority over commitments, progression criteria, and level changes.

**Outcome** — The trainee can join before planning is complete. Once the trainer has approved the first level, the trainee can see what to do and what evidence to provide.

**Related stories** — [T13, T14, T24](user_stories.md#trainee) and [R9, R18](user_stories.md#trainer).

## UC-3 — Follow a Training Week

**Objective** — Keep the trainee informed without repeatedly prompting them about work they cannot yet complete.

### A Week Without Workouts

1. The trainee books an assessment three weeks away. The proposed weekly overview lists the outstanding activities at the start of each week.
2. All days are rest days. The trainee receives no daily workout reminders or missed-workout alerts while waiting.
3. After the appointment, the trainee reports what they completed. The trainer reviews the activities, finishes defining Routine, and authorizes progression once the criteria are met.

### A Week With Workouts

1. The trainer sets a Routine criterion of training on three distinct days per week for three consecutive weeks. The trainee must maintain three active days per week afterward.
2. The trainer asks for easy sessions of 15 minutes or less. The platform schedules a Monday walk, Wednesday band exercises, and a Friday walk.
3. The proposed weekly overview shows all three sessions. On Monday, the daily notification gives the trainee the walk and a short preview of the next two days.
4. The trainee completes the walk and submits evidence once. The other sessions follow the same pattern.

**Outcome** — Three active days earn one qualifying week. The trainer still decides when to advance the trainee.

**Other paths**

- A missed commitment can trigger performance feedback. An optional same-day reminder about outstanding work belongs to M2.
- If the trainer extends the requirement to four weeks after two qualifying weeks, those two weeks still count. Shortening it to two makes the trainee eligible for review. Removing the criterion ends the obligation while preserving the records.

**Related stories** — [T3, T7, T8, T15, T26, T27](user_stories.md#trainee) and [R3, R4, R5, R10](user_stories.md#trainer).
