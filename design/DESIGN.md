# CARE-Link documentation portal — Technical design

Status: design baseline; v0.1.0 local candidate implemented; technical reference expansion implemented in local candidate · 2026-11-27
Companion documents: [Requirements](REQUIREMENTS.md) · [Implementation plan](IMPLEMENTATION-PLAN.md) · [Extended technical reference design](TECHNICAL-REFERENCE-DESIGN.md)

## 1. Architecture decisions

| Decision | Selection and rationale |
|---|---|
| D-01 | Dedicated care-link-docs repo, preserving existing projects as read-only authoritative inputs. Independent documentation release lifecycle. |
| D-02 | Astro + Starlight static build. Native docs navigation and local search; selectively hydrated React/TypeScript widgets for rich interactions. Docusaurus is an alternative if native multiple-version support becomes dominant; a bespoke React SPA adds unnecessary docs infrastructure. |
| D-03 | Markdown for narratives; MDX for widgets; typed structured data for reusable roles, features, workflows, components, scenarios and provenance. |
| D-04 | GitHub Actions build and GitHub Pages static hosting; no dedicated web server, persistence service or application backend. |
| D-05 | Pagefind build-time index, Mermaid for reviewed static diagrams, accessible SVG/HTML for selectable graphs. Self-host assets in build. |
| D-06 | Local browser validation status + explicit JSON export. No shared records, upload, credentials, free-text case capture or demo calls. |
| D-07 | Explicit publication content selection; if public, include only publication-approved content and safe source references. Restricted variant requires real access enforcement, not client filtering. |
| D-08 | Git-based source revision manifest, claim-level provenance and explicit evidence dimensions instead of duplicating upstream repositories. |

The selected tools are proposals; pin supported versions at foundation slice, based on the installation-time official documentation and compatibility checks. Do not copy the demo runtime dependency lock.

## 2. System context and deployment

```mermaid
flowchart LR
  M["care-link: governed model"] -->|Read-only pinned evidence| A["care-link-docs: curated content, structured records, UI"]
  D["care-link-demo: requirements, design, code, evidence"] -->|Read-only pinned evidence| A
  A --> B["GitHub Actions: verify and build"]
  B --> C["GitHub Pages: static HTTPS files"]
  C --> E["Desktop browser"]
  C --> F["Mobile browser"]
  E --> G["Local validation state / export"]
  F --> H["Separate local validation state / export"]
```

The authoring and CI environment renders static files, embeds selected content and builds the search index. The browser reads HTML, loads assets and hydrates individual interactive widgets. The CARE-Link Demo application is only a separate destination referenced by documentation; the reader uses authorized access independently. The documentation site does not proxy, authenticate to, or modify it.

Configured project URL: https://payzensecurity.ca/care-link-docs/ (organization’s inherited Pages domain; HTTPS enforced). The default GitHub project URL https://zencodeai.github.io/care-link-docs/ redirects to this domain. Astro site/base settings must match the project-path deployment; all links/assets/search URLs tested under that prefix. A custom domain is optional. GitHub Pages provides static hosting only, not Python/Node server execution. GitHub Pages from a private repository can still be publicly reachable. Private Pages requires eligible organizational GitHub Enterprise Cloud access; verify actual plan/visibility before publishing restricted material. Alternative authenticated static hosting preserves the same output if necessary.

## 3. Information architecture

| Route group | Content and widgets | Requirements |
|---|---|---|
| / (Discover) | Landing, audience cards, concept introduction, project comparison, limits | DOC-01,02 |
| /features/ | Feature and role explorers, status, responsibilities, links | DOC-03,04 |
| /use/ | Role-specific usage guide, workflow explorer, help/limitations | DOC-05 |
| /validate/ (retired 2026-12-03) | Manual validation page removed from the published portal at the user’s request; original design and internal validation records retained. | DOC-06,17 (historical) |
| /projects/care-link/ | Technical model, authority/invariants, evidence and binding context | DOC-07 |
| /projects/care-link-demo/ | Technical overview, source/realization boundaries | DOC-08 |
| /security/ | Security model, trust relationships, control/evidence references | DOC-09 |
| /governance/ | Human and deterministic decision authority, oversight and review | DOC-10 |
| /ai-agents/ | Bounded AI assistance, orchestration, integration and security | DOC-11 |
| /architecture/ | Context, component, deployment and dataflow views | DOC-12 |
| /engineering/ | Technology bindings, existing LLD, contracts, state/data, runtime | DOC-13 |
| /references/ | Glossary, source ledger, evidence definitions, revisions, traceability | DOC-16 |

