## Short Summary

In session ODSP2152 at Microsoft Ignite 2026, Brett Benson from BDO explores how organizations can secure their AI-enabled workforce and scale Copilot and custom agents safely. The session outlines field data revealing massive shadow agent growth, a three-layer security blueprint using Microsoft Purview, Agent 365, and Entra, and a step-by-step 30-60-90 day implementation plan. Key demonstrations and configurations cover automated data sensitivity labeling, prompt-level DLP enforcement, shadow AI discovery, and agent lifecycle management.

## Key Takeaways

- Agent Sprawl & Field Metrics: Analysis across 75 client tenants (~7,000 agents) revealed that organizations average about two agents per paid M365 Copilot seat, with over 99% sitting outside agent identity governance.
- Three-Layer Security Blueprint: The architecture combines AI surfaces at the top, control planes (Microsoft Purview for data security/DLP and Microsoft Agent 365 for agent governance), and a Zero Trust foundation (Microsoft Entra, Intune, Defender, and Sentinel).
- Automated Data Labeling & Policy Enforcement: Using Microsoft Purview sensitivity labels with encryption and auto-labeling policies (simulated first) protects historical and new files across SharePoint, OneDrive, and Exchange, ensuring Copilot and agents only process data users have rights to view and extract.
- Prompt-Level DLP & Agent Registry: Purview DLP policies prevent Copilot and Copilot Studio agents from processing sensitive content (like Social Security numbers), while the Agent 365 registry tracks every agent, its owner, and approval status.
- Shadow AI Discovery and Endpoint Coaching: Defender for Cloud Apps and Entra Internet Access discover shadow AI usage, while endpoint DLP policies provide coaching (block with business reason override) when sensitive data is pasted into consumer AI sites.
- Budget and Environment Governance: Power Platform admin center controls prevent runaway costs and sprawl by enforcing environment routing out of the default environment, setting per-agent monthly credit limits, and enabling 'Stop Usage' for experimental agents.
- Structured 30-60-90 Day Plan: Organizations are advised to follow a phased rollout: gain visibility and inventory agents in the first 30 days, assign ownership and enable auto-labeling/DLP in 60 days, and enforce endpoint controls, audit retention, and SOC integration by 90 days.
