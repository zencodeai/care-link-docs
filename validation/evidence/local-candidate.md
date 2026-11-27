# Local documentation candidate 0.1.0

Date: 2026-11-27. This record concerns the documentation application only; it is not a CARE-Link Demo validation or a publication approval.

## Candidate scope

- 16 indexed documentation pages and a 404 page with six audience destinations.
- 13 role records, 6 feature records, 6 workflow records, 9 architectural components, and 6 manual validation scenarios.
- Responsive Starlight navigation, search, selective React interactivity, local report state and JSON export.
- Source revisions and exact tracked source paths recorded in [source-manifest.json](source-manifest.json); all 14 paths were checked against their pinned Git objects.
- Node 22.14.0, pnpm 10.20.0, Astro 5.18.0, Starlight 0.36.3, React 19.2.0 and checked-in lock. Astro 5 selected for compatibility with the existing Node runtime. The initial scope does not involve a server-side application.

## Remaining scope

Publication audience/visibility and GitHub Pages eligibility are unverified. No live deployment, independent human accessibility review, clinical qualification, real mobile-device validation or new demo workflow execution has been performed. Manual scenario observations remain the responsibility of the authorized validator. The content catalogue is an initial curated overview rather than an exhaustive operation-by-operation copy of the upstream specifications; source-level drill-down is limited to the cited references. Check exact source decisions and implementation evidence before using a changed candidate.

Current status: DOC-IMP-01 through DOC-IMP-06 have initial implementations; DOC-IMP-07 local verification is recorded below. DOC-IMP-08 not executed; manually dispatched Pages workflow is prepared.

## Final verification (actual care-link-docs checkout)

| Check | Result |
|---|---|
| Locked dependency installation | Passed; 503 packages installed from the verified local store. |
| Astro/TypeScript and content reference checks | Passed; 0 errors, 0 warnings; content IDs and references consistent. |
| State/report unit tests | 3 passed. |
| Static production build | Passed; 17 HTML pages (16 indexed documentation pages + custom 404). |
| Artifact checks | Passed; internal links and fragment anchors, project base, search index, and separation of design/validation directories. |
| Browser test suite | 25 passed across desktop Chromium, Firefox, WebKit and emulated mobile Chromium/WebKit. |
| WCAG-oriented automated checks | No violations reported on the tested landing, features, validation and architecture routes, including dark-theme validation. Not an independent accessibility certification. |
| Responsive layout | All primary routes verified without unintended horizontal document overflow at tested viewports; desktop/mobile screenshots visually inspected. |
| Static fallback | Architectural component reference remained readable with JavaScript disabled. |

The initial cross-engine route sweep treated an HTTP 304 cached response as a failed response. The test now accepts a valid 304 and separately verifies visible page content; the final full 25-test run passed. The custom 404 uses Starlight's special route; Astro emits a route-priority warning for the corresponding generic slug, while the intended 404 artifact and its links pass verification. Actual network/accessibility performance and real-device checks remain unmeasured.

Generated screenshots and transient test output are ignored rather than committed; reproduce via the browser suite. No GitHub publication, commit or push was performed.

### Filter alignment regression — 2026-11-27

Corrected Starlight Markdown sibling spacing within the shared audience/role filter grid. Equal label and control alignment on desktop and consistent stacking on mobile are now explicitly checked on Features and Usage Workflows. Production rebuild, content and artifact checks passed; all 30 browser tests passed across the five desktop/mobile projects. Tests used a separate local preview port, leaving the running reader preview untouched.
