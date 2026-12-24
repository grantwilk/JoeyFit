# Infrastructure

The [technology stack](technology_stack.md) defines the services. Deployment uses one managed account and a single application region. The goal is to operate without a maintained host or a fleet of independently deployed services.

## Deployment Boundaries

| Boundary | Resources | Responsibility |
| --- | --- | --- |
| Public web origin | CloudFront, TLS, private static assets | Serve versioned client files. Route API requests separately and bypass caching for private responses. |
| Interactive application | API Gateway and the API Lambda | Enforce [account and relationship checks](authentication.md), accept commands, and return committed results. |
| Scheduled processing | EventBridge Scheduler and the Workout and Notification Coordinator Lambda | Claim due tasks, validate generation results, and dispatch notifications. Track task outcomes independently of scheduler success. |
| Durable records | DynamoDB, private evidence bucket, managed identity | Preserve program revisions and decisions separately from uploaded objects. Separate deployment privileges from access to records. |
| External delivery | Model adapter and device push services | Exchange only the data required for the task. Neither provider receives direct database access. |

## Environments and Release

Run local development and browser studies with fictional data. Use a separate, disposable validation stack for integration tests. Isolate identities, credentials, object storage, and schedules by environment. Restrict test delivery to designated devices. No live trainee records enter test environments.

The infrastructure template declares resources, access policies, backup settings, and cost alerts. Deployment credentials belong to the release process. The Training API and coordinator each receive only their required permissions. Runtime secrets stay outside source control and browser bundles.

1. Preview the template changes. Stop for human review if they replace durable resources, widen access, or introduce recurring charges.
2. Deploy compatible backend changes before publishing a client that relies on them. Verify existing sessions and pending jobs on both versions.
3. Publish versioned assets and update the entry page last. Retain the prior release for rollback. A cached client must refresh before submitting an incompatible command.
4. Check one isolated report from upload to receipt and one scheduled delivery. Follow [operations](operations.md) on failure.

## Durability and Cost

Keep restoration points for records and recoverable versions of evidence. Record the object version with each accepted report. Restore into an isolated location. Reconcile references and subsequent access changes before switching reads. Invalidate restored sessions and invitations if their status cannot be verified. Recheck pending jobs against newer decisions before restarting delivery. Exclude durable data from routine stack teardown.

Use the [monthly cost target](technology_stack.md#monthly-cost-target) to evaluate both steady usage and retries. Include temporary stacks, backup versions, model calls, and logs. Bound concurrency and generation retries. Alert on projected overspend and clean up disposable resources without deleting accepted evidence.
