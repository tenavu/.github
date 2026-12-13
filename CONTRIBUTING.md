# Contributing to tenavu

Thank you for helping. This guide applies to every repository of the
[tenavu](https://github.com/tenavu) family; a repository's own `README.md` (and `AGENTS.md`,
where there is one) adds its build and test commands. To change a connector, read
[Change a connector](https://tenavu.com/docs/contribute/) too: where the code is and how to test it.

By taking part you agree to the [Code of Conduct](https://github.com/tenavu/.github/blob/main/CODE_OF_CONDUCT.md).

## Before you write code

- **A bug:** open an issue with the steps that reproduce it.
- **A new feature or a change of behaviour:** open an issue first and wait for an answer, so
  you do not build something that will not be merged.
- **Behaviour shared by the connectors** (log fields, data policy, error body, audit event) is
  owned by [`tenavu-contract`](https://github.com/tenavu/tenavu-contract): change it there
  first. Each connector that follows that part then takes it in a pull request of its own, after
  the contract's is merged ([the order](https://tenavu.com/docs/contribute/#what-a-change-in-the-contract-reaches)).
- **A vulnerability:** never in an issue; see the [security policy](https://github.com/tenavu/.github/blob/main/SECURITY.md).

## Pull requests

1. Fork, and branch from `main`.
2. One change per pull request, with tests for the behaviour it changes. If a
   connector change affects how an application starts, or two connectors together, also run
   [tenavu-tests](https://tenavu.com/docs/contribute/tests/) and say in the pull request what you ran.
3. Update the documentation in the same pull request, and say which in the template's
   "S3 Docs" block: one line per document, or `n/a` with the reason.
4. Give the pull request and its commits [Conventional Commits](https://www.conventionalcommits.org/)
   titles, such as `fix: keep the correlation id on error events`. They will drive version
   numbers once releases are automated.
5. Sign off every commit (below).

Where a repository has CI, it runs on every pull request, with no secret. On your first contribution a maintainer has to
approve the run. A change under `.github/workflows/` can change what a check does, so a maintainer
reviews it line by line.

Write code, documentation, commits and messages in English. Never put real secrets, real
personal data or an employer's code or data in a commit, a test or an issue.

## Sign-off (Developer Certificate of Origin)

There is no contributor license agreement. Instead, each commit of a contribution from outside
the maintainers carries a `Signed-off-by` line, which states that you agree to the
[Developer Certificate of Origin 1.1](https://developercertificate.org/): you wrote the change,
or otherwise have the right to submit it under the repository's license. A reviewer checks it;
there is no automated check yet.

```bash
git commit -s
```

Use a name you are known by and an email you can be reached at. If you contribute as part of
your job, check that your employer allows it.

## License

Contributions are licensed under the license of the repository you contribute to: Apache-2.0
(its section 5 says so), or MIT for `tenavu-skills`. The license does not cover the tenavu name
and logos: see [TRADEMARKS.md](https://github.com/tenavu/.github/blob/main/TRADEMARKS.md).

---

tenavu is not affiliated with or endorsed by Salesforce or MuleSoft. Mule and MuleSoft are
trademarks of Salesforce, Inc.
