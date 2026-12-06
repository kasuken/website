## Short Summary

At Microsoft Ignite 2026, the Entra product team presented session BRK343, highlighting how organizations must strengthen identity foundations and secure access for both human users and AI agents. The session featured live demonstrations of high-assurance verifiable credentials, Conditional Access policy plans, PIM integration for Azure VMs, and Global Secure Access (GSA) Model Context Protocol (MCP) firewalls. Speakers also showcased new automation workflows for agents and previewed the integration of Perception into the Entra Admin Center.

## Key Takeaways

- Passkeys are now the default for every new account in Entra, and organizations can enforce high-assurance real-time face check verification against government-issued IDs for sensitive events like joining Teams meetings.
- Conditional Access policy plans simplify complex policy management by letting admins define common policy intents once and apply pre-built templates or granular rules across identities.
- Entra discovers over 60 endpoint agent types via Microsoft Defender and Global Secure Access, while supporting cross-cloud connected platforms (AWS, GCP) via API federation and OAuth without requiring developer code changes.
- Entra extends automated lifecycle workflows, human sponsorship verification, and access packages to autonomous agents and digital teammates, automatically disabling or deleting abandoned agent identities.
- Global Secure Access (GSA) introduces MCP firewall policies with TLS inspection, allowing admins to govern local and cloud agent interactions with Model Context Protocol servers by permitting or blocking specific methods (like read vs. write).
- The Model Context Protocol (MCP) Server for IT admins is generally available on Microsoft Graph, empowering external AI agents (like ChatGPT) to execute admin tasks (such as configuring SAML SSO) with mandatory human approval checkpoints.
- Perception security playbooks and upcoming Entra Admin Center integrations help practitioners automatically triage expiring app certificates, ownership gaps, and credential phishing risks in real time.
