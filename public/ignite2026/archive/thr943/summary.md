## Short Summary

In Microsoft Ignite 2026 session THR943, security architect Jim Bannick presented an interactive tabletop scenario featuring engineering partner Trey Research to address the governance, visibility, and security risks of enterprise AI agents. The session demonstrated how organizations can move beyond basic agent counts to achieve comprehensive observability, accountability, and guardrails. It showcased the capabilities of Microsoft Agent 365 alongside Defender, Entra, and Purview in discovering shadow AI, securing agent access, and containing risks.

## Key Takeaways

- Microsoft Agent 365 was introduced as an observability and management platform for AI agents, bringing management discipline to enterprise agents regarding discovery, governance, security, and business value.
- Microsoft Defender and desktop discoveries successfully surfaced unmanaged local desktop agents (such as local tool 'OpenClaw') and linked installations to user accounts to uncover shadow AI.
- Microsoft Entra ID Governance was leveraged to assign named sponsors to agents and automate ownership handoffs via workflows when owners leave the organization.
- Microsoft Entra Internet Access and conditional access policies enabled security teams to block agent traffic to selected websites and isolate specific tool connectors (such as purchasing/ordering connectors) without disrupting user workflows.
- Microsoft Purview was used to classify data, apply retention and protection policies, and monitor how sensitive customer designs are handled by AI agents to ensure compliance.
- Microsoft Defender aided security investigations by tracking agent security signals, tool call records, and suspicious sign-in activity to detect and analyze potential risks.
- Leaders were advised to follow three foundational practices: make agent use visible, name who is accountable, and apply consistent guardrails starting with a single important workflow.
