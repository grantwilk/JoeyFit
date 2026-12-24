# Validation

Evaluate the [user stories](../discovery/user_stories.md) against the [use cases](../discovery/use_cases.md). Record the input, expected result, observed result, and evidence for each tested decision. Keep untested behaviors explicit.

## Training Scenarios

| Use Case | Exercise | Pass Condition |
| --- | --- | --- |
| 1 · Establish | Try manual and suggested levels, a vague goal, and an edited criterion. | Approval requires a verifiable target. Qualifying history survives edits. |
| 2 · Onboard | Plan before and after invitation acceptance. Try a reused invitation. | Training starts only with an enrolled trainee and approved first level. Reuse grants no access. |
| 3 · Train | Open a workout from the alert, add evidence, and interrupt submission. | Retry yields one receipt. An undated activity causes no daily workout alert. |
| 4 · Review | Compare both summaries and leave a claim pending. | The trainee sees the upcoming plan first. The trainer sees results first. Training continues. Removing invalid credit preserves unrelated results. |
| 5 · Advance | Meet the last criterion with the next level unprepared. Prepare it and promote midweek. | Current guidance persists until promotion. The new plan covers the remaining week. |
| 6 · Maintain | Leave a timely substitute pending across midnight, then approve it. Constrain available time. | No miss or credit occurs while pending. Approval counts attendance once. Extra maintenance fits the week or a conflict reaches the trainer. |
| 7 · Miss | Compare no submission, recurring misses, and a confirmed outage. | The next update identifies a miss. No automatic regression or outage penalty occurs. |
| 8 · Pause | Pause midweek with an open activity, then resume. | Reminders stop, decisions stay available, and earned time survives. Verify both state notifications. |
| 9 · Rebuild | Change a restriction while work is generating. Revisit a foundation and restore the earlier plan. | The stale result cannot publish. The trainer controls the return and prior results remain visible. |
| 10 · Finish | Complete a level before the target, then confirm the target. | Only trainer closure ends scheduling. The award and history remain available. |

## Experience Review

Use the [interactive studies](mockups/index.html) to compare navigation and [visual treatments](visual_design.md). Start each walkthrough from Reset. Include the failure paths in the [experience guide](user_experience.md). Story shortcuts identify a relevant view. Opening a view alone is insufficient evidence that a story works.

- Test widths from 320 pixels through tablet and desktop, portrait and landscape, zoomed text, long labels, and touch targets. Reject clipped actions, unintended scrolling, and overlapping text.
- Walk the flow using keyboard only. Check visible focus, dialog return, labels, status announcements, contrast, screen reader order, and reduced motion.
- Ask a trainee to find the next workout and report it without help. Ask a trainer to identify a missed commitment and approve an activity. Record unnecessary steps and unclear language.
- On physical Android and iOS devices, verify installation, permissions, background delivery, and reopening the correct session. Repeat trainer edits in a desktop browser.

## Service and Developer Checks

Use an isolated environment with fictional accounts. Exercise the [access checks](authentication.md#access-checks), concurrent trainer edits, repeated requests, scheduler restarts, day boundaries, and clock changes. Confirm that a different account cannot retrieve evidence or act through a revoked session.

Evaluate generated workouts against fixed constraints and trainer-reviewed samples. Include insufficient time, conflicting limits, no workout guidance, and unsupported exercises. Reject an invalid plan even when the model returns a convincing explanation.

Verify that a restore cannot revive revoked sessions, used invitations, or obsolete reminders. Run the [recovery paths](operations.md#recovery-paths) and [cost checks](infrastructure.md#durability-and-cost). Verify an agent can diagnose a redacted failure, propose a revision, validate each affected role, and prepare a reversible release for human approval.

## Evidence for Review

Report simulated outcomes separately from browser measurements and live service results. Include the tested revision, environments, role, sample data, screenshots where useful, and unresolved assumptions. Stop release for an access violation, lost report, duplicate credit, incompatible workout, or blocked essential action. Recheck the affected path after a fix.
