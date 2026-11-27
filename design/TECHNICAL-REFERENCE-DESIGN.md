# CARE-Link documentation portal — Extended technical reference design

Status: implemented in local portal candidate; see validation evidence · 2026-11-27
Parent: [Technical design](DESIGN.md) · [Requirements](REQUIREMENTS.md) · [Implementation plan](IMPLEMENTATION-PLAN.md)

## 1. Purpose and scope

Expand the existing overview-level **Understand the system**, **Assurance** and **Engineering** sections into a comprehensive, connected technical reference. The existing general-audience introduction, community inspiration, role-based usage and manual validation experience remain approachable and retain their current routes and visual identity.

The expansion elaborates DOC-07–DOC-16 and the existing responsive, accessibility, maintainability, source-provenance and publication requirements. It describes the observed CARE-Link system model and CARE-Link Demo design and implementation; it does not create a new normative application architecture or LLD, modify either source repository, enact platform changes or authorize publication. The existing private synthetic-demo, human-authority and no-police-integration boundaries remain unchanged.

The target is a substantive page for every architecturally significant product, subsystem, concept and major flow. Derive the final inventory from the sources rather than count transitive dependencies or create empty pages. Approximately 80–120 technical pages is a planning estimate, not an acceptance metric.

## 2. Navigation and information architecture

Use nested, collapsible sidebar groups with navigable overview pages. Preserve existing canonical URLs, audience cards, global search, on-page table of contents, related-topic links and next/previous navigation. Novices can stop at an overview; technical readers can enter directly through product, component, concept or flow indices. Avoid a flat sidebar containing every leaf.

```text
Understand the system
  CARE-Link system model
    Model-driven architecture
    Requirements and architectural elements
    Authority type system, planes, trust zones
    Invariants, policies, data classification
    Technology binding, model validation, assurance
  CARE-Link Demo
    Scope, adaptations and implementation evidence
  System architecture
    Context, functional and logical views
    Software and integration views
    Subsystems (individual component pages)
    Data architecture
    Data flows (individual flow pages)
    Service orchestration
    Deployment and operational architecture

Assurance
  Security architecture
    Identity, authorization, trust and isolation
    Enforcement, data protection, monitoring and verification
  Governance architecture
    Human authority, realtime policy, consent
    Approvals, change, artifacts, release and knowledge
    Audit, equity and governance verification
  Generative AI and agentic architecture
    AI fundamentals, service model, model and inference
    Tasks, orchestration, brokerage, RAG and review
  AI security
    Trust model, authority, context, knowledge, output and continuity
  Privacy and consent
  Audit and accountability
  Reliability and continuity
  Assurance evidence

Engineering
  Technology landscape
    Individual technology product pages
  Low-level design
    Software modules, dependencies, contracts, events
    Physical data model, state machines, transaction and error models
    Platform engineering, configuration and recovery
    Technical decisions and verification design

Reference
  Requirements and control traceability
  Evidence and revisions
  Glossary
```

Related topics have one canonical explanation, linked from all applicable perspectives. For example, SPIRE has a product page under Engineering; its architectural use and defensive trust purpose link to it from Assurance. Avoid duplicating conflicting product descriptions.

## 3. Understand the system — technical inventory

### 3.1 CARE-Link governed model

| Topic (dedicated page or indexed group) | Coverage |
|---|---|
| Model-driven architecture | Authoritative source/model versus generated artifacts |
| Requirements | FR/NFR structure, trace, realization and dispositions |
| Architectural elements | Registry, responsibilities and interface contracts |
| Authority type system | Human, proposer, decision/enforcement, sourced truth, fallback, control and observer |
| Architectural planes | Logical responsibilities and component separation |
| Trust zones | Model-level scope and trust relationships |
| Invariants | Safety properties, predicates, expressibility and evidence limits |
| Policy model | Governed policy definitions, scope and decision relationships |
| Information classification | Data classes, purpose and lifecycle |
| Binding model | Technology-free model vs concrete technology mappings |
| Model validation | Validators, generated views, conformance and assurance gates |
| Assurance model | Model validity, implementation and environment evidence, release ceiling |

