# Authentication and Access

Sign-in establishes identity. The [coaching relationship](data_model.md) determines which records that identity may access.

## Join a Program

1. An administrator provisions trainer accounts through the identity provider. Public trainer registration is disabled.
2. The trainer invites the trainee by email before or after planning. The application records the intended address and a single-use, expiring invitation for that relationship.
3. The recipient signs in through the identity provider. The backend checks the verified email against the invitation and binds the provider’s stable account identifier to the relationship.
4. Accept the invitation and bind the account in one operation. Joining alone creates no training obligations.

An expired, revoked, or already used invitation cannot grant access. A mismatched account can switch accounts without seeing training details. Reissuing an invitation invalidates the old one. Keep invitation secrets out of logs and store only a digest for validation.

## Access by Role

| Resource | Trainee | Trainer |
| --- | --- | --- |
| Shared starting information and limits | View and update permitted personal fields. | Review and edit shared inputs for their trainee. |
| Program and schedule | Read the assigned plan and upcoming work. | Set commitments, override workouts, and control program and level changes. |
| Reports and evidence | Submit and view personal records. The [trainee stories](../discovery/user_stories.md#trainee) define when corrections and late submissions are allowed. | Inspect evidence for their trainee and remove invalid workout credit. |
| Criteria | Report progress and view decisions. | Evaluate claims, return them to unmet, and grant exceptions. |
| Completed program | Retain full access to personal history and evidence. | View the program while the coaching relationship remains active. Access is read-only. |
| Device subscriptions | Manage personal devices only. | Manage personal devices only. |

The backend checks the authenticated account, relationship, requested action, and resource on every request. An identifier supplied by a browser grants no access on its own. Deny anything outside the permitted scope. Neither developer status nor a supporter invitation grants access to private training records.

## Sign-In and Sessions

Use managed sign-in with the [authorization code flow and PKCE](https://docs.aws.amazon.com/cognito/latest/developerguide/using-pkce-in-authorization-code.html). The backend verifies the sign-in response, including state, nonce, issuer, audience, signature, and expiry, using maintained libraries. Keep provider credentials and tokens out of browser storage.

The browser receives a secure, HTTP-only, same-site session cookie. Rotate the session on sign-in and enforce expiry on the server. Apply [CSRF protection](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) to state changes. A phone and desktop can have separate sessions for the same account.

## Private Data and Recovery

- Check access before accepting or serving evidence. Keep objects private and exclude sensitive responses from shared caches and service worker storage.
- Associate each push subscription with its account and device. Keep private evidence and training limitations off the lock screen. Recheck access when a notification opens.
- On sign-out, end the local session and detach that device’s subscription. On a lost device, allow the account holder to revoke its access from another session.
- Use the identity provider’s recovery process. Recovery restores the same account and relationship. A new account with a matching email does not inherit program history.
- Give background jobs only the records needed for their task. Keep credentials, invitation links, evidence, and private notes out of diagnostic logs.

## Access Checks

Test a forwarded invitation, a reused invitation, an unrelated account requesting an evidence file, and a trainee attempting a trainer-only action. Each must fail without exposing another person’s information. Verify that recovery restores prior history and that a revoked session cannot retrieve it.
