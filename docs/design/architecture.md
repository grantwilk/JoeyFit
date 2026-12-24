# System Architecture

Trainers and trainees use a shared web application. One backend applies the same training rules to requests from phones, desktop browsers, and scheduled tasks.

Start with the [program use cases](../discovery/use_cases.md). The [technology stack](technology_stack.md) maps the components below to the services that run them. The [data model](data_model.md) describes their records and [authentication](authentication.md) defines who can use them.

## Components

```mermaid
flowchart LR
    Browser[Phone or desktop] -->|Sign in| Identity[Identity provider]
    Browser -->|Requests and reports| API[Application API]
    API -->|Verify identity| Identity
    API --> Core[Training rules]
    Clock[Scheduler] --> Worker[Background worker]
    Worker --> Core
    Core --> DB[(Program records and pending work)]
    API --> Files[(Private evidence)]
    Worker -->|Limited training context| Model[Plan generator]
    Worker --> Push[Push service]
    Push --> Browser
```

The API handles interactive requests. The worker generates plans and delivers scheduled updates. Both use the same training rules with separate permissions. The backend evaluates measurements and enforces evidence requirements. The generator can suggest exercises but cannot write records or make [coaching decisions](../discovery/goals.md#non-goals).

## How Work Moves Through the System

### Establish a Program

1. The trainer records the starting point and target. The trainee can join before or after planning.
2. The trainer can draft levels manually or request a proposal. The worker sends only the inputs needed for planning to the generator.
3. The backend checks the proposal against the program rules. The trainer can edit or discard it.
4. Once the trainee has joined and the trainer has approved the first level, the backend can activate the program. A level without workouts still supports assigned activities.

### Plan and Revise a Week

1. The worker reads the current program revision, available time, applicable maintenance, and effective limits.
2. The generator proposes exercises within those bounds. The backend checks the result before publishing it. If no plan fits, the backend withholds incompatible work and flags the conflict for the trainer.
3. The trainer can replace a workout. A changed restriction, level, or schedule invalidates affected future work. The backend rejects stale results using the [revision checks](data_model.md#consistency-rules).
4. The trainee sees one schedule, including a detailed three-day outlook. The worker replans only affected sessions that have yet to take place.

### Report and Review

1. The API verifies access and accepts the report with its evidence. It confirms success only after required files and the report are available.
2. The backend credits a reported workout immediately. It sends activity reports and criterion claims to the trainer for approval. The [credit rules](data_model.md#reports-and-credit) cover substitute activities.
3. The trainer can resolve pending decisions at any time. Training continues without a weekly sign-off.

### Deliver Scheduled Work

A recurring worker finds due tasks using the program’s local schedule. Before sending, it checks the current program state, recipient, notification limits, and prior delivery attempts. The app keeps the plan and review available even when phone delivery fails.

| Trigger | Recipient and Behavior |
| --- | --- |
| Scheduled workout | The trainee receives the day’s plan. The worker checks for [missed commitments](../discovery/use_cases.md#usecase-7-address-missed-commitments) before the next daily update. |
| [Weekly check-in](../discovery/use_cases.md#usecase-4-conduct-a-weekly-review) | Both people receive a notification. The trainer sees results and pending decisions first. The trainee sees the upcoming plan first. |
| [Pause or return](../discovery/use_cases.md#usecase-8-pause-and-resume-training) | The trainee receives both state changes even when routine reminders are suspended. Returning includes a revised schedule for the rest of the week. |
| Level change | The trainee receives the revised schedule for the rest of the week. |
| Program closure | The worker cancels outstanding jobs and sends no further reminders or summaries. |

## Failure Handling

| Failure | Expected Behavior |
| --- | --- |
| A request is retried after a lost response. | The API returns the original submission result without duplicating credit. |
| A worker stops after saving the plan. | The worker resumes delivery without regenerating the plan. |
| A provider returns an unusable workout. | The worker keeps compatible work, limits retries, and flags unresolved conflicts for the trainer. |
| A confirmed platform failure prevents training or reporting. | The backend protects the affected obligation from penalties and allows a retry, even after the deadline. This includes failure to deliver a compatible workout. The program stays active unless the trainer pauses it. |
| A reminder arrives after a plan change. | Opening it retrieves the current plan. The worker suppresses obsolete messages still waiting to be sent. |
