---
title: Low-level design
description: Modules, contracts, data and runtime design references.
---
The existing CARE-Link Demo LLD translates requirements and HLD responsibilities into implementation-ready mechanisms. This portal summarizes the design without rewriting or restoring historical design material. Actual code and current decisions must be checked against it.

| Design area | Existing LLD topic | Implementation family |
|---|---|---|
| Boundaries | Modules and build responsibilities | Web, core, identity, data, runtime, inference, simulators |
| Contracts | Operations, typed wire shapes, errors, state machines | Shared contracts and domain packages |
| Data | Storage, transactions, sharing, audit and lifecycle | Data service and migrations |
| Actor behavior | UI states and consented handoffs | Role-bound web interfaces and service operations |
| Agent runtime | Bounded preparation, local inference and knowledge | Runtime, inference, knowledge and coordinator |
| Enforcement | Identity, workload trust and runtime governance | Identity, policy and controlled service boundaries |
| Operations | Configuration, simulators, continuity and recovery | Deploy, host, tools and candidate verification |

The existing LLD index lists OpenAPI, contract definitions, state-machine records, storage dictionary, control register and verification trace. The later November 20 AI decision and LLD18 supersede older model choices and specify narrower knowledge/workflow scope. A matching specification is design evidence; a test is candidate-specific evidence.

Source D8 and D4 in the [ledger](../../references/#source-ledger). [Technology bindings](../) · [System architecture](../../architecture/)

## Explore the detailed LLD reference

- [Module architecture and build boundaries](./modules/): Implementation packages map logical responsibilities to source-level ownership.
- [Interface contracts and operation catalogue](./interfaces/): Contracts define what information and responsibility cross a component boundary.
- [Events and reliable work intent](./events/): Event semantics distinguish accepted local transitions from downstream observations.
- [State-machine reference](./state-machines/): Explicit state transitions make pending, final, unavailable and uncertain outcomes visible.
- [Physical data model and entity relationships](./data-model/): A data dictionary maps logical ownership into explicit persistence records and constraints.
- [Consistency and transactions](./transactions/): Transaction design connects state change, audit, work intent and current authority.
- [Error and uncertainty model](./errors/): Errors are typed outcomes with different authority and service consequences.
- [Typed configuration and release bindings](./configuration/): Configuration defines compatible artifact identities, scope and operational behavior.
- [Platform engineering](./platform/): Deployment engineering maps container and host responsibilities to scoped operations.
- [Backup, recovery and serving design](./recovery/): Restore involves data compatibility and preservation of current governing state.
- [Verification and traceability design](./verification/): Evidence is structured by design, implementation, environment and human review.
- [Technical decisions and supersession](./decisions/): A documented decision binds rationale, alternatives, scope and remaining evidence.
