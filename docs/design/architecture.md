# System Architecture

A trainer and trainee use the same progressive web app on a phone or desktop. The browser displays the plan and collects reports. The hosted backend keeps the authoritative records and runs scheduled work even when the app is closed.

## Components

The backend has two entry points into the same Python application. The **Training API** handles requests from the app. The **Workout and Notification Coordinator** prepares sessions, summarizes progress, and sends updates on a schedule. Both call the same training rules, much like a command handler and a timer task calling a shared library.

| Component | Where It Runs | Responsibility |
| --- | --- | --- |
| Training Web App | Phone or desktop browser | Displays plans, collects evidence, and opens the latest workout when the trainee taps a notification. |
| Sign-In Provider | Managed service | Signs users in and supplies proof of identity. The API decides [which records they can access](authentication.md#access-by-role). |
| Training API | Hosted backend | Handles interactive requests, checks permissions, and returns plans or submission receipts. |
| Job Timer | Managed service | Invokes the coordinator periodically. The coordinator determines which jobs are due in each program’s time zone. |
| Workout and Notification Coordinator | Hosted backend | Prepares workouts, computes weekly summaries, and requests delivery of eligible notifications. |
| Training Rules Library | Python code shared by the API and coordinator | Checks restrictions, evaluates measurements, and determines credit. The trainer retains [coaching authority](../discovery/goals.md#non-goals). |
| Program and Workout Generator | Managed model called through a Python adapter | Suggests a program or workout from limited training context. It cannot publish a plan or write to the database. |
| Training Database | Managed database | Stores the [program, revisions, reports, and pending work](data_model.md#records-and-ownership). |
| Evidence File Store | Managed file storage | Holds photos and other evidence. Reports in the database reference these files. |
| Push Notification Service | External delivery service | Routes a notification to a subscribed device. The app can retrieve the plan even if the alert never arrives. |

The [technology stack](technology_stack.md) maps these responsibilities to specific tools and services.

## Data Flow

Each arrow names the data moving from sender to recipient. Follow the **proposed workout** back to the coordinator. Only a validated plan reaches the database. The app retrieves it through the API.

```mermaid
flowchart TB
    Generator[Program and Workout Generator] -->|Proposed workout| Coordinator[Workout and Notification Coordinator]
    Coordinator -->|Goals, limits and available time| Generator
    Records[(Training Database)] -->|Revision, limits, due jobs and delivery history| Coordinator
    Coordinator -->|Validated plan, pending jobs and delivery attempts| Records
    Coordinator -->|Reminder and link| Push[Push Notification Service]
    Push -->|Notification| App[Training Web App]
    App -->|Workout request or report| API[Training API]
    API -->|Workout or receipt| App
    Records -->|Plan and progress| API
    API -->|Report and file reference| Records
    API -->|Evidence file| Files[(Evidence File Store)]
```

This view follows a signed-in user. The [sign-in exchange](authentication.md#sign-in-and-sessions) happens separately. The job timer supplies the trigger, and the training rules run inside the API and coordinator. Neither needs a separate data transfer here.

## Execution Flow

Each arrow shows **what runs next** for a scheduled workout. The job timer starts the coordinator, which checks for work due on active programs. Planning and delivery can happen on separate runs.

```mermaid
flowchart TD
    Start[Job timer starts the coordinator] --> Read[Load program and due jobs]
    Read --> Due{Workout task due?}
    Due -->|No| Stop[Skip this workout]
    Due -->|Yes| Ready{Valid plan saved?}
    Ready -->|No| Generate[Request and await proposal]
    Generate --> Check[Check proposal against training rules]
    Check --> Fits{Compatible?}
    Fits -->|No| Hold[Withhold and handle failure]
    Fits -->|Yes| Save[Save plan and reminder only if revision matches]
    Save -->|Stale| Discard[Discard and reassess]
    Save -->|Saved| Eligible{Delivery check}
    Ready -->|Yes| Eligible
    Eligible -->|Too early| Wait[Keep pending]
    Eligible -->|Obsolete| Cancel[Cancel reminder]
    Eligible -->|Due and allowed| Send[Request push delivery]
    Send --> Record[Record attempt]
```

Saving before sending lets the coordinator retry a failed reminder without generating another workout. If the trainer replaces a session during generation, the [revision check](data_model.md#consistency-rules) prevents the older result from overwriting it.

Tapping the reminder starts a separate request. The API checks access and loads the latest plan. When the trainee submits a report, the API calls the shared rules to determine credit.

## Program Workflows

### Establish a Program

1. The trainer records the starting point and target. The trainee can join before or after planning.
2. The trainer can draft levels manually or request a proposal. The coordinator sends only the inputs needed for planning to the generator.
3. The backend checks the proposal against the program rules. The trainer can edit or discard it.
4. Once the trainee has joined and the trainer has approved the first level, the backend can activate the program. A level without workouts still supports assigned activities.

### Plan and Revise a Week

1. The coordinator reads the current program revision, available time, applicable maintenance, and effective limits.
2. The generator proposes exercises within those bounds. The backend checks the result before publishing it. If no plan fits, the backend withholds incompatible work and flags the conflict for the trainer.
3. The trainer can replace a workout. A changed restriction, level, or schedule invalidates affected future work.
4. The trainee sees one schedule, including a detailed three-day outlook. The coordinator replans only affected sessions that have yet to take place.

### Report and Review

1. The Training API verifies access and accepts the report with its evidence. It confirms success only after required files and the report are available.
2. The backend credits a reported workout immediately. It sends activity reports and criterion claims to the trainer for approval. The [credit rules](data_model.md#reports-and-credit) cover substitute activities.
3. The trainer can resolve pending decisions at any time. Training continues without a weekly sign-off.

### Deliver Scheduled Work

The coordinator finds due tasks using the program’s local schedule. Before sending, it checks the current program state, recipient, notification limits, and prior delivery attempts. The app keeps the plan and review available even when phone delivery fails.

| Trigger | Recipient and Behavior |
| --- | --- |
| Scheduled workout | The trainee receives the day’s plan. The coordinator checks for [missed commitments](../discovery/use_cases.md#usecase-7-address-missed-commitments) before the next daily update. |
| [Weekly check-in](../discovery/use_cases.md#usecase-4-conduct-a-weekly-review) | Both people receive a notification. The trainer sees results and pending decisions first. The trainee sees the upcoming plan first. |
| [Pause or return](../discovery/use_cases.md#usecase-8-pause-and-resume-training) | The trainee receives both state changes even when routine reminders are suspended. Returning includes a revised schedule for the rest of the week. |
| Level change | The trainee receives the revised schedule for the rest of the week. |
| Program closure | The coordinator cancels outstanding jobs and sends no further reminders or summaries. |

## Failure Handling

| Failure | Expected Behavior |
| --- | --- |
| A request is retried after a lost response. | The API returns the original submission result without duplicating credit. |
| The coordinator stops after saving the plan. | The coordinator resumes delivery without regenerating the plan. |
| The generator returns an unusable workout. | The coordinator keeps compatible work, limits retries, and flags unresolved conflicts for the trainer. |
| A confirmed platform failure prevents training or reporting. | The backend protects the affected obligation from penalties and allows a retry, even after the deadline. This includes failure to deliver a compatible workout. The program stays active unless the trainer pauses it. |
| A reminder arrives after a plan change. | Opening it retrieves the current plan. The coordinator suppresses obsolete messages still waiting to be sent. |
