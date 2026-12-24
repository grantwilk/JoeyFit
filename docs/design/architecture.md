# System Architecture

The pilot serves one trainer and one trainee through a shared web application. The proposed design keeps training decisions in one backend so a phone, a desktop browser, and a scheduled task all apply the same rules.

Start with the [program use cases](../discovery/use_cases.md). The [technology stack](technology_stack.md) maps the components below to proposed services. The [data model](data_model.md) describes their records and [authentication](authentication.md) defines who can use them.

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

The API and worker run the same application code with different entry points and permissions. The API handles interactive requests. The worker handles scheduled work, generation, and delivery. Neither the browser nor the generator can directly change program records.

## How Work Moves Through the System

### Establish a Program

1. The trainer records the starting point and target. The trainee can join before or after planning.
2. The trainer can draft levels manually or request a proposal. The worker sends only the inputs needed for planning to the generator.
3. The backend checks the proposal against the program rules. The trainer can edit or discard it.
4. Once the trainee has joined and the trainer has approved the first level, the backend can activate the program. A level without workouts still supports assigned activities.

### Plan and Revise a Week

1. The worker reads the current program revision, available time, applicable maintenance, and effective limits.
2. The generator proposes exercises within those bounds. The backend checks the result before publishing it. If no compatible plan is available, flag the conflict for the trainer and withhold incompatible work.
3. The trainer can replace a workout. A changed restriction, level, or schedule invalidates affected future work. Reject stale generation results even if they arrive after a replacement.
4. The trainee sees one schedule, including a detailed three-day outlook. Replan only affected remaining work and preserve completed sessions.

### Report and Review

1. The API verifies access and accepts the report with its evidence. It confirms success only after required files and the report are available.
2. The backend credits a reported workout immediately. A claim about a criterion goes to the trainer. A single effort can contribute to several measurements.
3. The weekly summary highlights exceptions and pending decisions. The trainer can act at any time. Only the trainer can grant exceptions, change levels, pause training, or close a program.

### Deliver Scheduled Work

A recurring worker finds due tasks using the program’s local schedule. Before sending, it checks the current program state, recipient, notification limits, and prior delivery attempts. The app keeps the plan and review available even when phone delivery fails.

A pause suppresses obligations and reminders while preserving pending reviews. A state change can still notify the trainee. Closure cancels future work and preserves access to the completed program.

## Failure Boundaries

| Failure | Expected Behavior |
| --- | --- |
| A request is retried after a lost response. | Return the original result for the same submission. Give credit once. |
| A worker stops after saving the plan. | Resume pending delivery without regenerating the plan. |
| A provider returns an unusable workout. | Keep any compatible approved work and retry generation within a limit. Surface unresolved conflicts. |
| The platform prevents timely reporting. | Record the affected obligation and allow recovery without a miss or penalty. |
| A reminder arrives after a plan change. | Opening it retrieves the current plan. Suppress obsolete messages still waiting to be sent. |

## Design Boundaries

The [discovery decisions](../discovery/goals.md) govern the division of responsibility. Training logic will define measurable rules and qualifying periods. Automation, evidence, and notification design will specify generator inputs, acceptable proof, and delivery limits. These components must support those policies without moving coaching authority into the generator.
