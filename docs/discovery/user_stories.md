# User Stories

The first milestone supports **one trainer and one trainee who already work together**. The [trainer](actors.md) invites the trainee. They can discuss goals, limitations, and progress outside the platform and record only what the plan needs. There is no independent trainee signup or trainer search.

## Priorities

| Priority | Scope |
| --- | --- |
| [P0](#p0-private-pilot) | Deliver a complete, dependable training and review cycle for one pair. |
| [P1](#p1-extensions) | Add flexibility and invite supporters. Consider additional trainer–trainee pairs if the pilot warrants it. |
| [P2](#p2-governance-and-data-controls) | Expand governance and self-service controls for personal information. |

Production scaling is a separate decision if the platform grows beyond private use.

## P0 Private Pilot

### Experience for Both Roles

The pilot should feel polished from the first invitation through the first progress review. Use consistent typography, spacing, and visual cues so the next action and its outcome are easy to recognize.

- **Trainee** — Make it easy to see what to do, report it once, and know whether it was received.
- **Trainer** — Make changes, missing evidence, and decisions easy to spot without reading every activity in detail.
- **Both** — Favor fewer steps, shorter explanations, and less repeated work when weighing an extra feature. Keep the pilot’s training information within the pair.

### Trainee

| ID | As a trainee, I want to… | So I can… |
| --- | --- | --- |
| T14 | Join through an invitation from my existing trainer | Start with the right trainer and program. |
| T13 | Record or confirm the goals, experience, limitations, and availability I discussed with my trainer | Get a plan that reflects my circumstances without repeating the conversation. |
| T1 | See the goal and milestones my trainer and I agreed on | Recognize progress along the way. |
| T2 | Understand what I need to be ready for the next step | Prepare at a pace that suits my abilities. |
| T3 | See upcoming activities and how much time they take | Fit training around my other commitments. |
| T4 | Share changes in my availability, energy, or circumstances | Work with my trainer to keep the plan realistic. |
| T15 | Receive activities tailored to my goals, progress, and trainer’s guidance | Follow a personalized plan without designing it myself. |
| T6 | Know what to do next, how to do it, and why it matters | Train independently between conversations with my trainer. |
| T7 | Report what I did and share supporting evidence when appropriate | Give my trainer a clear picture of my effort with minimal recordkeeping. |
| T8 | Get a timely reminder when something is outstanding | Follow through on a commitment I might otherwise forget. |
| T9 | See what I missed and how to resume | Get back on track after an interruption. |
| T5 | See how my progress compares with my goal and why my plan has changed | Understand what to keep doing and where to focus next. |
| T16 | Report pain, fatigue, or an injury and update the same training limits as my trainer | Keep upcoming activities consistent with my current limitations. |
| T17 | Pause or resume training and see when my trainer does the same | Keep my history without accumulating missed activities during an agreed break. |
| T18 | See my trainer’s decision and explanation, correct a report, or add evidence | Resolve questions without logging the activity twice. |
| T21 | Know when a plan or report failed to process and how to recover | Avoid losing work or mistaking a failed submission for a missed activity. |

### Trainer

| ID | As a trainer, I want to… | So I can… |
| --- | --- | --- |
| R9 | Invite a trainee I already coach and record the starting point we agreed on | Begin with the context from our conversation. |
| R1 | Tailor training to the trainee's goals, experience, and circumstances | Give them personalized guidance without planning every activity myself. |
| R2 | Agree with the trainee on how to measure progress and what evidence fits each milestone | Make expectations clear before training begins. |
| R10 | Set instructions and boundaries for automatically planned activities | Delegate routine planning while retaining control of the program. |
| R11 | Inspect and override an automatically planned activity when needed | Correct an unsuitable recommendation without approving every activity by hand. |
| R12 | Update the same training limits as the trainee and see their changes | Keep generated activities, scheduled work, and manual changes within current limits. |
| R15 | Pause or resume the trainee’s program and see when they do the same | Keep scheduled activities and reminders aligned with the break. |
| R3 | Compare planned activities with reported results, gaps, and obstacles | Spot patterns and decide where support would help most. |
| R4 | Review the evidence behind each reported activity | Recognize achievements and discuss anything that needs clarification. |
| R14 | Accept, question, or reject evidence and explain why | Resolve discrepancies and make the next step clear. |
| R5 | Use demonstrated progress and the trainee's feedback to decide when to advance, maintain, or revisit earlier work | Keep the challenge appropriate as their abilities change. |
| R6 | Offer encouragement, give feedback, and revise the plan with the trainee | Help them stay motivated and work through setbacks. |

### Developer

| ID | As a developer, I want to… | So I can… |
| --- | --- | --- |
| D1 | Detect and resolve service failures | Keep training and coaching dependable. |
| D3 | Track and minimize the cost of running the platform | Keep it affordable as more people use it. |
| D4 | Use tools and infrastructure that AI coding agents can inspect, change, and test | Delegate most development and routine maintenance while retaining oversight. |
| D5 | Automate routine operations and flag exceptions that need my judgment | Keep the platform running with minimal hands-on work. |
| D6 | Verify that changes still let each role carry out its tasks | Improve one part of the platform without disrupting another. |
| D7 | Restore interrupted services and recover training records | Preserve progress without asking people to reconstruct their history. |

## P1 Extensions

### Trainee

| ID | As a trainee, I want to… | So I can… |
| --- | --- | --- |
| T10 | Reschedule an activity when my plans change and see how it affects upcoming training | Adjust to a disruption before I miss a commitment. |
| T11 | Invite supporters, choose what they can see, and stop sharing at any time | Get encouragement while keeping personal details and coaching conversations private. |
| T12 | See who cheered me on and which effort they recognized | Feel supported even when my next milestone is a long way off. |

### Trainer

| ID | As a trainer, I want to… | So I can… |
| --- | --- | --- |
| R7 | See which activities the trainee rescheduled and what changed in the plan | Distinguish a change of plans from a missed activity and adjust upcoming work if needed. |
| R8 | Choose which training events trigger notifications and which to include in a daily or weekly summary | Decide when to offer feedback or celebrate a milestone without checking for updates. |
| R13 | Recognize a prolonged absence and reassess the starting point with the trainee | Help them return with a realistic plan. |

### Supporter

| ID | As a supporter, I want to… | So I can… |
| --- | --- | --- |
| S1 | See the activities and milestones the trainee chooses to share with me | Follow their progress without asking them for updates. |
| S2 | Give kudos to a shared activity or milestone in one step | Celebrate everyday effort as well as major achievements. |
| S3 | Get notifications about progress the trainee shares with me, such as a completed activity or a new level, right away or in a daily or weekly summary | Choose when to cheer them on without checking for updates. |

### Developer

| ID | As a developer, I want to… | So I can… |
| --- | --- | --- |
| D2 | Support different goals, schedules, and measures of progress | Let trainers adapt their programs without needing a software change. |

## P2 Governance and Data Controls

### Trainee

| ID | As a trainee, I want to… | So I can… |
| --- | --- | --- |
| T19 | Review and manage access to my personal information | Understand who can use it and change those permissions. |
| T20 | Export or delete my personal information | Keep a copy of my history or remove it when I leave. |