The technical route groups are overview entry points. The [extended technical reference design](TECHNICAL-REFERENCE-DESIGN.md) elaborates these into nested architecture, data-flow, subsystem, security, governance, AI security, technology, module and concept pages. Preserve the overview routes and audience-oriented navigation while adding the detailed leaves.

Routes shown are logical paths relative to the project base URL. Stable IDs and canonical permalinks support cross-links. All groups share global search and responsive navigation (DOC-14,15,18). Design/implementation status is visible at the point of claim rather than buried in a separate disclaimer.

Desktop: persistent sidebar, reading column and on-page anchors. Mobile: compact header, collapsible navigation, single reading column, stacked cards and inspectable diagram nodes. Avoid hover-only controls; allow zoom/reflow, visible focus, keyboard/touch alternatives, meaningful text labels and text representations of diagrams. Search, navigation and reading remain coherent across breakpoints.

## 4. Repository layout

```text
care-link-docs/
  README.md
  LICENSE
  design/                  # portal planning and architectural decisions; not published
    REQUIREMENTS.md
    DESIGN.md
    IMPLEMENTATION-PLAN.md
    TECHNICAL-REFERENCE-DESIGN.md # detailed technical content and diagram design
  src/
    content/
      docs/                # published Markdown/MDX, grouped by navigation
    content.config.ts      # framework collection definitions (foundation)
    data/                  # typed structured content, publication-safe subset
    components/            # reusable UI and interactive behavior
    lib/                   # parsers, indexes, storage and export logic
    styles/                # theme and responsive styling
  public/                  # curated public assets (foundation/content slices)
  validation/
    README.md
    checks/                # content, source, link and artifact checks
    tests/                 # unit, browser and accessibility tests
    evidence/              # curated validation results and source provenance
      source-manifest.json # pinned source references and selection metadata
  .github/workflows/       # verify, publish (foundation/publication slices)
  astro.config.mjs         # framework and toolchain configuration (foundation)
  package.json
  pnpm-lock.yaml
  tsconfig.json
```

Planning documents live under design/ and never serve as runtime content. Authored site content and structured data are deliberately separate from UI components and reusable logic. Validation scripts, test suites and evidence live under validation/, outside the published collection and public asset directory. Scenario definitions and expected outcomes belong to published content/data; the validation runner logic belongs to src/components and src/lib; verification of the runner belongs to validation/tests. Framework configuration remains at the root for convention and tool discovery. Create public/ and CI/framework files when needed; empty placeholders do not imply implementation.

The site consumes only reviewed content and assets, not a recursive repository copy. A safe, selected presentation of source provenance may appear in the site; validation/evidence is not published wholesale. No automatic import of raw upstream source or local research folders.

## 5. Content records and identity

Use stable slug-like IDs unique within entity type and namespace; references are explicit. TypeScript types and runtime schema validation on parsed data enforce required attributes, known enums and referential integrity. Initial types (logical contracts, implementation may refine additively):

| Entity | Required logical fields |
|---|---|
| Source | id, project, repository URL, commit SHA, tracked relative path, section/locator, reviewed date, visibility, artifact kind |
| Claim | id, text, sources[], applicability, design status, realization, evidence status, release scope, limitations, reviewed date |
| Role | id, title, project, responsibility, permitted/restricted capabilities, workflow IDs, claim IDs |
| Feature | id, title, description, project, roles[], workflow IDs, scenario IDs, claim IDs |
| Workflow | id, role IDs, title, prerequisites, ordered nodes (id, actor, action, observation, next/alternative edges), claim IDs |
| Component | id, title, responsibilities, boundary, connections, role/feature/technology IDs, claim IDs |
| Technology | id, name, component IDs, selection status, actual version if evidenced, claim IDs |
| Scenario | id, revision, title, project, feature IDs, role IDs, candidate scope, prerequisites, synthetic fixture references, ordered steps (id, action, expected observable result), cleanup, claim IDs |
| Release manifest | docs revision, source project SHAs, reviewed date, content profile, build verification reference |

