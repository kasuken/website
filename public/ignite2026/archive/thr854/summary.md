## Short Summary

Microsoft Ignite 2026 session THR854 demonstrates how security teams can transition from managing known AI agents to discovering and governing Shadow AI using Microsoft Agent 365. The session highlights integrated runtime security, intent-based governance, and risk mitigation workflows through partner integrations with Zenity and Checkpoint, alongside real-world customer perspectives from Lumen Technologies.

## Key Takeaways

- Microsoft Agent 365 Agent Registry & Shadow AI Discovery: Agent 365 provides centralized visibility into known and unknown AI agents, assigning agent identifiers and tracking instances (such as Goose Desktop and Open claw) across local devices and endpoints.
- Granular Remediation & Control Options: Security teams can apply multi-layered controls via Intune and Agent 365, including blocking binaries, restricting network traffic, changing device compliance status, and isolating agents in Microsoft Execution Containers.
- Zenity Intent-Based Runtime Security: Zenity classifies the intent of AI agent sessions and enforces hard runtime boundaries—such as blocking secret access or data exfiltration during production operations—with telemetry feeding directly into Agent 365.
- Checkpoint Agent Behavior Defense: Checkpoint provides runtime supervision via monitor sidecars that evaluate actions against user intent, block harmful commands at the prompt level, and steer misaligned agents back on course.
- Ticketing & Expert Handoff Integrations: Agent 365 integrates with ServiceNow and Azure DevOps, enabling security teams to instantly create investigation cases for risky agent instances right from the dashboard.
- Lumen Technologies Customer Validation: Lumen Technologies highlighted how they leverage Agent 365's lifecycle workflow—from discovery and ownership attribution to contextual evaluation and enforcement—to establish continuous governance loops.
