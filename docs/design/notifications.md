# Notifications

Notifications take each person directly to the relevant plan, report, or decision. The [Workout and Notification Coordinator](architecture.md#deliver-scheduled-work) uses the program’s time zone and checks eligibility again before delivery.

## Delivery Rules

| Trigger | Recipient | Content and Limit |
| --- | --- | --- |
| Training morning | Trainee | One plan per scheduled day with duration and a link to instructions and evidence. No workout message on rest days. |
| Miss or performance gap | Trainee | Include the gap and next action in the following day’s update. On a rest day send a status update only. Combine repeated misses into one direct, supportive message. |
| Optional follow-up | Trainee | At most once later that day if enabled and work or evidence remains outstanding. Suppress on receipt. |
| Weekly check-in | Both | One summary per person. Lead with upcoming work for the trainee and results for the trainer. Include pending activities without daily overdue alerts. |
| Missed workout or milestone | Trainer | Deliver immediately or include in a daily or weekly digest according to trainer preferences. |
| Criterion submitted | Trainer | According to preferences, alert immediately or group into a digest. Pending decisions remain visible each week. The target follows the same rule. |
| Level or pause change | Trainee | One notice per change. Return and level changes open the revised schedule. Pause confirmation bypasses the reminder suspension. |
| Completion | Trainee | Show the final celebration and history. Cancel queued training messages. |

## Limits and Recovery

Suspend routine alerts throughout a pause. Group messages for the same recipient and event. Fold performance feedback into an existing daily message when possible. Default to one daily update and no optional follow-up. Stop after the applicable limit. Leave further accountability to the trainer.

A reminder never proves delivery, attendance, or consent. Respect device permission and [session revocation](authentication.md#private-data-and-recovery). Show the plan and pending decisions in the app even if push is unavailable. Allow notification setup to be retried.

Before retrying, check the delivery record and whether the triggering condition still holds. Suppress stale reminders after completion, replacement, or pause. Record confirmed failures for recovery without exposing private report contents.
