# Security policy

This policy covers every repository of the [tenavu](https://github.com/tenavu) family.

## Reporting a vulnerability

**Do not open a public issue, pull request or discussion for a vulnerability.**

Report it privately, in one of these ways:

- If the **Security** tab of the affected repository shows a **Report a vulnerability** button
  (GitHub private vulnerability reporting), use it.
- Otherwise, or if you cannot use it, email <hello@tenavu.com> with `SECURITY` in the subject.

Say which repository and version or commit is affected, what an attacker can do, and the
smallest steps that reproduce it. Use made-up data: never send real secrets, card numbers
or personal data, not even to show that masking missed them.

## What happens next

tenavu is maintained by one person in their own time. The aim is to acknowledge a report
within 7 days and to say what happens next within 14 days. There is no bug bounty.

Fixes are released as a new version, with an advisory once the fix is available. Reporters
are credited unless they ask not to be. Please allow 90 days before publishing details, or
agree another date.

## Supported versions

Only a `1.0.0-SNAPSHOT` of each connector is published, to try. After the first release,
security fixes go into the latest released version of each connector only.

## Masking is not a guarantee

The data policy of the [tenavu contract](https://github.com/tenavu/tenavu-contract/blob/main/docs/contract.md)
is a best-effort control over known formats and field names, and the contract lists what it
does not cover. A value that gets through one of those documented gaps is a feature request,
not a vulnerability. A value that gets through where the contract says it is masked is one.

---

tenavu is not affiliated with or endorsed by Salesforce or MuleSoft. Mule and MuleSoft are
trademarks of Salesforce, Inc.
