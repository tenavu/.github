# tenavu/.github

Community files, brand, organization profile and shared CI of the
[tenavu](https://github.com/tenavu) family of open-source Mule 4 connectors.

## What is here

| Path | What | How GitHub uses it |
|---|---|---|
| [`SECURITY.md`](SECURITY.md), [`CONTRIBUTING.md`](CONTRIBUTING.md), [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md), [`SUPPORT.md`](SUPPORT.md) | Community health files | Default for every repository of the organization that has none of its own |
| [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE), [`.github/pull_request_template.md`](.github/pull_request_template.md) | Issue forms and pull request template | Same default |
| [`brand/`](brand) | Logo, icons, banners and social images, built from specs | Uploaded by hand or linked; see its [README](brand/README.md) |
| [`profile/README.md`](profile/README.md) | Organization profile, written by hand | Shown on [github.com/tenavu](https://github.com/tenavu) |
| [`.github/workflows/`](.github/workflows) | Reusable CI workflows, and this repository's own `ci.yml` | Called by each repository; see [Reusable workflows](#reusable-workflows) |
| [`TRADEMARKS.md`](TRADEMARKS.md) | Use of the name and logos | Linked from `CONTRIBUTING.md`, `NOTICE` and the profile; not a GitHub default |

A repository overrides a default by adding its own file. Issue forms are all or nothing: any
file in a repository's own `.github/ISSUE_TEMPLATE/` replaces every default one. `LICENSE` is
never inherited: each repository carries its own.

## Reusable workflows

None takes a secret, by decision: a public repository holds no MuleSoft EE credential, tests run
on the CE runtime, and a pull request from a fork runs the same checks (after a maintainer approves
a first-time contributor's run). Call them from a job
under `on: pull_request` and `push` to `main`, pinned by the full commit SHA of a version tag of
this repository, with the tag in a comment on the same line, and
`permissions: { contents: read }` on the job. Dependabot proposes the next tag to a pin on a
tagged commit, and rewrites the tag in the comment.

| Workflow | What it runs | Check name |
|---|---|---|
| [`mule-extension.yml`](.github/workflows/mule-extension.yml) | `mvn clean verify` on Java 17 (with `maven-profiles: integration`, `-Pintegration`); with `check-contract-files: true`, first compares the `tenavu-contract` copies with the commit in `src/test/resources/contract/commit`, using the caller's `scripts/contract-files.sh`; that commit must be on the contract's `main`. The Maven repository is restored from the cache of an older pom when the pom changed, and `main` saves it; resolving the build has up to three attempts before the build runs | `<job> / verify` |
| [`openspec.yml`](.github/workflows/openspec.yml) | `openspec validate --all --strict` | `<job> / validate` |
| [`actionlint.yml`](.github/workflows/actionlint.yml) | `actionlint` on the caller's workflows | `<job> / lint` |

```yaml
jobs:
  build:
    uses: tenavu/.github/.github/workflows/mule-extension.yml@<commit SHA of the tag> # vX.Y.Z
    permissions:
      contents: read
```

A required check is named after the caller's job and the job above (`build / verify`); renaming
either changes the repository's ruleset too.

## License

[Apache-2.0](LICENSE), except the tenavu name, logos and the images and specs in `brand/` (see
[TRADEMARKS.md](TRADEMARKS.md)) and `CODE_OF_CONDUCT.md`, which is CC BY 4.0 (see [NOTICE](NOTICE)).

---

tenavu is not affiliated with or endorsed by Salesforce or MuleSoft. Mule and MuleSoft are
trademarks of Salesforce, Inc.
