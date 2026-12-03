# Contributing to tenavu

Thank you for helping. This guide applies to every repository of the
[tenavu](https://github.com/tenavu) family; a repository's own `README.md` and `AGENTS.md`
add its build and test commands.

By taking part you agree to the [Code of Conduct](https://github.com/tenavu/.github/blob/main/CODE_OF_CONDUCT.md).

## Before you write code

- **A bug:** open an issue with the steps that reproduce it.
- **A new feature or a change of behaviour:** open an issue first and wait for an answer, so
  you do not build something that will not be merged.
- **Behaviour shared by the connectors** (log fields, data policy, error body, audit event) is
  owned by [`tenavu-contract`](https://github.com/tenavu/tenavu-contract): change it there
  first.
- **A vulnerability:** never in an issue; see the [security policy](https://github.com/tenavu/.github/blob/main/SECURITY.md).

## Pull requests

1. Fork, and branch from `main`.
2. One change per pull request, with tests for the behaviour it changes.
3. Update the documentation in the same pull request.
4. Give the pull request a [Conventional Commits](https://www.conventionalcommits.org/) title,
   such as `fix: keep the correlation id on error events`. It becomes the commit and drives
   the version.
5. Sign off every commit (below).

Write code, documentation, commits and messages in English. Never put real secrets, real
personal data or an employer's code or data in a commit, a test or an issue.

## Sign-off (Developer Certificate of Origin)

There is no contributor licence agreement. Instead, each commit carries a `Signed-off-by`
line, which states that you agree to the
[Developer Certificate of Origin 1.1](https://developercertificate.org/): you wrote the
change, or otherwise have the right to submit it under the repository's licence.

```bash
git commit -s
```

Use a name you are known by and an email you can be reached at. If you contribute as part of
your job, check that your employer allows it.

## Licence

Contributions are licensed under the licence of the repository you contribute to
(Apache-2.0), as section 5 of that licence says. The licence does not cover the tenavu name
and logos: see [TRADEMARKS.md](https://github.com/tenavu/.github/blob/main/TRADEMARKS.md).

---

tenavu is not affiliated with or endorsed by Salesforce or MuleSoft. Mule and MuleSoft are
trademarks of Salesforce, Inc.
