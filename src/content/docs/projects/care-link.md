---
title: CARE-Link system model
description: The governed model, authority graph and assurance layers.
---
CARE-Link is a model-first Phase One control-plane prototype. The model is authoritative; generated diagrams, tests and traceability views derive from it. It is not an implemented clinical service.

## Model structure

| Layer | Responsibility |
|---|---|
| Source FRS, SAD and HLD | Upstream requirements and architecture |
| Requirements and invariants | Stable requirements and explicit safety floor |
| Elements and contracts | Logical responsibilities and allowed interfaces |
| Data and policies | Classification, purpose and decision definitions |
| Bindings | Technology-aware choices separated from the logical model |
| Decisions and evidence | Scoped decisions, question dispositions and assurance records |
| Generated views | Consistency, traceability and model-predicate checks |

The authority type system distinguishes proposers, human authorities, deterministic decision and enforcement points, sourced truth, fallback, control and observers. Its validation is a model constraint rather than proof of a deployed control.

## Detailed model reference

The [model reference catalogue](model/) breaks the governed representation into [requirements and elements](model/requirements-elements/), [authority types](model/authority/), [planes and zones](model/planes-zones/), [invariants](model/invariants/), [policy](model/policy-model/), [data classification](model/data-classification/), [technology bindings](model/bindings/), [validation](model/validation/) and [assurance](model/assurance/). Each page distinguishes intended architecture from implementation and environment evidence.

## Assurance layers

The current model gate concerns model validity, generated fixtures and consistency. Implementation and deployed-environment assurance are different evidence layers. The release ceiling described at the reviewed model revision is **demo model only**.

Sources M1–M2 in the [ledger](../../references/#source-ledger). For the independent engineering project, see [CARE-Link Demo](../care-link-demo/).
