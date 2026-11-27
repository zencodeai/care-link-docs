# CARE-Link documentation portal — Requirements

Status: proposed baseline · 2026-11-27 · Owner: care-link-docs
Companion documents: [Design](DESIGN.md) · [Extended technical reference design](TECHNICAL-REFERENCE-DESIGN.md) · [Implementation plan](IMPLEMENTATION-PLAN.md)

## 1. Purpose and boundary

Deliver one useful, interactive browser-based reference for CARE-Link and CARE-Link Demo, independent of both application runtimes. Readers should understand the service concept, explore roles and features, use and manually validate the demonstrator, and inspect technical design and assurance without confusing architecture, implementation and evidence.

The portal is documentation, not a crisis service, clinical guidance, a demo control plane, or an authorization system. The demo is a closed synthetic demonstrator in the Ottawa/Ontario context, not a real-user or clinical deployment; no police integration or autonomous emergency contact. Do not introduce real cases, credentials or claims of clinical safety. The portal does not grant access to the demo.

## 2. Audiences and outcomes

| Audience | Outcome |
|---|---|
| General/public reader | Understand the purpose, benefits, limits and relationship of the projects without engineering knowledge. |
| Demo participant or operator | Identify an authorized role and follow supported workflows with prerequisites and expected results. |
| Manual validator | Execute a reproducible scenario against an identified candidate and record observations. |
| Technical stakeholder | Understand models, components, interfaces, deployment and technology choices. |
| Security/governance/AI reviewer | Trace authority, oversight, controls, evidence and unresolved qualifications. |
| Developer | Locate relevant low-level design and implementation references without replacing source specifications. |

Audience and role selection are navigation preferences, not authentication or authorization.

## 3. Functional requirements

| ID | Requirement | Acceptance |
|---|---|---|
| DOC-01 | General-audience introduction: purpose, context, scope, capabilities and limitations; define specialized terms. | A reader can explain the two projects and distinguish demo from real service after the introductory path. |
| DOC-02 | Explain CARE-Link vs CARE-Link Demo: independent repositories, upstream model/source relationship, inherited/excluded scope, separate evidence and decisions. | Comparison identifies source authority and explicitly avoids claiming equivalence or complete implementation. |
| DOC-03 | Feature catalogue covering both project perspectives; filter by project, actor and status. | Selecting a feature links to applicable workflow, design and validation references. |
| DOC-04 | Role catalogue with role purpose, responsibility, permissions, restrictions and handoffs. | All in-scope roles are mapped to authoritative sources; role previews are not access grants. |
| DOC-05 | Usage workflows with stepwise actions, prerequisites, actors, decision points, alternate/failure paths and expected observable outcomes. | A reader can follow a qualified synthetic workflow without reading implementation code. |
| DOC-06 | Manual validation guide: scenarios, candidate prerequisites, synthetic fixtures, steps, expected observations, actual outcome and limitations. | A validator can record pass/fail/not tested/blocked and export a version-bound report; a checklist alone is not automated evidence. |
| DOC-07 | Technical CARE-Link description: governed system model, requirements, invariants, authority graph, contracts, decisions, bindings and evidence layers. | Reader can distinguish model validity from implementation/environment/release assurance. |
| DOC-08 | Technical CARE-Link Demo description: requirements, actual implementation, design decisions, deployment context, boundaries and known qualifications. | Claims are supported by current source/design/verification evidence. |
| DOC-09 | Demo security model: human/workload identity, authorization, trust boundaries, data protection, audit, failure behavior and security evidence. | Reader can trace control purpose and authority to relevant architecture and verification references. |
| DOC-10 | Demo governance model: human decisions, consent, policy enforcement, accountability, review, audit and change governance. | Product-runtime authority is distinguished from development/release governance. |
| DOC-11 | Demo generative AI and agentic integration: actor assistance, model/inference, orchestration, knowledge provenance, tool brokerage, human review, deterministic enforcement, manual continuity and qualification limits. | Reader can follow an AI-assisted journey and identify who may authorize consequential effects. |
| DOC-12 | Demo system architecture: system context, logical components, interactions, deployment views, persistence and failure boundaries. | Components have navigable responsibilities and evidence references; planned and realized views are labeled. |
| DOC-13 | Demo technology bindings and LLD: component-to-technology mapping, module ownership, APIs/contracts, state/data models, runtime/configuration and operational behavior. | Existing design and code references resolve at the reviewed revision; differences are explicit. No new normative demo design is invented. |
| DOC-14 | Global search, audience navigation, breadcrumbs, related topics and stable deep links. | A desktop or mobile reader can locate the same topic by navigation and search. |
| DOC-15 | Interactive role, workflow, architecture, trust and technology exploration; provide text alternatives. | Controls are operable with keyboard and touch; the narrative remains readable without interactive JavaScript. |
| DOC-16 | Sources, revision history, glossary, implementation/evidence status and cross-project traceability. | Technical assertions reference dated, revision-bound sources; unresolved or conflicting claims remain visible. |
| DOC-17 | Keep validation progress locally, per documentation/candidate revision, with reset and export. | Reload restores non-sensitive marks in the same browser; export identifies revision, scenario, step results and user-recorded observations. No cross-device sync promise. |
| DOC-18 | Independent deployment via GitHub-hosted static site; HTTPS browser access without installing CARE-Link. | Published site and deep links work on desktop and mobile; hosting is independent of demo availability. |

