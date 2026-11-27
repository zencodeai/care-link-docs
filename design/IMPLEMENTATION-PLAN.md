# CARE-Link documentation portal — Implementation plan

Status: v0.1.0 local candidate and technical reference expansion implemented; publication pending · 2026-11-27
Inputs: [Requirements](REQUIREMENTS.md) · [Technical design](DESIGN.md) · [Extended technical reference design](TECHNICAL-REFERENCE-DESIGN.md)

## 1. Delivery goal and operating model

Produce an independently deployable, responsive Astro/Starlight site in care-link-docs with evidence-backed content, reusable interactive components and manual validation support. The site is not the demo application. Perform work in this repository only. Treat care-link and care-link-demo as read-only sources; do not assume approval to modify them, deploy the demo, change host configuration, or publish documentation externally.

The initial repository commit (97384135e48959be7a708df8e5c38c137d2974eb) contained README.md and LICENSE. The planning baseline now uses design/ for project documents, src/ for separately organized portal content and logic, and validation/ for verification and evidence. No runtime scaffold has been installed. This plan authorizes no implementation by itself. Upon a subsequent implementation request, work in sequenced slices with narrow ownership, integrated review, tests and documented handoff. Do not make application HLD/LLD changes or rerun clinical qualification as documentation work. Avoid inventing per-slice human gates: use automated checks and appropriate source review; actual release and visibility decisions remain distinct.

## 2. Dependency roadmap

```mermaid
flowchart TD
  S1["DOC-IMP-01 Foundation"] --> S2["DOC-IMP-02 Source inventory and core content"]
  S2 --> S3["DOC-IMP-03 Roles, features and use"]
  S2 --> S4["DOC-IMP-04 Technical and assurance content"]
  S3 --> S5["DOC-IMP-05 Interactive explorers"]
  S4 --> S5
  S3 --> S6["DOC-IMP-06 Manual validation"]
  S5 --> S7["DOC-IMP-07 Integrated verification"]
  S6 --> S7
  S7 --> S8["DOC-IMP-08 Publication"]
```

Each slice leaves the current site buildable and readable. Independent content streams may be worked in parallel only with distinct file ownership; integrate schema changes before component consumers. Keep planning documents in design/, published content in src/content/docs and src/data, runtime logic in src/components and src/lib, and checks/tests/evidence under validation/. The planning and validation directories are not public pages or static assets.

## 3. Slices

### DOC-IMP-01 — Repository and portal foundation

Dependencies: none. Requirements DOC-14,18; NFR-01,02,05,06,09.

- Establish pinned supported Node/package manager, Astro, Starlight, React/TypeScript and lockfile; record compatibility and local commands in README.
- Create content/navigation layout, branding, home page, glossary entry location, source/revision display and responsive theme.
- Set GitHub Pages site/base configuration, Pagefind search, build/preview scripts, lint/type/schema/test commands and PR verification workflow; publication disabled until authorized.
- Add reusable accessible page primitives, layout and static fallback.
- Verify clean install, production build, local preview under project prefix, search, deep links and keyboard/mobile navigation; no external application calls.

Deliverable: usable skeleton and reproducible developer workflow. Exit: locked clean build and automated foundation tests pass; placeholders accurately say not yet documented.

### DOC-IMP-02 — Evidence model and introductory documentation

Dependencies: 01. Requirements DOC-01,02,07,08,16; NFR-04,06,07.

- Pin and inventory exact tracked source revisions of both projects. Check newer decisions, IMP evidence and actual source against summary claims; exclude untracked research and historical backup from baseline.
- Implement schemas/types and reference validator for source, claim, feature, role, workflow, component, technology and scenario data; place the pinned provenance manifest under validation/evidence/ and publish only its reviewed presentation; include status dimensions and content visibility.
- Populate general introduction, limitations, project comparison, initial technical overviews, glossary and source ledger.
- Build explicitly selected content set and report missing/conflicting evidence instead of filling gaps with guesses.

Deliverable: initial navigable, source-grounded public-safe overview and validated evidence index. Exit: all initial claims resolve to reviewed sources or are explicitly qualified; no assertions of production/clinical readiness.

### DOC-IMP-03 — Role, feature and usage content

Dependencies: 02. Requirements DOC-03–05,16; NFR-01,02,07.