Start from care-link README, model registries, decisions, docs/source and generated views. Explain upstream→demo lineage and exclusions without suggesting all model requirements are realized.

### 3.2 CARE-Link Demo architecture views

| View | Subject |
|---|---|
| System context | Actors, simulated external relationships, service boundaries |
| Functional | Capabilities and actor/service journeys |
| Logical | Responsibility and dependency decomposition |
| Software | Actual services, packages and co-located responsibilities |
| Integration | Contracts, communication direction, ownership and outcomes |
| Data | Information classes, source of truth, persistence and lifecycle |
| AI | Bounded preparation, coordination, knowledge and inference |
| Security | Trust boundaries, identities and enforcement |
| Deployment | Private local infrastructure, containers and host functions |
| Operations | Observability, degradation, independent fallback and recovery |

Separate designed, realized and qualified views. Do not depict a logical module as a deployed process without evidence; a static deployment view is not a live inventory.

### 3.3 Subsystem pages

| Subsystem | Detailed coverage |
|---|---|
| Actor web applications | Role-specific workspace, navigation, responsibility and UI state |
| Edge/BFF and identity | Session-facing mediation, identity responsibilities and role scope |
| Deterministic core | Domain modules, coordination, service effects and authority |
| Data and audit gateway | Source of truth, transactions, projections and audit responsibilities |
| Policy/control responsibilities | Deterministic policy decisions, enforcement and activation ownership |
| Agent runtime and coordinator | Bounded task lifecycle, proposals and human review |
| Inference service | Model mediation, job/capacity lifecycle and continuity |
| Knowledge | Catalogue, retrieval, provenance and scoped use |
| Simulators | Fictional receiving services, training and replay custody |
| Host inference bridge | Local inference integration boundary |
| Independent minimal help | Degraded service and limited human support |
| Independent static information | Reviewed static content and independence from optional AI |
| Recovery control | Recovery authority, fencing and serving-state responsibilities |
| Jobs and telemetry | Background processing, redacted operational signals and ownership |

Identify module vs independently deployed component, owner, interface purpose, information classes, applicable controls, failure modes, technology bindings, links and evidence. Reconcile HLD/LLD planned component naming against actual source layout.

### 3.4 Detailed data-flow catalogue

Each major flow has a canonical page with sequence diagram, information-flow view or state diagram as appropriate.

| Flow | Coverage |
|---|---|
| Actor authentication; session initiation | Human identity, attribution, admission and session ownership |
| Participant intake | Attributed observations and information states |
| Human support request; worker assignment | Queue and human handoff ownership |
| Service discovery | Sourced service-option information |
| Consent; referral | Scoped sharing, decision, simulated receipt and uncertainty |
| Crisis plan | Field ownership, sharing, correction and revocation |
| AI task preparation | Scoped task admission, preparation and proposal |
| Knowledge retrieval | Provenance, relevance and role-scoped information |
| Model inference | Bounded generation and validated result |
| Human review | Edit/reject/accept, attributed human disposition |
| Audit | Attributed decision and observable effect |
| Follow-up | Authorized continuation of support |
| Data rights | Scoped requests, correction, export, deletion and lifecycle |
| Service degradation | Manual continuity and independent information |
| Recovery | Restore and controlled return to serving |

Standard flow record: ID, title, participants, purpose, preconditions, ordered semantic steps, exchanged information classes, source/ownership, decision authority, state changes, linked controls, outcomes and alternative/failure branches, source IDs and evidence status. Describe interface purpose and defensive control properties; do not expose credentials, private operational addresses or unreviewed sensitive implementation details.

Important correction to illustrative AI flow: the broker/coordinator mediates runtime requests. Diagrams must not suggest the untrusted runtime has independent direct access to inference, data, external systems or authority to perform a committed action.

