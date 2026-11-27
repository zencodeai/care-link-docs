---
title: Generative AI and agents
description: Bounded AI assistance, integration and security.
---
CARE-Link Demo uses AI to help human actors prepare work, rather than to make consequential decisions. The current documented local direction replaces older Gemma choices with Qwen3.8-27B through LM Studio and bounded LangGraph orchestration.

## A worker-summary journey

1. An authorized worker opts into preparation for a current assigned synthetic session.
2. The deterministic core admits a scoped task.
3. Bounded runtime and model integration use permitted context and role-scoped knowledge.
4. The system returns a labeled, attributable unsent proposal or an explicit unavailable state.
5. The worker reviews, edits or rejects the draft and proceeds under human authority.

The initial task-generating function is the narrow worker summary. Role-scoped knowledge lookup does not imply general client-visible clinical generation, autonomous referral dispatch or supervisor reassignment.

## Detailed AI and agentic reference

Explore the [AI and agentic concepts catalogue](concepts/) for [generative AI fundamentals](concepts/generative-ai/), [role assistance](concepts/actor-assistance/), [model identity](concepts/model/), [task state](concepts/task-lifecycle/), [broker coordination](concepts/coordination/), [local inference](concepts/inference/), [context](concepts/context/), [structured proposals](concepts/proposals/), [knowledge and RAG](concepts/rag/), [human review](concepts/human-review/) and [performance](concepts/performance/).

The dedicated [AI security reference](security/) covers the trust and threat model, proposal authority, tool and context scope, knowledge integrity, bounded execution, output validation, human approval, and candidate-specific security evidence.

## Agent security and human authority

| Concern | Design principle |
|---|---|
| Authority | Separate actor, session, workload and purpose |
| Tool access | Deterministic checks limit permitted actions |
| Knowledge | Curated, provenance-bearing and scope-filtered sources |
| Generated content | Treat model output as a proposal, not permission |
| Human oversight | Editable review and attributed decision |
| Failure | Manual workflow remains available; uncertainty is explicit |

The model cannot grant consent, change live policy, choose an unauthorized recipient or approve its own work. Local synthetic worker-summary qualification and later integrated candidate evidence are scoped; they do not establish clinical applicability. No prompt or model is claimed to eliminate all risks.

Sources D4, D5, D10, D6. [Worker workflow](../use/#summary) · [Validation](../validate/) · [Governance](../governance/)
