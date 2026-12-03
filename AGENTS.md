# tenavu/.github: project context

The organization repository of tenavu: default community health files for every repository of
the organization, and the brand assets.

## Technology

Stack: Markdown, GitHub community health files, JavaScript (Node 22, `brand/`), SVG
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
  every relative link in a Markdown file points at a file that exists; `npm run check --prefix brand`
- Run locally: not applicable
- Deliver and verify: a merge into `main` is live. Check with
  for `tenavu-log` and `tenavu-contract`,
  `gh api repos/tenavu/<repo>/community/profile` (contributing, code of conduct, templates) and
  `gh api graphql -f query='{repository(owner:"tenavu",name:"<repo>"){isSecurityPolicyEnabled securityPolicyUrl}}'`,
  then open each one's "New issue" page (support and security links) and the changed file on GitHub

## Rules for this repository

- Repository text is in English.
- Nothing under `brand/svg` or `brand/png` is edited by hand: change the spec and rebuild.
- Files here are inherited by every repository of the organization: write them for the whole
  family, with absolute links where a relative one would break in another repository.
- Every public page keeps the notice that tenavu is not affiliated with or endorsed by
  Salesforce or MuleSoft.