- Inventory actual and designed actors and feature states; distinguish actor permissions from documentation navigation.
- Create role/feature records, page narratives, prerequisites, steps, handoffs, alternate outcomes and failure/manual paths.
- Cross-link features, actors, workflows and example validation coverage.
- Use current repo runbooks and candidate UI evidence; mark unavailable, simulated or unverified pathways. Do not infer operational service from an isolated contract or role-preview screen.

Deliverable: complete in-scope role and feature catalogue and usage journeys. Exit: content coverage checked against actor/workflow requirements and implementation evidence; review representative task walkthroughs.

### DOC-IMP-04 — Technical and assurance content

Dependencies: 02. Requirements DOC-07–13,16; NFR-04,07.

- Document upstream governed system model, authority/invariant and evidence layers; explain demo adaptation/exclusions without treating the projects as interchangeable.
- Document demo context, logical/realized architecture, deployment and data responsibilities, identity/trust, security and governance, human decisions, consent/audit and continuity.
- Describe AI assistance, current model/inference and agent orchestration decisions, knowledge provenance, broker enforcement, human oversight, disabled/unqualified scope and fallback; retain superseded choices as historical if relevant.
- Build technology bindings and engineering/LLD reference pages using existing LLD, actual dependency manifests, modules/contracts/state/data, deployment and tests. No new normative demo design.
- Populate component/technology/control records and source-linked diagrams; separate design, realized and qualified views.

Deliverable: full technical documentation with explicit currentness and evidence status. Exit: every requested technical area populated, references checked, discrepancies visible; verify no sensitive publication material enters output.

### DOC-IMP-05 — Interactive exploration

Dependencies: 03,04. Requirements DOC-03–05,09–16; NFR-01–03,05,06.

- Implement React/TypeScript components for audience/role/feature filtering, workflow navigation, architecture/trust/AI relationships, technology mapping and traceability.
- Use shared schemas, stable deep links, responsive SVG/HTML and noninteractive text alternatives.
- Ensure meaningful keyboard/touch interactions, focus, empty states and clear status labels.
- Unit-test filters/graph navigation and invalid records; browser-test representative desktop/mobile routes and fallback reading without widget hydration.

Deliverable: interactive portal rather than static pages alone. Exit: selectors and explorers link the same canonical records, representative keyboard/touch paths work and mobile layout is usable.

### DOC-IMP-06 — Manual validation experience

Dependencies: 03; integrate with 04/05 where relevant. Requirements DOC-06,17; NFR-02,05,07,10.

- Derive scenarios from existing demo verification, runbooks and actual candidate capabilities; include functional role/workflow, security/governance and AI continuity checks at an appropriate documentation level.
- Define prerequisites, candidate/version, synthetic fixture, steps, expected observations and cleanup; identify blocked/unavailable steps.
- Implement runner, pass/fail/blocked/not-tested controls, progress, reset, revision-keyed browser-local state, invalid storage handling and JSON export.
- Validate report schema; verify no automatic submission, no shared persistence, no real identifiers or case text.
- Rehearse representative scenarios in an authorized synthetic environment when available; where not available, label not tested rather than invent results. Do not start/change demo deployment solely for documentation without authorization.

Deliverable: reproducible manual guide and local validation report workflow. Exit: reload/reset/export and storage failures tested; candidate and source revisions included in reports; manual outcomes expressly not attestation.

### DOC-IMP-07 — Integrated verification and release candidate

Dependencies: 05,06 and all prior content. Requirements all DOC/NFR.

- Complete requirement/feature/source/scenario coverage; check source drift relative to pinned baselines, status consistency, content selection and accessibility.
- Run locked clean build, schema/links, type/lint/unit/browser checks; check all main route groups, project prefix, dark/light contrast, keyboard, mobile search/reflow, workflow selection, validation export and JavaScript-disabled reading.
- Use Chromium, Firefox, WebKit and mobile viewport profiles; perform real desktop/mobile device smoke checks where available, recording unavailable devices. Measure representative page performance in a named environment.
- Review actual publication artifact and search index for content approval boundaries; record tests and limitations.
- Prepare release manifest and candidate review packet with dependency pins, source SHAs, docs revision, evidence, unresolved issues and proposed audience.

Deliverable: verified local static release candidate. Exit: all applicable requirements accepted by evidence or explicitly recorded as unresolved; no claim of a live deployment yet.

### DOC-IMP-08 — GitHub Pages publication and browser acceptance

Dependencies: 07; publication authorization and confirmed GitHub visibility/eligibility.

