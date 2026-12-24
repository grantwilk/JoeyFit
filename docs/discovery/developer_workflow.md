# Developer Workflow

The maintainer brings feedback from the trainer and trainee, resolves questions that need human judgment, and decides whether the result works in practice. AI coding agents handle the development work between those conversations.

## From Feedback to Release

1. **Understand the need.** The maintainer describes what happened and what the participant expected. The agent checks the [user stories](user_stories.md), asks about gaps, and records a concrete example and acceptance criteria in an issue.
2. **Agree on a plan.** The agent proposes the smallest change that meets the goal, identifies affected roles, and explains how to check the result. The maintainer reviews the plan before implementation.
3. **Build and verify.** The agent implements the change, runs the project checks, and walks through each affected role’s experience with fictional data. Check both the intended outcome and a plausible failure. Include downstream effects.
4. **Review the experience.** The agent independently checks the change, obtains a second review, and opens a pull request with evidence and any remaining risks. Give the maintainer a working preview or a short walkthrough so they can judge the result from a participant’s perspective.
5. **Release and confirm.** The maintainer accepts the change or asks for revisions. A merge triggers deployment. The agent checks the deployed behavior and the maintainer brings back feedback from actual use.

For example, when either person pauses training, the agent should check that both see the pause, reminders stop, and the trainee accumulates no missed activities. After resuming, check that reminders restart without duplicates.

## Device and Browser Validation

Android is the primary target. The first milestone also supports iOS and desktop browsers. Start with a progressive web app (PWA) that participants can set up from a link without an app store.

Record the device, operating system, browser, and result for each check. Identify any checks that still need a real device.

### Android and iOS

Run these checks separately on each mobile platform.

- Follow an invitation, add the app to the home screen, and enable notifications.
- Receive a reminder with the app closed, open the correct activity, and submit a photo. Confirm that the trainer can review it.
- As the trainer, enable an alert for a milestone. Trigger it from the trainee account and confirm that the alert opens the right record.
- After an update, confirm that both roles retain access and their notification settings without repeating setup.

### Desktop Browser

Open the website without installing it. As the trainer, change an upcoming activity and confirm the trainee sees the change on their phone. Submit evidence from the phone and verify that it appears on the desktop under the correct activity. Switch to the trainer’s phone and confirm the plan and review agree across devices.

## When Something Fails

The maintainer can report a symptom that the service failed to detect. The agent investigates, explains the impact, proposes a recovery, and verifies the result. Ask the maintainer for help when recovery needs access, a judgment call, or confirmation on a participant’s device.

## Design Preferences

- Prefer Python with FastAPI if the platform needs a separate API.
- Evaluate AWS first for managed hosting. Compare total cost and maintenance effort against the [developer stories](user_stories.md#developer) before choosing a provider.
- Revisit the PWA approach if device testing exposes a gap in a core workflow.

These preferences leave the technology choices open. The workflow describes the intended pilot. Deployment automation is still to be built.