```mermaid
sequenceDiagram
    participant W as Authorized worker
    participant C as Core / coordinator and broker
    participant R as Bounded runtime
    participant K as Scoped context / knowledge
    participant I as Inference service
    participant M as Local model

    W->>C: Request scoped preparation
    C->>C: Evaluate authority
    C->>R: Admit preparation task
    R->>C: Request permitted context
    C->>K: Retrieve scoped source information
    K-->>C: Attributed information
    C-->>R: Permitted task context
    R->>C: Request bounded model assistance
    C->>I: Mediate admitted inference
    I->>M: Local generation
    M-->>I: Model result
    I-->>C: Validated result
    C-->>R: Permitted observation
    R-->>C: Unsent proposal
    C-->>W: Present for review
    W->>C: Record human disposition
```

This diagram is conceptual; actual ordering and components must be confirmed against the current source and separate design/evidence views before publication.

## 4. Assurance — technical inventory

### 4.1 Security architecture

Provide a page for each concept, with a defensive architecture view: security model; trust boundaries; human identity; session security and assurance; role/object/purpose/field-level authorization; workload identity; SPIFFE/SPIRE; mTLS; service proxy responsibilities; network isolation; policy decision/enforcement; data security and custody; secrets/key lifecycle; security monitoring and containment; security verification.

Explain each control's intent, scope, owner, conceptual mechanism, information protected, expected property, failure behavior, source and evidence. Keep protected operational configuration and raw logs out of public content.

### 4.2 Governance architecture

Provide dedicated pages for overall governance model; human oversight; realtime governance; deterministic policy decisions; enforcement point responsibilities; consent governance; scoped approvals and separation of responsibilities; change classification; artifact governance; release qualification/activation; knowledge governance; audit/accountability; equity/inclusion; governance verification.

Distinguish runtime authority from development and release governance. Show the chain from proposed action to authorized decision, enforced effect and attributable evidence. Approval for one scope cannot be represented as permission for another.

### 4.3 Generative AI and agentic architecture

Provide dedicated pages for AI fundamentals; role-scoped AI service model; LLM capabilities and limits; selected Qwen model; LM Studio hosting; LangGraph; task lifecycle; coordination; tool brokerage; context assembly; structured proposals; knowledge catalogue; retrieval-augmented generation (as actually implemented); human-in-the-loop; performance and manual continuity.

Use the November 20 model and agent/knowledge decisions, LLD18 and scoped IMP evidence. Keep historical Gemma choices separate, distinguish actual retrieval method from evaluated alternatives, and do not equate knowledge lookup or isolated worker-summary qualification with general clinical generation.

### 4.4 AI security

Provide a dedicated subsection: AI trust model; proposal vs action authority; tool authorization; instruction/context separation and untrusted information; knowledge integrity and scope; information disclosure; bounded task/resource governance; output validation; human approval; failure handling; threat categories and defensive controls; AI-specific assurance evidence.

Describe defensive security properties and approved scope. Include trust and authority diagrams and case-neutral prohibited-effect descriptions, not procedures for intrusion, bypass or attack reproduction.

### 4.5 Cross-cutting assurance

Provide privacy/consent, audit/accountability, reliability/continuity and evidence entry pages connecting the security, governance and AI concepts to flows and engineering mechanisms. Represent equity, clinical validity, human review, deployed qualification and release authority as distinct evidence dimensions, not generalized claims.

## 5. Engineering — technical inventory

### 5.1 Technology landscape and product catalogue

Every significant product/technology receives its own page, linked to the components and concepts it supports. Initial inventory to reconcile with exact manifests and evidence:

| Area | Individual pages |
|---|---|
| Frontend | React, TypeScript |
| Backend | Python, FastAPI |
| Persistence | PostgreSQL |
| Human identity | Keycloak, OpenID Connect |
| Workload trust | SPIFFE, SPIRE, mutual TLS |
| Service communication | Envoy |
| Policy | Open Policy Agent, Rego |
| AI workflow | LangGraph |
| Local inference | LM Studio |
| Selected model | Qwen |
| Containers and orchestration | Docker, Kubernetes |
| Development and delivery | Git, GitHub, GitHub Actions |
| Browser verification | Playwright |

Inventory additional architecturally significant libraries, model artifacts and platform products when supported by the repository evidence; label selections, actual bindings, evaluated alternatives and unknowns. Do not infer deployment from a dependency manifest. Explain portal-specific technologies separately from demo runtime products if included.

Standard product page:

1. What it is and which architectural concern it addresses.
2. Selection rationale and considered alternatives.
3. Placement in the system and integration responsibilities (with diagram).
4. Data/authority boundaries and defensive security role.
5. Operational characteristics, availability/maintenance and recovery.
6. Exact version/artifact only when evidenced, and scope of that evidence.
7. Verification, limitations and unresolved decisions.
8. Official product documentation and pinned project references.

Use first-party product documentation for technical explanations and project sources for actual CARE-Link bindings. Record reviewed version/date separately from runtime version. Link product pages from the technology landscape and all relevant components.

### 5.2 Low-level design reference

| Page family | Technical coverage |
|---|---|
| Module and dependency architecture | Software packages, service ownership and build boundaries |
| Interface design and operation catalogue | Contract semantics, operation purpose, owners, typed information and errors |
| Event model | Event responsibilities, state and delivery semantics |
| State machines | Actor, referral, task, lifecycle and recovery states |
| Physical data model | Logical/physical entity relationships, data ownership, persistence constraints |
| Transaction design | Consistency, concurrency and attributable audit properties |
| Error model | Failure and uncertainty outcomes |
| Configuration and release binding | Typed configuration, versioned artifact relationships |
| Platform engineering | Container, host, deployment, operational responsibility |
| Recovery design | Protected recovery and continuity properties |
| Verification design | Test families, traceability, evidence scope |
| Technical decisions | Design rationale, alternatives, accepted scope and supersession |

Read existing demo LLD 00–14 and 18, machine-readable contracts, control register, storage model, traceability, state machines and implementation. Provide substantive explanation and diagrammatic views without rewriting the normative application LLD. For private details, link authorized readers to their source reference rather than embedding restricted operational material in the public artifact.

## 6. Interactive diagram system

| Diagram | Subject |
|---|---|
| C4 context / container / component | Actors, systems, logical containers and component responsibilities |
| Integration and deployment | Contract ownership, platform and separate host functions |
| Sequence | Human/service interactions and alternative paths |
| Data flow | Information classes, direction, ownership and transformations |
| Entity relationship | Data model relationships (appropriate reviewed detail) |
| State | Lifecycle states and transitions |
| Trust boundary | Defensive trust and isolation relationships |
| Authority | Proposal, human, deterministic decisions and enforcement |
| Technology binding | Product-to-component relationships |

Use reviewed static SVG/Mermaid designs and interactive semantic HTML/SVG viewers. Define layout and diagrams from linked records rather than manually duplicating labels across diagrams. The existing button-only architecture explorer is the overview baseline, not the target.

Interaction: select component to open its page; inspect relationships; zoom/pan/reset; fullscreen/expanded viewer; highlight actor workflow or data flow; show an optional security/governance overlay; display technology bindings and linked evidence; download reviewed SVG where appropriate. On mobile, provide a dedicated expandable viewer with touch and keyboard-accessible controls, not unreadably shrunk diagrams. Provide text/table alternatives and visible source/evidence status without requiring JavaScript. Keep all diagram rendering local; no external layout service or demo integration.

Diagram design: consistent node shapes and icons, labeled directed edges and trust-boundary legend; readable hierarchy, whitespace, restrained colors with redundant text labels; no reliance on hue alone. Each diagram declares view type, design/realization scope, revision and related pages; different views need not display every dependency at once.