- Verify repository Pages settings, intended audience, plan/visibility and URL. If restricted hosting is unavailable, continue with public-safe output or appropriate authenticated hosting only as authorized; never publish restricted content by client-side hiding.
- Configure Pages Actions publishing source and least-privilege deployment workflow; deploy reviewed static artifact from selected revision.
- Verify HTTPS, landing page, nested deep links/refresh, search/assets under prefix, mobile/desktop behavior and validation export on actual URL.
- Record deployment URL, artifact/release revision, date, source SHAs, tests and known constraints. Retain rollback instructions and previous reviewed version.
- Document how to update, rebuild and redeploy; optional custom domain separate from initial release.

Deliverable: live documentation portal. Exit: actual HTTPS access and core workflows verified for authorized audience. If not permitted to deploy, deliver candidate and explicit publication blocker rather than claiming a live site.

## 4. Requirement-to-slice verification matrix

| Requirement | Primary slice(s) | Verification |
|---|---|---|
| DOC-01,02 | 02 | Intro and comparison review; scope and lineage evidence |
| DOC-03,04 | 03,05 | Catalogue completeness and filtering/link tests |
| DOC-05 | 03,05 | Workflow navigation and task walkthrough |
| DOC-06 | 06 | Scenario coverage, prerequisites, observable expected outcomes and report |
| DOC-07,08 | 02,04 | Technical content/claim review and source resolution |
| DOC-09,10,11 | 04,05 | Control, authority, AI/fallback and evidence trace |
| DOC-12,13 | 04,05 | Architecture/technology/LLD mappings and explorer |
| DOC-14,15 | 01,05,07 | Search/deep links, navigation, keyboard/touch and fallback |
| DOC-16 | 02,03,04,05,07 | Schema, reference integrity, source/evidence review |
| DOC-17 | 06 | Storage, version isolation, reset and export |
| DOC-18 | 01,07,08 | Static project-path build and actual HTTPS smoke tests |
| NFR-01,02,03 | 01,05,06,07,08 | Viewport/browser, accessibility and performance evidence |
| NFR-04,05,10 | 02,04,06,07,08 | Content selection, no runtime dependency, privacy/state checks |
| NFR-06,07 | 01,02,03,04,07 | Locked build, schemas, source provenance and status separation |
| NFR-08 | 07,08 | Publication workflow and reproducible rollback |
| NFR-09 | 01,07 | Initial English and internationalization configuration review |

## 5. Risks and actions

| Risk | Mitigation |
|---|---|
| Source drift or inconsistent historical summaries | Pin SHAs, prioritize scoped later decisions and actual evidence, expose discrepancies and review updates. |
| Private repository served as public Pages | Confirm actual site visibility; select public-safe subset at build; restricted hosting if needed. |
| Wide technical diagrams unusable on phones | Responsive diagram and text alternatives, mobile interaction tests. |
| Portal and demo capabilities confused | Separate navigation role from real role, state explicit prerequisites and status; no direct service operation. |
| Test/clinical/release claims conflated | Separate evidence dimensions, dates and subject; no unsupported admission or clinical claims. |
| Validation state lost or not shared | Explain browser-local semantics, support export and graceful storage failure. |
| Dependencies or base paths break deployment | Lock and verify versions; test full production artifact under repository prefix and actual URL. |
| Reuse of sensitive evidence | Curated content and artifact inventory; no raw source dumps or untracked resources. |

## 6. Handoff and ongoing maintenance

Record for each implementation slice: objective and completed requirements; changed files; source revisions; commands and results; limitations and next dependencies. Keep the implementation plan updated when scope or dependencies change. Use version control and reviewed changes; no commit/push implied by this planning task.

After publication: update source manifest when relevant upstream changes occur; re-review affected claims and scenarios, update content and status, run CI and publish reviewed revision. Archive prior tagged releases. A full version selector, authenticated shared validation, or French translation may be added as separately scoped enhancements.

## 7. Immediate next action

DOC-IMP-01–07 produced the initial local candidate; see [local candidate evidence](../validation/evidence/local-candidate.md) for actual qualification and remaining limitations. DOC-IMP-08 remains a separate publication action. DOC-IMP-09–17 have implemented the technical reference expansion locally; see [technical expansion evidence](../validation/evidence/technical-expansion.md) for observed scope and residual limitations. The expansion does not depend on public deployment.

## 8. Technical reference expansion