### Technical reference depth

DOC-07–DOC-16 are elaborated by the [extended technical reference design](TECHNICAL-REFERENCE-DESIGN.md). Cover every inventoried architecture-significant subsystem, product, technical concept and major data flow with a substantive dedicated page or justified canonical grouping, detailed diagrams, navigable cross-references and evidence. Maintain novice-friendly overview paths, responsive and keyboard-accessible diagram exploration, and separate the designed, realized and qualified views. The estimated number of pages is not an acceptance metric.

## 4. Nonfunctional requirements

| ID | Requirement | Acceptance |
|---|---|---|
| NFR-01 | Responsive layout for modern desktop and mobile Chrome, Safari, Firefox and Edge (where available); no native app. | Representative 360, 390, 768 and 1440 CSS-pixel viewports; no unintended horizontal overflow, usable touch targets, scroll/pan for large diagrams. |
| NFR-02 | Accessibility target WCAG 2.2 AA for core paths. | Automated accessibility checks plus keyboard, focus, zoom/reflow, contrast and screen-reader spot checks; report residual issues, not unsupported certification. |
| NFR-03 | Fast, readable static pages and selectively loaded interaction. | Test production build on representative mobile/network conditions; target LCP <= 2.5 s on measured representative page, record environment and limitations. |
| NFR-04 | Data minimization and publication separation. | Public artifacts contain only approved public-safe content; restricted material is never shipped in public HTML, JavaScript, images or search index. No application credentials, identifying data or runtime secrets. |
| NFR-05 | No required third-party runtime API or external search account; local documentation browsing and validation widgets. | Production site functions with demo offline; no application API/model/database calls; search uses static index. |
| NFR-06 | Maintainable docs-as-code with dependency lock, type checks, reusable components and structured content. | Clean checkout builds reproducibly; broken links, invalid records and duplicate/dangling IDs fail verification. |
| NFR-07 | Verifiable source provenance and conservative evidence claims. | Each technical topic identifies a source baseline and scope; automated and manual results distinguish candidate, environment and release evidence. |
| NFR-08 | Publication reliability and rollback. | Reviewed build is deployed by separate publication workflow; previous reviewed revision can be rebuilt/redeployed. |
| NFR-09 | Internationalization readiness. | Initial portal language English; preserve documented EN/FR demo behavior and avoid assuming translation of portal content. French portal content is an open scope decision. |
| NFR-10 | Privacy-respecting local validation. | No account, analytics, collection or automatic upload in v1; browser storage only for scenario metadata and status, no clinical information. Exports remain user-controlled. |

## 5. Content and evidence policy

The following dimensions must be represented separately:

- **Applicability**: in scope, excluded, not applicable.
- **Design status**: proposed, accepted within scope, superseded, unknown.
- **Realization**: planned, implemented, simulated, absent, unknown.
- **Evidence**: not assessed, candidate-tested, environment-tested; specify what was actually observed.
- **Release/admission**: not authorized, authorized for explicitly stated scope, unknown.

A source test pass is not a deployment, release or clinical approval. Historical results must retain dates and candidate identifiers. Conflicts require reconciliation or a visible note; missing evidence is unknown. Documentation must describe the existing LLD at the reviewed version, not restore or rewrite it.

### Initial source inventory (read-only)

| Repository revision inspected | Source families |
|---|---|
| care-link: 7ede3b722a63fac860dd830ef5ea09aae135913e | README, docs/source, model, decisions, generated traceability, evidence |
| care-link-demo: a8521139e1f2eac02d69cef68d13c446eb810d92 | README, doc/REQ, doc/HLD, existing doc/LLD, doc/decisions, doc/IMP and runbooks, tracked implementation and tests |

These are discovery baselines, not evidence that every document/current claim is verified. An untracked demo research resource directory was present; exclude it from the pinned source baseline unless separately reviewed. Later explicit decisions can supersede older text (e.g. November 20 model and bounded agentic workflow decisions); current implementation and qualification require their own evidence.

## 6. Scope exclusions and decisions

Initial scope excludes multi-user validation storage, live runtime integration, identity federation with the demo, external analytics, automatic execution of validation scenarios, and a new application LLD. No source-repository edits, pushes or deployment are implied by authoring these documents.

| Decision | Proposed/default disposition |
|---|---|
| Repository and hosting | Dedicated care-link-docs; GitHub Pages for static delivery. |
| Audience visibility | Public-safe content only until actual repository plan and publication audience are explicitly established; full internal technical material requires appropriate private hosting if restricted. |
| Domain | GitHub project URL initially; custom domain optional. |
| Validation | Local structured results and download; shared evidence system future scope. |
| Historical versions | Current reviewed snapshot plus revision metadata and tagged releases; browsable historical versions only if needed. |
| Portal language | English initial, configurable potential French translation. |

## 7. Overall acceptance

All DOC and NFR requirements map to a design and implementation verification task. All requested content areas are populated with source-grounded, current and appropriately labeled material; core interactive paths and responsive behavior pass tests. Manual validation steps are independently checked against a defined synthetic candidate; unavailable capabilities are marked blocked or not tested. A final release records source commits, test results, known gaps, intended audience and publication URL (once authorized).
