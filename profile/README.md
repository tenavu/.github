<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/tenavu/.github/main/brand/svg/banner-dark.svg">
  <img src="https://raw.githubusercontent.com/tenavu/.github/main/brand/svg/banner-light.svg" alt="tenavu: open-source building blocks for Mule 4" width="100%">
</picture>

Structured logs, errors and audit that follow one contract (Apache-2.0), Claude Code plugins for building Mule 4 applications and APIs (MIT), and local developer tools (Apache-2.0).

Documentation, in English and Portuguese: **[tenavu.com](https://tenavu.com)**

## The connectors

<picture>
  <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/tenavu/.github/main/brand/svg/family-standing.svg">
  <img src="https://raw.githubusercontent.com/tenavu/.github/main/brand/svg/family-wide.svg" alt="Three connectors inside your Mule application. tenavu-logger writes what happened: one line of JSON for each event. tenavu-errors gives what the caller sees: one error body, always the same shape. tenavu-audit records who did what: one audit event for each action. All three follow tenavu-contract: the shapes the three follow, and one id that links them.">
</picture>

Each connector is released on its own. None needs another. To see the three in one application, start with [the example](https://tenavu.com/example/).

| Connector | What it does |
|---|---|
| [logger](https://tenavu.com/docs/logger/) | Structured, masked logs<br>[![Version of tenavu-logger](https://img.shields.io/maven-metadata/v?metadataUrl=https%3A%2F%2Fcentral.sonatype.com%2Frepository%2Fmaven-snapshots%2Fcom%2Ftenavu%2Ftenavu-logger-connector%2Fmaven-metadata.xml&label=version&color=0B6E75)](https://github.com/tenavu/tenavu-logger) [![CI of tenavu-logger](https://github.com/tenavu/tenavu-logger/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/tenavu/tenavu-logger/actions/workflows/ci.yml?query=branch%3Amain) |
| [errors](https://tenavu.com/docs/errors/) | Consistent error bodies<br>[![Version of tenavu-errors](https://img.shields.io/maven-metadata/v?metadataUrl=https%3A%2F%2Fcentral.sonatype.com%2Frepository%2Fmaven-snapshots%2Fcom%2Ftenavu%2Ftenavu-errors-connector%2Fmaven-metadata.xml&label=version&color=0B6E75)](https://github.com/tenavu/tenavu-errors) [![CI of tenavu-errors](https://github.com/tenavu/tenavu-errors/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/tenavu/tenavu-errors/actions/workflows/ci.yml?query=branch%3Amain) |
| [audit](https://tenavu.com/docs/audit/) | Who did what, to what<br>[![Version of tenavu-audit](https://img.shields.io/maven-metadata/v?metadataUrl=https%3A%2F%2Fcentral.sonatype.com%2Frepository%2Fmaven-snapshots%2Fcom%2Ftenavu%2Ftenavu-audit-connector%2Fmaven-metadata.xml&label=version&color=0B6E75)](https://github.com/tenavu/tenavu-audit) [![CI of tenavu-audit](https://github.com/tenavu/tenavu-audit/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/tenavu/tenavu-audit/actions/workflows/ci.yml?query=branch%3Amain) |

Version 1.0.0 is not out yet: a `SNAPSHOT` is to try, and it can change.

## Around them

| Project | What it is |
|---|---|
| [contract](https://github.com/tenavu/tenavu-contract) | [The shared shapes](https://github.com/tenavu/tenavu-contract/blob/main/docs/contract.md), in draft 1.0<br>[![CI of tenavu-contract](https://github.com/tenavu/tenavu-contract/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/tenavu/tenavu-contract/actions/workflows/ci.yml?query=branch%3Amain) |
| [examples](https://github.com/tenavu/tenavu-examples#readme) | A payments API with the three connectors<br>[![CI of tenavu-examples](https://github.com/tenavu/tenavu-examples/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/tenavu/tenavu-examples/actions/workflows/ci.yml?query=branch%3Amain) |
| [tests](https://github.com/tenavu/tenavu-tests#readme) | Mule applications that test the connectors, alone and together. They run on demand |
| [skills](https://github.com/tenavu/tenavu-skills#readme) | Claude Code plugins for Mule 4 and APIs<br>[![Version of tenavu-skills](https://img.shields.io/github/v/tag/tenavu/tenavu-skills?label=version&color=0B6E75)](https://github.com/tenavu/tenavu-skills/tags) [![CI of tenavu-skills](https://github.com/tenavu/tenavu-skills/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/tenavu/tenavu-skills/actions/workflows/ci.yml?query=branch%3Amain) |
| [tools](https://github.com/tenavu/tenavu-tools#readme) | Local tools for MuleSoft development, starting with Secure Properties. No release: run them from a clone |

## Take part

- [Change a connector](https://tenavu.com/docs/contribute/): where a change starts, and how to test it
- [Contributing](https://github.com/tenavu/.github/blob/main/CONTRIBUTING.md) and
  [support](https://github.com/tenavu/.github/blob/main/SUPPORT.md)
- [Report a vulnerability](https://github.com/tenavu/.github/blob/main/SECURITY.md), privately
- Anything else: <hello@tenavu.com>

---

<sub>tenavu is not affiliated with or endorsed by Salesforce or MuleSoft. Mule and MuleSoft are
trademarks of Salesforce, Inc. The tenavu name and logos: <a href="https://github.com/tenavu/.github/blob/main/TRADEMARKS.md">trademarks</a>.</sub>
