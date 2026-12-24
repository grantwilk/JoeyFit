const stories = [
  [
    "STORY-TRAINEE-1",
    "See my current level, agreed commitments, and program target",
    "progress",
  ],
  [
    "STORY-TRAINEE-2",
    "Understand what I need to be ready for the next step",
    "progress",
  ],
  [
    "STORY-TRAINEE-3",
    "See the week at a glance, with details for the next three days and time estimates for workouts and activities",
    "week",
  ],
  [
    "STORY-TRAINEE-4",
    "Share changes in my availability, energy, or circumstances",
    "profile",
  ],
  [
    "STORY-TRAINEE-5",
    "Compare my progress with my agreed commitments and see why my plan has changed",
    "progress",
  ],
  [
    "STORY-TRAINEE-6",
    "Know what to do next, how to do it, and why it matters",
    "today",
  ],
  [
    "STORY-TRAINEE-7",
    "Submit a workout or activity report with evidence and an optional note, then see confirmation",
    "today",
  ],
  [
    "STORY-TRAINEE-8",
    "Receive one notification with my workout plan each scheduled training day",
    "today",
  ],
  ["STORY-TRAINEE-9", "See what I missed and how to resume", "week"],
  [
    "STORY-TRAINEE-13",
    "Record or confirm my experience, equipment, limitations, availability, motivations, and optional personal goals",
    "join",
  ],
  [
    "STORY-TRAINEE-14",
    "Join only through my existing trainer\u2019s invitation",
    "join",
  ],
  [
    "STORY-TRAINEE-15",
    "Get personalized workouts that fit my time and combine current training with earlier maintenance",
    "today",
  ],
  [
    "STORY-TRAINEE-16",
    "Report pain or fatigue and specify which exercises to avoid and for how long",
    "profile",
  ],
  [
    "STORY-TRAINEE-17",
    "Get notified when my trainer pauses or resumes training",
    "progress",
  ],
  ["STORY-TRAINEE-21", "See when automation fails and how to retry", "today"],
  [
    "STORY-TRAINEE-22",
    "See consistent typography, spacing, and clear status cues from invitation through progress review",
    "today",
  ],
  [
    "STORY-TRAINEE-23",
    "Keep my training records between my trainer and me by default",
    "profile",
  ],
  [
    "STORY-TRAINEE-24",
    "Complete setup once on Android or iOS, including enabling reminders",
    "join",
  ],
  [
    "STORY-TRAINEE-25",
    "Look back at how consistent training has benefited me over time",
    "progress",
  ],
  [
    "STORY-TRAINEE-26",
    "Receive next-day notice of each missed workout and direct feedback about recurring misses or performance below target",
    "week",
  ],
  [
    "STORY-TRAINEE-28",
    "See which activities my trainer allows me to complete in place of a scheduled workout",
    "progress",
  ],
  [
    "STORY-TRAINEE-30",
    "Receive a unique reward when I finish a program",
    "progress",
  ],
  [
    "STORY-TRAINEE-31",
    "Keep full access to everything in my completed program",
    "progress",
  ],
  [
    "STORY-TRAINEE-32",
    "Get a weekly phone notification with my upcoming plan, outstanding activities, and a recap",
    "week",
  ],
  [
    "STORY-TRAINEE-33",
    "See what I achieved when I advance and learn what the new level involves",
    "progress",
  ],
  [
    "STORY-TRAINEE-34",
    "Receive a revised schedule for the rest of the week when I change levels or resume training",
    "week",
  ],
  [
    "STORY-TRAINEE-35",
    "Report meeting a criterion and see its review status, including my trainer\u2019s decision",
    "progress",
  ],
  [
    "STORY-TRAINER-1",
    "Tailor training to the trainee's commitments, experience, and circumstances",
    "program",
  ],
  [
    "STORY-TRAINER-2",
    "Define a measurable rule or an observable standard for each criterion",
    "program",
  ],
  [
    "STORY-TRAINER-3",
    "Compare planned workouts and assigned activities with reported results, gaps, and obstacles",
    "review",
  ],
  [
    "STORY-TRAINER-4",
    "Inspect workout evidence when something looks unusual",
    "review",
  ],
  [
    "STORY-TRAINER-5",
    "Use demonstrated progress and the trainee's feedback to decide when to advance, maintain, or revisit earlier work",
    "manage",
  ],
  [
    "STORY-TRAINER-6",
    "Discuss feedback outside the platform and update the agreed plan",
    "review",
  ],
  [
    "STORY-TRAINER-8",
    "Choose which events, such as missed workouts or milestones reached, trigger immediate notifications and which appear in a daily or weekly summary",
    "invite",
  ],
  [
    "STORY-TRAINER-9",
    "Invite my trainee at any stage of planning and enter or edit their starting information",
    "invite",
  ],
  [
    "STORY-TRAINER-10",
    "Decide whether a level needs workouts and give open-ended guidance for generating them",
    "program",
  ],
  [
    "STORY-TRAINER-11",
    "Inspect and override an automatically generated workout when needed",
    "review",
  ],
  [
    "STORY-TRAINER-12",
    "Update the same training limits as the trainee and see their changes",
    "manage",
  ],
  [
    "STORY-TRAINER-14",
    "Remove a workout reported in error or return a pending criterion to unmet",
    "review",
  ],
  [
    "STORY-TRAINER-15",
    "Pause and resume training as agreed with my trainee",
    "manage",
  ],
  [
    "STORY-TRAINER-16",
    "See changes, missing evidence, and pending decisions together",
    "review",
  ],
  [
    "STORY-TRAINER-17",
    "Use consistent, clearly labeled controls to review and update plans without reentering information",
    "program",
  ],
  [
    "STORY-TRAINER-18",
    "Set up access and notifications once on Android or iOS",
    "invite",
  ],
  [
    "STORY-TRAINER-19",
    "Configure training plans and review progress in a desktop browser without installing anything",
    "program",
  ],
  [
    "STORY-TRAINER-20",
    "Decide which assigned activities can replace a scheduled workout",
    "review",
  ],
  [
    "STORY-TRAINER-21",
    "Compare results against each maintenance criterion on a dashboard",
    "manage",
  ],
  [
    "STORY-TRAINER-24",
    "Review any reported criterion as soon as it arrives or during my weekly review",
    "review",
  ],
  [
    "STORY-TRAINER-25",
    "Close the program once I confirm the target criteria are met",
    "manage",
  ],
  [
    "STORY-TRAINER-26",
    "Review suggested levels and criteria based on the starting and target states",
    "program",
  ],
  [
    "STORY-TRAINER-27",
    "Approve the first level and add, edit, or remove levels as training progresses",
    "program",
  ],
  [
    "STORY-TRAINER-28",
    "Define assigned activities, completion criteria, and ongoing maintenance for each level",
    "program",
  ],
  [
    "STORY-TRAINER-29",
    "Revise criteria while preserving results and counting prior work that still qualifies",
    "program",
  ],
  [
    "STORY-TRAINER-30",
    "Get a scheduled weekly phone notification with results, pending decisions, and the upcoming plan",
    "review",
  ],
  [
    "STORY-TRAINER-31",
    "Override a criterion\u2019s evaluation without changing the rule or the reported results",
    "manage",
  ],
  [
    "STORY-TRAINER-32",
    "See when a trainee qualifies to advance and promote them once the next level is ready",
    "manage",
  ],
  [
    "STORY-TRAINER-33",
    "See when maintenance work cannot fit across the week within the trainee\u2019s available time",
    "manage",
  ],
  [
    "STORY-TRAINER-34",
    "Return a trainee directly to a previously reached level when earlier foundations still hold",
    "manage",
  ],
  [
    "STORY-DEVELOPER-1",
    "Detect failures and rerun affected automation",
    "incident",
  ],
  [
    "STORY-DEVELOPER-3",
    "See the total monthly cost of running the pilot",
    "ops",
  ],
  [
    "STORY-DEVELOPER-4",
    "Use tools and infrastructure that AI coding agents can inspect, change, and test",
    "release",
  ],
  [
    "STORY-DEVELOPER-5",
    "Delegate routine operations to automation and get alerts for exceptions that need my judgment",
    "ops",
  ],
  [
    "STORY-DEVELOPER-6",
    "Have agents exercise each affected role\u2019s workflow with fictional data",
    "release",
  ],
  [
    "STORY-DEVELOPER-7",
    "Restore interrupted services and recover training records",
    "incident",
  ],
  [
    "STORY-DEVELOPER-8",
    "Run the pilot on managed infrastructure under one account where practical",
    "ops",
  ],
  [
    "STORY-DEVELOPER-9",
    "Deliver approved updates without publishing to an app store",
    "release",
  ],
  [
    "STORY-DEVELOPER-10",
    "Work directly with an agent to define user needs and compare design options",
    "release",
  ],
  [
    "STORY-DEVELOPER-11",
    "Delegate implementation to coding agents and review working changes and validation results",
    "release",
  ],
  [
    "STORY-DEVELOPER-12",
    "Give an agent a failure report and see its diagnosis and recovery options",
    "incident",
  ],
  [
    "STORY-DEVELOPER-13",
    "Verify each affected role\u2019s experience on Android first, then iOS and desktop browsers",
    "release",
  ],
];
