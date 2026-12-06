## Short Summary

Microsoft Ignite 2026 session THRSP1112 explored how enterprises can build reliable agentic workflows by combining Microsoft Agent 365 for identity, access, and governance with n8n for flexible orchestration. Presenters Anna and Liam demonstrated a live finance use case showcasing an automated vendor invoice approval process that integrates Microsoft Entra app registration, Microsoft Foundry (using GPT-5.6 Sol), and Excel with minimal human-in-the-loop intervention or escalation to a CFO.

## Key Takeaways

- Microsoft Agent 365 provides enterprise identity, access control, and governance through Microsoft Entra, giving agents a secure Microsoft 365 presence and satisfying IT admin requirements.
- n8n serves as the orchestration layer that connects non-deterministic AI agents with deterministic workflows across diverse systems, offering step-by-step visual execution tracking for debugging.
- Microsoft Foundry was used to deploy GPT-5.6 Sol, enabling teams to balance token costs while pairing model intelligence with business logic.
- Modular sub-workflow architecture is utilized to break complex business logic out of a single crowded canvas into manageable sub-workflows.
- Scoped conversation memory must be configured per individual agent to prevent concurrent agents from crossing wires.
- The live demo demonstrated an automated invoice workflow that auto-approves invoices under 10,000 EUR and escalates invoices over 10,000 EUR to the CFO via email and Microsoft Teams.
- Availability distinction: Microsoft Agent 365 is generally available (GA) today, while agents with their own independent identities are in Frontier preview.
