## Short Summary

In Microsoft Ignite 2026 session THR994, speaker Sasha explores how organizations can securely deploy and govern enterprise AI agents using Microsoft's integrated security and identity stack. Through a demonstration featuring a Contoso HR agent, the session illustrates how Microsoft Entra, Microsoft Purview, Microsoft Defender, and Copilot Studio work together to maintain visibility, prevent oversharing, and govern agent behavior. Attendees learn essential security practices for separating user and agent identities, enforcing conditional access, and monitoring agent posture before scaling AI workforces across the enterprise.

## Key Takeaways

- Agent Identity Management with Microsoft Entra: AI agents receive dedicated Entra agent IDs, sign-in logs, and accountable human 'sponsors' to manage their lifecycle independently from human users.
- Data Governance & Oversharing Prevention with Microsoft Purview: Purview's Data Security Posture Management (DSPM) for apps and agents, Activity Explorer, and DLP policies prevent copilots from surfacing overshared confidential files (such as salary bands) to unauthorized contexts.
- Threat Protection & Advanced Hunting with Microsoft Defender: Microsoft Defender delivers agent protection, risk insights, attack surface visibility, and advanced threat hunting tables (such as agents_info) to investigate posture and correlate agent interactions with security alerts.
- Centralized Agent Inventory via Agent 365: The Microsoft 365 admin center features Agent 365, providing IT administrators with a centralized list of all enterprise agents, their connected channels, instruction details, environment properties, and tool permissions.
- Conditional Access and Entitlement Management: Entra conditional access policies can specifically target agent identities instead of only users and groups, while entitlement management packages allow time-bounding the content agents can access.
- Copilot Studio Guardrails & Authentication: Copilot Studio enables precise configuration of agent instructions, SharePoint knowledge bases, tools, and Microsoft Entra authentication across Microsoft Teams, SharePoint, Power Apps, and Microsoft 365 Copilot.
