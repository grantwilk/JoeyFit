# User Experience

[Open the study directory](mockups/index.html) locally in Chrome. Download the branch or use a checkout and open the file directly. GitHub’s file viewer displays source. Use Chrome DevTools’ device toolbar to resize the same session. No server, accounts, or network connection are needed.

## Compare the Flows

| Layout | Primary Interaction | What to Compare |
| --- | --- | --- |
| Focus | Move forward and back through one section at a time or jump from the section menu. | How easily can a first-time trainee find the next step? |
| Week | Select a day to preview its plan. Jump between the plan and progress. | Can someone fit training around a changing schedule? |
| Desk | Switch between work areas using a persistent rail or a compact phone menu. | Can a trainer move between evidence and plan edits without losing context? |
| Inbox | Start from a queue of actions and open the corresponding detail. | Can infrequent users spot the most important pending decision? |

The studio controls switch role and layout without starting another session. These controls belong to the study. Real access follows [role permissions](authentication.md#access-by-role). Reset clears all fictional data. The Scenarios directory links each foundational [story](../discovery/user_stories.md) to its relevant workspace. Multiple stories can share one interaction.

## Walkthroughs

| Use Case | Try This |
| --- | --- |
| 1 · Establish | Trainer → Plan builder. Try a vague target, request a suggestion, edit a level, then choose activities only. |
| 2 · Onboard | Trainer → Invite & setup. Create an invitation, open it as the trainee, confirm starting information, and preview the phone alert. |
| 3 · Train | Reset. Open Wednesday, inspect an exercise, start the workout, and simulate an interrupted submission. Retry to see one receipt. |
| 4 · Review | Report a practice session from Progress. Inspect the trainer preview and approve or return the claim. |
| 5 · Advance | Trainer → Level decisions. Check eligibility, grant an exception if needed, and promote. Inspect the revised schedule. |
| 6 · Maintain | Compare the practice substitute with attendance totals. Reduce available time to five minutes and check for a maintenance conflict. |
| 7 · Recover | Check Monday’s miss in the week and open Wednesday’s plan. Compare missing evidence with a protected retry. |
| 8 · Pause | Pause by agreement. Switch to the trainee, then return to the trainer and resume. |
| 9 · Rebuild | Revisit the foundation and restore the prior level from Level decisions. |
| 10 · Finish | Confirm the target, inspect the completion award and history, then start a fresh program from the trainer’s plan. |

Developer views simulate service costs, incident recovery, and agent-assisted delivery. Try both recovery paths and the review, revise, verify, and publish sequence. They illustrate responsibilities without requiring a dedicated operations console in the product.

## Interaction Boundaries

The prototype compresses time into a sample week. Sample proof, invitations, device permissions, suggestions, notifications, deployment, and service checks simulate outcomes. No personal records leave the browser. The examples illustrate the [training rules](training_logic.md) without implementing a scheduler, model, or identity service.

Keep the primary action visible early, explain recovery next to failures, and retain a text label for every status. Test touch and keyboard access separately. Compare the same task on narrow phones and wide screens before selecting a layout.
