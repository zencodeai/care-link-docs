# CARE-Link Documentation

An independent, responsive documentation portal for CARE-Link and CARE-Link Demo. The portal describes the two projects; it is not a crisis-support application or an authorization system.

**Status:** version 0.1.0 local static release candidate with extended technical reference. The GitHub repository is public; GitHub Pages publication is authorized for the reviewed documentation artifact. GitHub Pages is configured; the publication workflow deploys reviewed static builds.

## Start here

- [Requirements](design/REQUIREMENTS.md) — audiences, scope and acceptance criteria.
- [Technical design](design/DESIGN.md) — architecture, content model, UI and deployment.
- [Extended technical reference design](design/TECHNICAL-REFERENCE-DESIGN.md) — planned detailed architecture, assurance, engineering, products, concepts and interactive diagrams.
- [Implementation plan](design/IMPLEMENTATION-PLAN.md) — sequenced slices and verification.
- [Validation](validation/README.md) — verification and evidence.
- [Candidate evidence](validation/evidence/local-candidate.md) — initial local checks and remaining qualifications.
- [Technical expansion evidence](validation/evidence/technical-expansion.md) — technical inventory, diagrams, traceability and verification.

## Local development

Use Node 22.14.0, pnpm 10.20.0 and the committed dependency lock. All commands run from the repository root.

```sh
pnpm install --frozen-lockfile
ASTRO_TELEMETRY_DISABLED=1 pnpm dev
```

Open the server's local URL at **http://localhost:4321/care-link-docs/**. For production preview and local search:

```sh
ASTRO_TELEMETRY_DISABLED=1 pnpm build
ASTRO_TELEMETRY_DISABLED=1 pnpm preview
```

The production output is `dist/`; no application or database is required. Starlight builds Pagefind search from the static output. Run verification:

```sh
ASTRO_TELEMETRY_DISABLED=1 pnpm check
pnpm test
python3 validation/checks/artifact.py
pnpm exec playwright install chromium firefox webkit
pnpm test:e2e
```

Run artifact and browser checks after the production build. The browser checks use a temporary preview server.

## Repository map

| Path | Responsibility |
|---|---|
| design/ | Requirements, architecture and implementation planning; not site content. |
| src/content/docs/ | Curated reader-facing Markdown and MDX, grouped by topic. |
| src/data/ | Structured, publication-safe documentation records. |
| src/components/ | Interactive UI components and presentation. |
| src/lib/ | Shared application logic and data utilities. |
| src/styles/ and src/assets/ | Responsive theme and original vector artwork. |
| validation/checks/ | Content, source reference, links and artifact checks. |
| validation/tests/ | Unit, browser and automatic accessibility testing. |
| validation/evidence/ | Curated source provenance and verification evidence; not published wholesale. |
| .github/workflows/ | Verification and manually dispatched Pages publication. |

Source repositories remain read-only. Publish only reviewed synthetic-demo documentation; never include credentials, real case data or restricted material in the public site build. Keep implementation and assurance claims grounded in pinned source evidence.

## GitHub Pages

The public project URL is https://payzensecurity.ca/care-link-docs/. GitHub redirects the default project URL (https://zencodeai.github.io/care-link-docs/) to the organization’s inherited Pages domain. HTTPS is enforced. The repository uses a public GitHub Pages project site with GitHub Actions as its publication source (configuration and initial deployment performed separately). The publish workflow is manually dispatched on main after source verification. Roll back by re-running a reviewed earlier release from the authorized publication process. The live-site status is recorded separately in publication evidence.