The [extended technical reference design](TECHNICAL-REFERENCE-DESIGN.md) is the detailed content and interaction baseline. This extends the existing portal with nested technical pages, a product/concept/flow catalogue, genuine architectural diagrams and integrated evidence. Retain the original DOC-IMP-01–08 plan and its evidence; do not repeat or reset completed work.

```mermaid
flowchart TD
    S7["DOC-IMP-07 Local candidate"] --> S9["09 Inventory and navigation"]
    S9 --> S10["10 Model and system architecture"]
    S10 --> S11["11 Subsystems and flows"]
    S9 --> S12["12 Security and governance"]
    S11 --> S13["13 AI and AI security"]
    S12 --> S13
    S9 --> S14["14 Technology products"]
    S11 --> S15["15 Low-level engineering"]
    S12 --> S15
    S10 --> S16["16 Interactive diagrams"]
    S11 --> S16
    S12 --> S16
    S13 --> S16
    S14 --> S16
    S15 --> S16
    S16 --> S17["17 Integrated review and verification"]
    S7 -. Separate publication decision .-> S8["08 Publication"]
```

| Slice | Scope and deliverable | Exit evidence |
|---|---|---|
| DOC-IMP-09 — Technical inventory | Reconcile pinned model, HLD/LLD, implementation, decisions, dependencies and evidence; catalog products/concepts/subsystems/flows, define canonical page IDs, records, schemas, diagram sources, route hierarchy and source selection. DOC-07–16. | Inventory covers significant items or documents exclusions; statuses and source IDs resolve; nested navigation plan preserves existing routes. |
| DOC-IMP-10 — Model and architecture | Detailed CARE-Link model and Demo architecture, including context, functional, logical, software, integration, data, deployment and operational views. DOC-07,08,12,16. | Reviewed source-grounded pages and diagrams distinguish model, designed, realized and qualified views. |
| DOC-IMP-11 — Subsystems and data flows | Dedicated subsystem pages and flow catalogue with semantic sequence/data/state diagrams, responsibilities, information ownership, authority, outcomes and cross-links. DOC-08,12,13,16. | Inventory-to-page coverage, linked records and flow alternatives reviewed against source. |
| DOC-IMP-12 — Security and governance | Defensive trust, identity, authorization, enforcement, privacy, human authority, realtime governance, policy, change, artifacts, audit and assurance pages. DOC-09,10,16. | Controls, owners, expected properties, evidence and decision scope traceable; publication-safe output. |
| DOC-IMP-13 — AI and AI security | AI concepts, role assistance, bounded orchestration, Qwen/LM Studio/LangGraph placement, knowledge provenance, brokerage, review, output security and continuity. DOC-11,16. | Later decisions reconciled; current scoped qualification and residuals represented; diagrams preserve deterministic/human authority. |
| DOC-IMP-14 — Technology products | One canonical page per architecturally significant product/technology, official product references, rationale, bindings, versions where evidenced, security/operations and limits. DOC-13,16. | Product inventory coverage and component links; no unsubstantiated installed/deployed version claim. |
| DOC-IMP-15 — Low-level engineering | Module/dependency, interface and operation semantics, contracts, events, state, entity/data/transaction, error, configuration, platform, recovery, decisions and verification reference. DOC-13,16. | Existing LLD/implementation links and differences visible; no new normative LLD or unreviewed raw source publication. |
| DOC-IMP-16 — Interactive diagrams | Reusable graph/diagram views over canonical records, navigable nodes, zoom/pan/reset/expanded view, scoped overlays, flow highlighting and SVG/text alternatives. DOC-12,14,15,16. | Keyboard/touch/mobile interaction and linked-node tests; static fallback; no runtime service calls. |
| DOC-IMP-17 — Integrated technical review | Inventory and traceability completeness, component/product/concept/flow link integrity, evidence accuracy, responsive navigation, artifact scope, search, visual and browser verification. All applicable DOC/NFR. | Locked build, content/diagram and link checks, browser and accessibility evidence, reviewed source manifest and residual limitations. |

DOC-IMP-09 establishes the shared schemas and diagram conventions early; render reviewed static views incrementally during 10–15 so each slice remains readable before interactive enhancements. Independent content work may proceed with distinct ownership after its evidence and schema dependencies are settled. The release candidate remains static and independent of demo runtime access.

Completion is based on inventory coverage and meaningful content, not number of pages. Record source/claim reconciliation, diagram and page consistency, positive and accessible fallback behavior, and actual evidence scope. Update publication artifact review for the expanded content before any authorized release. No source-repository change, external publication, commit or push follows from this design amendment.
