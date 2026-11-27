# Extended technical reference — local candidate

Date: 2026-11-27. Scope: CARE-Link Docs only; no upstream changes or demo deployment.

## Implemented inventory

| Area | Dedicated articles |
|---|---:|
| CARE-Link model reference | 10 |
| Architecture views | 8 |
| Subsystems | 14 |
| Data flows | 18 |
| Security concepts | 10 |
| Governance concepts | 11 |
| AI and agentic concepts | 12 |
| AI security | 9 |
| Cross-cutting assurance | 3 |
| Technology products and standards | 34 |
| Low-level engineering | 12 |
| Traceability | 1 |
| Total | 142 |

Ten group index pages and sixteen existing documentation routes produce 168 indexed pages plus a custom 404. Each topic has a canonical stable route, status, source IDs and related reference links; subsections are collapsible. The inventory includes architecturally significant products and additional direct toolchain/contract concerns, not every transitive package. Related concepts with shared responsibilities are deliberately grouped rather than duplicating pages.

65 semantic diagram definitions cover context, logical/software, functional, integration, deployment, trust, authority, data ownership, conceptual ER, state and sequence views, plus product bindings. The shared SVG/HTML viewer supports node inspection and links, relationship or step highlighting, trust colors, pan/zoom, fit/reset, expanded modal view, downloadable SVG and accessible static text alternatives. Views are explanatory and distinguish design from actual deployment; they do not document private operational addresses or attack replication.

The engineering pages additionally expose searchable semantic indexes for 206 design operation identifiers, 78 storage records and 10 state machines, with contract models, owner/producer/consumer, data-class/type counts and state transitions. They intentionally omit private endpoint paths, raw grant/guard settings, credentials and data values.

267 traceability entries are curated from the pinned LLD/source requirements, model invariants, control register and element mappings. The explorer reports the design scope, not current test or release conformance.

## Source provenance

75 exact tracked source paths checked at the pinned CARE-Link and CARE-Link Demo revisions; see [source manifest](source-manifest.json). The public site includes source titles, stable IDs and reviewed revision information, not an automatic publication of private source files. Official product documentation links describe product concepts, not installed versions. Exact source pins are stated only when evidenced. Later November 20 model/workflow decisions and final G-10 handoff are distinguished from historical choices. No sibling repository was modified.

## Verification

The expanded static build and technical inventory/reference checks are exercised by the portal's verification workflow.

| Check | Observed result |
|---|---|
| TypeScript/Astro checks | Passed; 18 checked files, 0 errors, 0 warnings. |
| Structured content and technical inventory | Passed; 142 topics, 65 diagrams, 267 trace entries, 206 operation records, 78 storage records and 10 state machines. |
| Existing state/report unit tests | 3 passed. |
| Pinned source paths | All 75 resolve at the recorded commits. |
| Static production build | 169 HTML artifacts; 168 indexed pages plus 404. |
| Artifact verification | All intended topic routes, internal links, fragment anchors and search index resolve; design and validation directories remain unpublished. |
| Browser regression | 55 passed across desktop Chromium, Firefox, WebKit and emulated mobile Chromium/WebKit. |
| Technical interaction and accessibility | Tested diagram navigation, zoom/fit/reset, expansion, relationship/step highlighting, SVG downloads, text fallback, catalogue and registry filters, search and trace links. Automated WCAG-oriented checks passed on tested technical routes; mobile overflow and keyboard-focusable flow-table scrolling checked. |

Early test iterations identified hydration ordering, a wide flow-table accessibility issue, and test-locator ambiguity. These were corrected before the full passing regression. The logical graph was visually reviewed, relaid to prevent overlapping relationship labels, and fitted diagrams are centered. Screenshots remain reproducible in ignored test-results.

## Residual scope

No external publication or GitHub Pages setting change; visibility and publication eligibility remain unconfirmed. The portal is an explanatory technical reference, not the normative application HLD/LLD, live topology, raw contract dump, independent assessment of the source design, or clinical certification. Real-device/screen-reader and human usability review, measured network performance, and live demo scenario rehearsal are not part of this documentation implementation. The source manifest preserves exact references for further approved examination.
