---
title: Security model
description: Identity, trust, data protection and accountability.
---
The demonstration security architecture is designed to enforce authority before access and effect, not merely to label a UI or prompt. This page explains the **defensive design**, not an operational security test procedure.

| Boundary | Control intent |
|---|---|
| Human identity | Separate authenticated actors, scoped sessions and appropriate assurance |
| Workload identity | Distinct services and least privilege |
| Data authorization | Ownership, assignment, purpose, consent and permitted fields |
| Agent/inference | Proposal-only assistance; no independent business authority |
| Audit | Attributed records of decisions and effects |
| Failure | Restrict unavailable or uncertain authority; preserve appropriate manual/fallback paths |

A role dropdown cannot confer real privileges. A reviewer does not automatically gain conversation access, and a deployer does not inherit business-store access. Consent remains scope-specific and reviewable.

## Detailed security reference

The security architecture is organized around the authority of each boundary, not a checklist of products. Human authentication and workload authentication are separate; current actor, assignment, purpose and consent determine the operation. Deterministic policy evaluation and enforcement constrain the effect, while data custody preserves scoped information and audit.

- [Trust boundaries](concepts/trust-boundaries/) — inspect the trust diagram and responsibilities.
- [Human identity and sessions](concepts/human-identity/) and [authorization](concepts/authorization/) — actor evidence and domain scope.
- [Workload identity](concepts/workload-identity/) and [network isolation](concepts/network-isolation/) — platform assurance.
- [Decision and enforcement points](concepts/enforcement/) — defensive control ownership.
- [Protected persistence](concepts/data-protection/) and [key custody](concepts/key-custody/) — custody and lifecycle.
- [Monitoring and response](concepts/monitoring/) and [security evidence](concepts/verification/) — scope and verification.

[Browse all security concepts](concepts/) · [AI security](../ai-agents/security/) · [Privacy and data rights](../assurance/privacy/)

## Evidence and limitations

Requirements and HLD describe control intent; LLD specifies implementation mechanisms. Scoped tests and integrated qualification address candidate behavior, not universal security or real-world readiness. Reviewers should consult the current evidence and approved access context.

Sources D1, D3, D6, D8, D11. [Governance](../governance/) · [AI security](../ai-agents/) · [Evidence](../references/)
