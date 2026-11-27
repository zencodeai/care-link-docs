---
title: CARE-Link Demo
description: Technical overview of the independent synthetic demonstrator.
---
CARE-Link Demo translates selected model concepts into an actor-led synthetic engineering demonstration. Local requirements and scoped design decisions determine how the implementation behaves. The demo does not alter the upstream model.

## Implementation snapshot

- Separate role-specific web interfaces, identity and scoped human sessions.
- Deterministic service coordination, policy checks, persistence and audit.
- Simulated referral receiving services, plan sharing, rights and isolated training/replay.
- A bounded worker-summary function with local model integration; manual service remains distinct.
- Independent minimal-information fallback and qualified recovery mechanisms.

The IMP-10 handoff records G-10 as **automated qualified** for the final protected synthetic candidate. Its scoped deployed warm and controlled error rounds are not a broad production, clinical or human-usability approval. True cold-start measurements were waived for that qualification; human usability, language, visual and screen-reader review remained deferred. Earlier README descriptions refer to narrower historical stages and must not override the final dated handoff.

## System decomposition

Read the [system architecture](../../architecture/) for a navigable multi-view diagram; the [subsystem reference](../../architecture/subsystems/) maps logical responsibilities to actual service and host packages. The [data-flow catalogue](../../architecture/flows/) traces each actor and service interaction, including authorization, referral, audit, AI preparation and recovery.

The [deployment view](../../architecture/views/deployment/) distinguishes local container and host responsibilities from protected qualification. The [technical reference traceability explorer](../../references/traceability/) connects source requirements, local mappings, invariants and controls to the relevant mechanisms.

## Technical reading paths

[Architecture](../../architecture/) · [Security](../../security/) · [Governance](../../governance/) · [AI and agents](../../ai-agents/) · [Engineering](../../engineering/)

Sources D2, D4–D10 in the [ledger](../../references/#source-ledger).
