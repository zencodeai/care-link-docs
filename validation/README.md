# Portal validation

This directory verifies the documentation portal, its content and its publication artifact. It does not grant admission to CARE-Link Demo or validate clinical readiness.

| Directory | Purpose |
|---|---|
| checks/ | Schema, reference integrity, source drift, link and public artifact checks. |
| tests/ | Unit, integration, responsive browser and accessibility tests. |
| evidence/ | Reviewed source manifest, release verification summaries and documented limitations. |

Human-readable usage and manual validation instructions belong in src/content/docs/; synthetic scenario definitions belong in src/data/. Their interactive runner belongs in src/components/ and src/lib/. Tests of that runner and evidence of the documentation build belong here.

Keep generated transient test output out of version control once tooling is added. Retain only curated, non-sensitive evidence; do not publish this directory or copy raw upstream logs into the site. See [the implementation plan](../design/IMPLEMENTATION-PLAN.md) for planned verification.
