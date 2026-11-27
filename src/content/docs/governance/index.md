---
title: Governance model
description: Human oversight, policy decisions and release accountability.
---
The service model places consequential action under attributed human and deterministic authority. Governance is an inline runtime concern as well as a development and release concern.

| Decision | Accountable authority |
|---|---|
| Participant choice and sharing | Relevant authorized participant |
| Human support and worker disposition | Assigned human service role |
| Scope and policy evaluation | Deterministic decision and enforcement services |
| AI-generated proposal | Runtime proposes; authorized human reviews |
| Configuration/release changes | Scoped independent reviewers where required |
| Audit/equity observation | Read-only authorized reviewer with limited purpose |

Consent, policy evaluation, review and audit are separate from generated output. A test pass, draft acceptance or recorded review cannot silently authorize a different scope.

## Detailed governance reference

Governance is enforced in the service's decision lifecycle: an attributed request is evaluated within its current domain scope; deterministic policy constrains the effect; human choice or review is recorded separately; an accepted durable transition is associated with canonical audit. Governance of application changes and artifact activation is a distinct lifecycle.

| Concern | Reference |
|---|---|
| Authority and realtime decision | [Human authority](concepts/human-authority/), [realtime governance](concepts/realtime/), [policy decisions](concepts/policy-decisions/) |
| Individual choices | [Consent governance](concepts/consent-governance/), [scoped approvals](concepts/approvals/) |
| Controlled change | [Change classification](concepts/change-classification/), [artifact governance](concepts/artifact-governance/), [release governance](concepts/release-governance/) |
| Evidence and oversight | [Knowledge governance](concepts/knowledge-governance/), [audit and accountability](concepts/audit-accountability/), [equity and accessibility](concepts/equity/) |

[Browse all governance concepts](concepts/) · [Authority and enforcement diagram](concepts/human-authority/)

## Development versus runtime

Design decisions, source changes, candidate qualification and publication are separate recorded events. The integrated demo's automated qualification is scoped to synthetic conditions; deferred human review remains visible. Operational authority and review decisions remain distinct from the documentation portal.

Sources D1, D3, D6, D11. [Security](../security/) · [AI assistance](../ai-agents/) · [Evidence](../references/)