## 7. Structured content and repository layout

Extend the current layout, retaining separation of planning, reader content, logic and validation.

```text
src/
  content/docs/
    projects/care-link/           # model reference leaves
    projects/care-link-demo/      # demo reference leaves
    architecture/
      subsystems/
      data/
      flows/
      deployment/
    security/
    governance/
    ai-agents/
      concepts/
      security/
    engineering/
      technologies/
      modules/
      interfaces/
      data-model/
      state-machines/
    references/
  data/
    architectures/
    components/
    data-flows/
    technologies/
    concepts/
    traceability/
  assets/diagrams/
  components/
    diagrams/
    explorers/
    references/
  lib/
validation/
  checks/
  tests/
  evidence/
```

Folder paths are intended expansion areas; preserve existing public routes and avoid duplicate slugs during index/leaf migration. Use canonical IDs and references between topic, requirement, component, flow, product, control and evidence. Extend the existing structured catalogue incrementally: add concept records, diagram/view records, directed semantic edges, control records and trace mappings. The same component record links architecture, product, diagram and flow pages; source IDs link to pinned claims. Keep rendering and interaction separate from content.

```mermaid
flowchart LR
    R[Requirement] --> C[Concept]
    C --> A[Architecture component]
    A --> T[Technology product]
    A --> F[Data flow]
    F --> P[Control]
    P --> E[Verification evidence]
```

Standard page: summary, scope and status; technical explanation; visual view/legend; responsibilities and relationships; key concepts or data/authority concerns; failure/continuity; actual bindings and qualification; related pages; source references. Long topics use subpages rather than excessively large articles.

## 8. Source authority and verification

| Domain | Source family |
|---|---|
| Governed model | care-link/model, docs/source, decisions, generated/diagrams and traceability, evidence |
| Demo requirements | care-link-demo/doc/REQ and documented scope dispositions |
| HLD | doc/HLD/01–11 and design decisions |
| LLD | existing doc/LLD/00–14,18; machine-readable contracts, storage, controls and traceability |
| AI | doc/decisions/2026-11-20-agentic-workflows-and-clinical-rag.md and 2026-11-20-qwen-lm-studio-integration.md; LLD18 and IMP06 evidence |
| Realized software | apps, services, packages, host, dependency manifests, tests |
| Platform | deploy, config, scoped operational and qualification records |
| Integrated evidence | doc/IMP slice handoffs/ledgers, including final IMP10 closure; runbooks |
| Product explanations | Official vendor/project documentation (version/date reviewed) |

Read-only source inventory; pin tracked source revisions, reconcile later explicit decisions with historical descriptions, and ensure each technical claim and diagram is linked to authoritative evidence. Separate applicability, design status, realization, evidence and release/admission status. Only selected approved audience content enters the static build and search index.

Acceptance of expansion: inventory coverage (no omitted significant product/concept/flow without explanation), substantive page content and cross-links; consistent diagram/record identity and evidence references; resolved navigation and fragment links; keyboard/touch/zoom/mobile diagram tests and noninteractive alternatives; build, search, accessibility and artifact scope checks. Do not claim complete application verification merely from documentation tests.

## 9. Delivery

Implementation evidence: [technical expansion local candidate](../validation/evidence/technical-expansion.md). The recorded inventory exceeds the initial planning estimate because the reviewed technology and concept inventories included additional architecturally significant tools and standards.

Detailed slices DOC-IMP-09–17 are defined in the [implementation plan](IMPLEMENTATION-PLAN.md#8-technical-reference-expansion). DOC-IMP-09 inventories evidence and designs the expanded navigation; DOC-IMP-10–15 populate detailed technical sections; DOC-IMP-16 implements shared interactive diagram capabilities; DOC-IMP-17 integrates and verifies. Deliver incremental readable pages and source-grounded static views while the reusable viewer evolves. Preserve the existing portal; no publication or upstream change is implied by incorporating this design.
