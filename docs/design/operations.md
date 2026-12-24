# Operations

The platform recovers routine interruptions automatically. The developer handles exceptions that require access, judgment, or a change to the system. The trainer resolves coaching decisions.

## Detect and Contain

Track each job’s type, opaque identifier, environment, input revision, attempt count, last result, and next eligible retry. Apply the [logging restrictions](authentication.md#private-data-and-recovery). Monitor overdue obligations, the age of the oldest pending job, missing scheduler runs, evidence failures, delivery failures, and projected cost.

A monitor independent of the Workout and Notification Coordinator checks its heartbeat. Alert the developer when retries are exhausted, a deadline is at risk, or the coordinator stops checking in. Group related alerts under one incident. Show affected users the impact and recovery action without exposing internal diagnostics.

## Recovery Paths

| Symptom | First Response | Confirm Recovery |
| --- | --- | --- |
| Plan unavailable | Recheck limits and source revision. Retry transient failures. Route incompatible guidance to the trainer. | A compatible plan is visible or the affected slot is protected and flagged. |
| Report interrupted | Look up the original submission and file version. Resume missing steps under the same identifier. | One receipt appears for the original day. Workouts count once. Activities and substitutes still await trainer approval. |
| Coordinator stalled | Restore scheduling, check expired job claims, and retry outstanding work in deadline order. | Overdue work drains without duplicate credit or stale sends. |
| Push delivery uncertain | Check current eligibility and device permission. Suppress blind repeat sends after an ambiguous delivery. | The plan stays available and a controlled test reaches the intended device. |
| Release breaks a workflow | Halt rollout and restore compatible application versions. Preserve new reports. | Repeat the failing flow and verify older clients can read their data. |
| Record or evidence missing | Restrict affected writes. Restore isolated copies from a common recovery point and reconcile later accepted work. | Verify ownership, references, credit totals, and prior history before approving a switch. |
| Spend accelerates | Identify the service and task driving cost. Stop redundant generation and retries. | Confirm the new estimate and check required reminders and reporting still work. |

## Developer Handoff

Provide the agent with a redacted incident summary, impact, relevant changes, attempted recovery, and reproducible fictional input. Ask for diagnosis, options, risk, and verification steps. The developer authorizes access changes, destructive recovery, or any switch to restored data.

Close the incident only after testing the affected role, reconciling falsely missed work, and confirming that the next scheduled run succeeds. Recovery must preserve trainer authority. A service incident cannot cause a program pause or level change.
