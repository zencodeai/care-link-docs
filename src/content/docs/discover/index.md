---
title: Introduction
description: The community inspiration, purpose and guiding principles behind CARE-Link.
---
When someone is experiencing a mental health or substance use crisis, finding the right help can be especially difficult. They may be unsure which services are available, how to explain what they need, or what will happen after they reach out. Family members, friends and other caregivers may also need guidance, while frontline workers must coordinate support across organizations and service boundaries.

**CARE-Link explores how technology could make that journey easier to navigate, more connected and more accountable — while keeping people, not technology, at the centre of care.**

## Our inspiration: community-led crisis response in Ottawa

CARE-Link draws inspiration from community-led efforts in Ottawa to improve how people experiencing mental health or substance use crises can access compassionate, appropriate support.

These approaches recognize the importance of listening to people with lived and living experience, involving caregivers and frontline service providers, and understanding the different needs of the communities they serve. They emphasize accessible, culturally responsive care and alternatives to police-led crisis responses.

They also recognize that effective support extends beyond the immediate crisis. Helping people navigate available resources, make informed choices and connect with human support can contribute to better continuity of care.

CARE-Link is an independent exploration of how digital tools might support these principles, complementing community-based and human-led services rather than replacing them.

## Why CARE-Link?

Effective support depends on more than locating a phone number or presenting a list of services. People need to be understood, have meaningful choices, and receive appropriate assistance without unnecessarily losing control of their information or repeating their story.

CARE-Link investigates how a digital service could support four interconnected needs:

| Need | CARE-Link's design objective |
|---|---|
| Being heard | Help people and caregivers express needs, share preferences and correct misunderstandings. |
| Finding appropriate support | Help authorized actors identify relevant service options and understand their availability and limitations. |
| Connecting with people | Support human involvement and consent-based handoffs, rather than leaving someone with an automated conversation alone. |
| Maintaining continuity | Keep information, decisions and follow-up understandable and attributable across authorized interactions. |

These are design objectives, not claims that CARE-Link has improved real-world outcomes.

## Human-centred principles

- **Dignity and choice.** Respect the individual as an active participant, rather than reducing them to a risk label or a case record.
- **Community and caregiver involvement.** Recognize the contributions of trusted people and service workers while preserving the individual's privacy and consent.
- **Equity and inclusion.** Design toward approachable language, accessibility, cultural responsiveness and awareness of unequal access to services. These aspirations require evaluation with appropriate communities.
- **Human authority.** AI can help organize information and prepare suggestions, but must not take over clinical decisions, consent or consequential service actions.
- **Trust and accountability.** Explain decisions, define who may act, preserve relevant evidence and ensure that failures or uncertainty remain visible.

## Imagine a supported journey

In a fictional demonstration, a participant describes their needs and asks for human support. An authorized worker reviews the available context, discusses suitable options, and may use AI to prepare an editable summary. The participant is able to review what information would be shared before a permitted referral to a simulated service. The worker retains responsibility for their decisions, and the receiving role records what actually happened.

The purpose of the example is to show how distinct contributions can fit together: the participant's voice, human judgment, consent, service coordination and bounded assistance.

Explore the [role and feature catalogue](../features/) or the [usage workflows](../use/) to see how this concept is represented in the demo.

## Two complementary projects

| Project | Purpose |
|---|---|
| **CARE-Link** | The governed system model: principles, requirements, architecture and rules describing how such a service could be designed. |
| **CARE-Link Demo** | An independent Ottawa-based engineering demonstrator using fictional people, synthetic scenarios and simulated services to examine selected workflows and technical controls. |

The demonstration makes ideas tangible and provides an environment for engineering verification. It does not represent a deployed crisis service. See [how the two projects relate](projects/) and the [evidence guide](../references/) for the distinction between intended design, implementation and qualification.

## What can be demonstrated?

- Participant-led intake and attributed observations.
- Human requests, assigned worker handoffs and service choice.
- Consent-scoped referrals, plans and follow-up.
- Role-scoped AI assistance, audit and oversight.
- Independent fallback and controlled failure behavior.

These describe the service model and synthetic demonstration scope; availability and qualification vary by candidate and feature.

## What is deliberately outside scope?

The demonstrator does not handle real crisis cases, perform clinical triage or treatment, dispatch emergency services, or integrate with police. It is not approved for real-user or clinical deployment. The documentation portal itself does not connect to the demo or grant accounts.

## Where next?

- [Compare the two projects](projects/)
- [Explore the actors and features](../features/)
- [Follow usage workflows](../use/)
- [Read the architecture](../architecture/)
