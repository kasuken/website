## Short Summary

Presented by Jacob Estrin from CyberCX (an Accenture company) at Microsoft Ignite 2026, session BRKSP626 explores how security operations centers (SOCs) must evolve from reactive models to adaptive defense using AI to counter agentic threats. The session highlights how shrinking time-to-exploit windows require automating tier-1 triage and adopting pre-tuned security agents like Microsoft Perception. Real-world case studies from a North American utility and Freeport-McMoRan demonstrate significant operational efficiency gains through AI integration.

## Key Takeaways

- Demonstrated agentic threat speed: An internal lab test using an agentic harness achieved initial user access in 3.5 minutes and root access in 10 minutes (dropping to 2 minutes on a second run), illustrating that attackers are operating at machine speed.
- North American public utility case study: A 4-week proof of concept on tier-1 triage reduced alert review time from 32-41 minutes down to 2 minutes, automating 7 out of 10 triage steps and reducing annualized effort by 4,500 hours.
- Freeport-McMoRan case study: The Arizona-based mining and gas company leveraged an adoption roadmap targeting approximately 30% operational efficiency through automation, process improvement, and incremental AI integration in their SOC.
- Pre-tuned off-the-shelf agents (Microsoft Perception): Shifting from custom-built agents to pre-tuned solutions like Perception embeds historical Microsoft cyber intelligence and pre-built orchestration, enabling organizations to realize value much faster without massive custom engineering.
- Agent guardrails and safety controls: Deploying AI security agents inside containerized sandbox environments with automated kill switches, tripwires, least-privilege identities, and human-in-the-loop approval gates for high-impact actions (such as disabling user accounts).
- Evolving SOC analyst roles: Transitioning analysts from manual, repetitive 'eyes-on-glass' alert triage to orchestration roles where they manage teams of security agents, supported by foundational data log hygiene, toolset simplification, and deterministic SOAR playbooks for standard tasks like blocking bad hashes.
- Integrating VulnOps and measurement: Combining vulnerability management with DevSecOps using Microsoft green agents and Intune integration to automate backlog grooming and PR creation, while validating posture improvements through recurring purple team exercises every six months.