The [technical reference extension](TECHNICAL-REFERENCE-DESIGN.md#7-structured-content-and-repository-layout) adds canonical concept, control, semantic data-flow and diagram-view records, directed edges and traceability mappings. Existing records and routes remain valid during incremental migration.

Records can share claims; status dimensions match REQUIREMENTS section 5 and are not flattened to a single "verified" label. Each evidence citation identifies its scope (model check, source candidate, integrated or deployed environment) and limitations. Commit-specific URLs and section labels support reviewers who have access. Public artifacts reference only approved source locations; inaccessible internal references can be represented by a safe identifier and description rather than disclosing protected paths or content.

Validation rejects missing sources for technical claims, dangling references, duplicate IDs, invalid workflow edges/cycles unless explicitly modeled, scenarios without ordered steps or candidate scope, out-of-date source manifests requiring review, or restricted records included in public builds. Source checks use local read-only pinned checkouts or separately authorized CI access; no cross-repo write permission or automatic access-token creation. When a referenced source cannot be checked, mark unknown or block the corresponding currentness claim, not the entire documentation task.

## 6. Source authority and content production

| Topic | Starting authoritative evidence (read-only) |
|---|---|
| Project relationship and model | care-link README, docs/source/{FRS-v1.1,SAD-v0.1,HLD-P1-v0.1}.md, model, decisions, generated/traceability, evidence |
| Demo scope/roles/features | care-link-demo doc/REQ/01,02,06,07,10 documents, README, existing actor code/tests |
| Architecture | doc/HLD/01,05,06,07,08; current deployment/configuration and integrated evidence |
| Security/governance | doc/REQ/04,09; doc/HLD/04,05; existing doc/LLD/03,08,09 and control register; scoped source/verification |
| AI | doc/HLD/03; doc/LLD/07,18; doc/decisions/2026-11-20-agentic-workflows-and-clinical-rag.md and qwen-lm-studio-integration.md; current agent/runtime source and qualification records |
| Engineering | existing doc/LLD/00–14,18, contracts and storage model; packages, services, apps, deploy, dependency manifests, tests |
| Usage and manual validation | doc/REQ/02, existing doc/LLD/05, doc/runbooks/imp10-integrated-demo.md, doc/IMP slice handoffs, execution ledgers, verified UI behavior |

Numeric document prefixes in this table are locator shorthand, not complete filenames. Resolve and pin exact tracked paths during inventory. Baselines are specified in REQUIREMENTS section 5. Review later decisions and dated qualification separately from older summaries; no assumption that a local design choice is current runtime binding or that a test result authorizes release. Conflicts appear as explicit dated notes, followed by source-owner reconciliation when needed. Existing LLD is read as evidence, not authored or restored. Never import historical backup approvals.

## 7. Interaction design

| Widget | Input and behavior | Accessibility / failure |
|---|---|---|
| Audience selector | Four entry paths: discover, operate, validate, technical/assurance. Changes links, not access. | Standard links/buttons; persistent default navigation. |
| Role/feature explorers | Filter typed records by role, project, status; expose linked workflows/scenarios. | Labeled input, count, clear filters, textual empty state. |
| Workflow explorer | Navigate source-grounded nodes, alternate paths and actor handoffs. | Ordered linear outline and direct links; missing edge is build defect. |
| Architecture/trust explorer | Select component and view owner, interactions, data/control boundaries and evidence. | Keyboard-selectable node list and descriptive relationships; diagram pan/zoom optional. |
| AI and governance explorer | Show proposal, deterministic enforcement, human authority and fallback as evidence-backed relationships. | Text sequence with labeled authority; no execution capability. |
| Technology map | Group technologies by component and selection/realization evidence. | Responsive table/cards with status text. |
| Validation runner | Load one synthetic scenario; record scoped marks; reset/export. | Labeled radio options, progress summary, accessible error handling and storage-unavailable mode. |
| Traceability view | Filter IDs and follow requirement, feature, scenario, claim and source links. | Accessible table or responsive card alternative. |

The expanded interactive diagram system specifies context/container/component, sequence, information-flow, ER, state, deployment, trust-boundary, authority and product mapping views. Refer to [the detailed interaction and diagram design](TECHNICAL-REFERENCE-DESIGN.md#6-interactive-diagram-system) for navigable nodes, expanded/fullscreen view, zoom/pan, overlays, accessible alternatives and SVG export.

Mermaid diagrams are rendered as reviewed static assets where appropriate; complex diagrams use interactive components without external runtime dependencies. Pages remain readable as static content even if hydration fails. No widgets generate clinical recommendations, trigger agent tools or evaluate a real crisis.

### Validation state and report

Versioned local key: care-link-docs:validation:v1:<docs-release>:<scenario-id>:<scenario-revision>. Record candidate identifier (non-sensitive synthetic build/ref), scenario ID/revision, start/update timestamp, step statuses (not-tested, pass, fail, blocked). All statuses default to not-tested. Do not infer pass from completion or force a pass on export; calculate totals from explicit marks. Optional observations restricted to predefined non-sensitive categories in v1, no arbitrary case text. Provide reset of the selected scenario and access to export before reset. Changing candidate starts separate state or requires explicit reset; do not merge incompatible revisions. Include schema version, docs/source revisions, candidate, scenario revision, timestamps, step IDs/expected outcomes/status, totals and disclaimer "manual observations, not automated evidence" in JSON export. Browser-local values are untrusted; validation checks state shape on read, and ignores invalid records with a clear message. No backend persistence, cross-device sync or authoritative attestation. Handle unavailable/quota-limited storage by continuing in memory with export.

## 8. Security and privacy of documentation hosting

The site's trust boundary is source/authoring -> reviewed artifact -> browser. Content publication selection is enforced before build, including search index and generated assets. UI filters, hidden routes and robots directives do not protect restricted content. No credentials, personal/sensitive data, operational secrets, or raw logs in static assets or local state. Links to the demo are optional and explicitly separate; no embedded login or application endpoint requests. Use HTTPS, same-site/self-hosted assets where practical, no analytics by default, reviewed dependencies and lockfile. GitHub Pages limitations mean custom server middleware/security headers and identity policy are hosting decisions, not promised capabilities. If a restricted build is needed, verify authenticated delivery across all asset paths with a suitable host.

## 9. Build, test and release design

Pull requests: locked install; type and lint checks; schema + link/claim validation; static production build; content selection review; unit tests; browser tests against project base prefix; accessibility checks. Pages workflow builds only the reviewed default branch or explicitly selected reviewed revision, uploads the static artifact, then deploys through GitHub Pages environment using scoped permissions. Separate verification and publishing; no PR deployment to public output. Review generated search index and asset inventory for publication scope. Use Git release tags and recorded artifacts/source SHAs; rollback by redeploying a previous reviewed revision using same process.

Local development: package scripts for dev, build, preview, check, test and test:e2e; document pinned Node/package manager in foundation. Verify using current browser engines (Chromium, Firefox, WebKit) and genuine mobile Safari/Chrome where available. Test deep link refresh, mobile search, navigational focus, diagram alternative, state reset/export and storage failure; capture limits honestly. Performance observation uses named representative page/device/network profile. No production site can be considered verified before its actual deployment URL is tested.

## 10. Requirements allocation

| Requirements | Design sections |
|---|---|
| DOC-01–13,16 | 3,5,6,7 |
| DOC-14,15 | 3,7,9 |
| DOC-17 | 7 |
| DOC-18 | 2,9 |
| NFR-01–03 | 3,7,9 |
| NFR-04,05,10 | 2,5,7,8 |
| NFR-06–08 | 4,5,6,9 |
| NFR-09 | 3; localized content configuration reserved, English initial |

## 11. Technical research references

- [Starlight documentation and capabilities](https://starlight.astro.build/)
- [Starlight components](https://starlight.astro.build/components/using-components/) and [site search](https://starlight.astro.build/guides/site-search/)
- [Astro islands](https://docs.astro.build/en/concepts/islands/) and [GitHub Pages deployment](https://docs.astro.build/en/guides/deploy/github/)
- [Docusaurus versioning](https://docusaurus.io/docs/versioning)
- [GitHub Pages publishing](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub Pages private sites](https://docs.github.com/en/enterprise-cloud%40latest/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites) and [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

Hosting research was performed for the proposal; account-specific eligibility and visibility remain unverified.
