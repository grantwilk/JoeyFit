# Technology Stack

The system uses one web application, one Python codebase, and managed services in one AWS account. The selection favors a small operating burden and a familiar API language. The [developer stories](../discovery/user_stories.md#developer) establish the cost and maintenance goals.

## Components and Services

| Responsibility | Choice | Reason and Trade-Off |
| --- | --- | --- |
| Training Web App | TypeScript, React, and Vite as a progressive web app | Share one interface across Android, iOS, and desktop. Browser installation and notification behavior need device testing. |
| Web delivery | CloudFront with a private S3 origin for static assets | Serve the application and route API requests under one origin. Disable caching for authenticated responses. |
| Training API | Python, FastAPI, Mangum, API Gateway HTTP API, and Lambda | The API and coordinator share the Training Rules Library. Startup latency and upload limits affect report submission. |
| Job Timer | EventBridge Scheduler | Starts the coordinator periodically. A successful invocation does not guarantee that a job completed. |
| Workout and Notification Coordinator | Separate Python Lambda entry point | Runs due jobs without a continuously running server. |
| Training Database | DynamoDB on demand | Conditional writes and [transactions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transactions.html) support version checks and atomic updates. Cross-program analysis takes more planning than relational queries. |
| Evidence File Store | Separate private S3 storage | Keep binary files outside program records. File retention and recovery drive long-term cost. |
| Sign-In Provider | Cognito user pool with managed sign-in | Delegate credentials and recovery while the application owns [coaching permissions](authentication.md). |
| Push Notification Service | Web Push and a browser service worker | Reach installed phones without store distribution. Delivery depends on permissions and the device. |
| Program and Workout Generator | A Python adapter to a managed model | Keep provider-specific code out of training rules. Select a model only after comparing output quality, input handling, latency, and cost. |
| Deployment and diagnostics | AWS SAM, CloudFormation, and CloudWatch | Infrastructure templates make deployments repeatable. Log retention limits control costs and [privacy rules](authentication.md#private-data-and-recovery) govern log content. |

## Validation Criteria

| Question | Verification Method |
| --- | --- |
| Can Android and iOS devices receive the daily plan? | Test permission, delivery with the app closed, opening the right workout, and restoring notifications after permission loss. Start with Android. On iOS, test [Home Screen installation and a user-initiated permission request](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/). |
| Can the trainer switch devices? | Edit a plan on desktop and verify that a previously opened phone session sees the new revision before acting. |
| Can the records support weekly review? | Demonstrate a week of planned and reported work, pending claims, and earlier maintenance from one program without scanning unrelated records. |
| Can a model run within the coordinator’s runtime limit? | Measure generation and retry time on representative fictional programs. Reject outputs that violate restrictions or arrive after the plan changes. |
| Can evidence be submitted reliably? | Try representative phone photos on a slow connection and retry after interruption. Verify a single report and no duplicate credit. |

## Monthly Cost Target

Use **about $10 per month** as the cost target for a reference workload of one trainer and one trainee. Validate it using [AWS pricing estimates](https://calculator.aws/) for the intended region without assuming promotional credits.

Model 30 days of usage, then repeat with increased retries and accumulated photos. Count requests and execution time, stored data and backups, downloads, identity and email, scheduled work, logs, DNS, and model input and output. Include any recurring charges outside AWS.

Use deterministic rules for measurements and scheduling. Generate only changed plans, bound retries, and measure model usage separately. If the estimate exceeds the target, revisit generation frequency and fixed charges. Keep required notifications and access to training history intact.
