# tenavu/.github: project context

The organization repository of tenavu: default community health files for every repository of
the organization, the brand assets and the organization profile.

## Technology

Stack: Markdown, GitHub community health files, GitHub Actions, JavaScript (Node 22, `brand/`), SVG
Standards: none
Delivery: A live
Integration branch: `main`
Data: none
Spec: none: every change takes the small path
Tracker: Linear brunosouzas, team SW, label mulesoft
Approver: brunosouzas
Docs: README.md, brand/README.md, AGENTS.md; external: brain vault 10-personal/projects/mulesoft/tenavu/
Article: none

- Build: `npm ci --prefix brand --ignore-scripts && npm run build --prefix brand` (needs Chrome)
- Test: `ruby -ryaml -e 'Dir[".github/ISSUE_TEMPLATE/*.yml"].each { |f| YAML.load_file(f) }'`;
  every relative link in a Markdown file points at a file that exists; `npm run check --prefix brand`; `actionlint` on `.github/workflows/`. CI (`.github/workflows/ci.yml`)
  runs `actionlint`, the brand check and the issue form check on every pull request
- Run locally: not applicable
- Required checks on `main`: `brand`, `workflows / lint`. Renaming a job changes the ruleset
- Deliver and verify: a merge into `main` is live, except a `workflow_call` file, which reaches a
  repository only when it re-pins. Before merging a change to one, get a green run of a caller branch
  pinned to the new commit; after merging, the owner tags that commit with the next `vX.Y.Z` (major
  when an input or a job name changes; a `v*` tag cannot be moved or deleted), each caller
  (`tenavu-logger` calls all three, `tenavu-contract` calls `actionlint.yml`) takes it from its
  Dependabot pull request, or is re-pinned by hand when it cannot wait, and its run on `main` is
  checked. For the rest, check,
  for `tenavu-logger` and `tenavu-contract`,
  `gh api repos/tenavu/<repo>/community/profile` (contributing, code of conduct, templates) and
  `gh api graphql -f query='{repository(owner:"tenavu",name:"<repo>"){isSecurityPolicyEnabled securityPolicyUrl}}'`,
  then open each one's "New issue" page (support and security links) and the changed file on GitHub.
  For the profile or the banners, open github.com/tenavu in light, dark and at phone width: the
  banner loads, the diagram renders and every link resolves

## Rules for this repository

- Repository text is in English.
- The workflows with `on: workflow_call` are called by the other tenavu repositories, pinned by
  commit SHA: a change to an input or a job name changes every caller (and its required checks).
- Dependabot (`.github/dependabot.yml`) also bumps actions inside the `workflow_call` files, and CI
  here runs only `actionlint.yml` of them. A pull request of its that changes `mule-extension.yml` or
  `openspec.yml` is verified as any change to them (Deliver and verify): a green CI is not enough.
- The profile lists no install snippet before the first publication. Its badges update themselves: the
  CI ones come from GitHub, and the version ones from shields.io, which reads the snapshots repository of
  Maven Central (the tag, for `tenavu-skills`). They sit under the description, because a third column
  scrolls sideways on a phone. When 1.0.0 is published, change by hand: the address in the three version
  badges to the releases repository, and the sentence under the table.
- A change to a file that GitHub does not read from here (social previews, avatar, App logo) ends with
  the owner's upload: brand/README.md says where. `og-1200x630.png` and `apple-touch-icon-180.png` are
  copied into `tenavu/site`: a change to one needs a pull request there.
- Nothing under `brand/svg` or `brand/png` is edited by hand: change the spec and rebuild.
- Files here are inherited by every repository of the organization: write them for the whole
  family, with absolute links where a relative one would break in another repository.
- Every public page keeps the notice that tenavu is not affiliated with or endorsed by
  Salesforce or MuleSoft.
