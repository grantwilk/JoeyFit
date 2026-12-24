# Authentication and Access

Sign-in establishes identity. The [coaching relationship](data_model.md) determines which records that identity may access.

## Join a Program

1. An administrator provisions trainer accounts through the sign-in provider. Public trainer registration is disabled.
2. The trainer invites the trainee by email before or after planning. The application records the intended address and a single-use, expiring invitation for that relationship.
3. The recipient signs in through the sign-in provider. The Training API checks that the verified email matches the invitation.
4. The API accepts the invitation and links the provider’s stable account identifier to the relationship in one operation. Joining alone creates no training obligations.

An expired, revoked, or already used invitation cannot grant access. A mismatched account can switch accounts without seeing training details. Reissuing an invitation invalidates the old one. Keep invitation secrets out of logs and store only a digest for validation.

## Access by Role

| Resource | Trainee | Trainer |
| --- | --- | --- |
| Shared starting information and limits | Update the [shared training context](data_model.md#records-and-ownership) and training limits. | Review and edit shared inputs for their trainee. |
| Program and schedule | Read the assigned plan and upcoming work. | Set commitments, override workouts, and control program and level changes. |
| Reports and evidence | Submit and view personal records. The [trainee stories](../discovery/user_stories.md#trainee) define when corrections and late submissions are allowed. | Inspect evidence for their trainee and remove invalid workout credit. |
| Criteria | Report progress and view decisions. | Evaluate claims, return them to unmet, and grant exceptions. |
| Completed program | Retain full access to personal history and evidence. | Retain read-only access to program history. |
| Device subscriptions | Manage personal devices only. | Manage personal devices only. |

Each participant can remove only themselves from the relationship. Leaving ends that person’s access. The other participant keeps the completed-program access listed above even after coaching ends. [Cleanup](data_model.md#changes-over-time) applies only when no participants remain.

The API checks the authenticated account, relationship, requested action, and resource on every request. An identifier supplied by a browser grants no access on its own. Deny anything outside the permitted scope. Neither developer status nor a supporter invitation grants access to private training records.

## Sign-In and Sessions

Managed sign-in uses the [authorization code flow and PKCE](https://docs.aws.amazon.com/cognito/latest/developerguide/using-pkce-in-authorization-code.html). The Training API verifies the sign-in response, including state, nonce, issuer, audience, signature, and expiry, using maintained libraries. Provider credentials and tokens stay out of browser storage.

The browser receives a secure, HTTP-only, same-site session cookie. The server rotates the session on sign-in, enforces expiry, and applies [CSRF protection](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) to state changes. A phone and desktop can have separate sessions for the same account.

## Private Data and Recovery

- The API checks access before accepting or serving private evidence. Shared caches and service workers exclude sensitive responses.
- Lock screen notifications omit evidence and training limits. Opening a notification triggers a fresh access check.
- Signing out ends the local session and detaches that device’s subscription. Account holders can revoke a lost device’s access from another session.
- Account recovery through the sign-in provider restores the same account with its remaining permissions. It cannot restore a membership the user left. A new account with a matching email does not inherit program history.
- Background jobs receive only the records needed for their task. Diagnostic logs must exclude credentials, invitation links, evidence, private notes, and model prompts.

## Access Checks

Access checks reject an invitation used by the wrong account, a second use of the same invitation, an unrelated account requesting evidence, and a trainee attempting a trainer-only action. Each rejection protects the other person’s information. A revoked session cannot retrieve history after recovery.
