<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/tenavu/.github/main/brand/svg/banner-dark.svg">
  <img src="https://raw.githubusercontent.com/tenavu/.github/main/brand/svg/banner-light.svg" alt="tenavu: open-source building blocks for Mule 4" width="100%">
</picture>

Open-source building blocks for Mule 4: structured logs, errors and audit that follow one
contract (Apache-2.0), Claude Code plugins for building Mule 4 applications and APIs (MIT), and local developer tools (Apache-2.0).

Documentation, in English and Portuguese: **[tenavu.com](https://tenavu.com)**

## Products

| Product | What it does | Status |
|---|---|---|
| [contract](https://github.com/tenavu/tenavu-contract) | [The shared shapes](https://github.com/tenavu/tenavu-contract/blob/main/docs/contract.md) | 1.0 draft |
| [logger](https://tenavu.com/docs/logger/) | Structured, masked logs | snapshot |
| [errors](https://tenavu.com/docs/errors/) | Consistent error bodies | snapshot |
| [audit](https://tenavu.com/docs/audit/) | Who did what, to what | snapshot |
| [skills](https://github.com/tenavu/tenavu-skills#readme) | Claude Code plugins for Mule 4 and APIs | available |
| [tools](https://github.com/tenavu/tenavu-tools#readme) | Local tools for MuleSoft development, starting with Secure Properties | from source |

Each name is `tenavu-<product>`. Version 1.0.0 of the connectors is not out yet: what you can try today is the `1.0.0-SNAPSHOT`, and it can change. The contract is a draft, and the tools have no release: run them from a clone.

To see the three connectors in one application, start with [the example](https://tenavu.com/example/).

## One contract, many connectors

```mermaid
flowchart TD
  C["tenavu-contract<br/>log event, data policy,<br/>error body, audit event"]
  C --> L["tenavu-logger"]
  C --> E["tenavu-errors"]
  C --> A["tenavu-audit"]
```

Each connector is released on its own. What they share is the contract, not code.

## Take part

- [Change a connector](https://tenavu.com/docs/contribute/): where a change starts, and how to test it
- [Contributing](https://github.com/tenavu/.github/blob/main/CONTRIBUTING.md) and
  [support](https://github.com/tenavu/.github/blob/main/SUPPORT.md)
- [Report a vulnerability](https://github.com/tenavu/.github/blob/main/SECURITY.md), privately
- Anything else: <hello@tenavu.com>

---

<sub>tenavu is not affiliated with or endorsed by Salesforce or MuleSoft. Mule and MuleSoft are
trademarks of Salesforce, Inc. The tenavu name and logos: <a href="https://github.com/tenavu/.github/blob/main/TRADEMARKS.md">trademarks</a>.</sub>
