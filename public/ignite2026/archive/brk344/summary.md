## Short Summary

This Microsoft Ignite 2026 session explores how organizations can build, secure, and govern enterprise AI agents across multi-platform environments using Microsoft Agent 365 (A365) and Microsoft Entra. It demonstrates automated lifecycle management, time-limited access packages, and cutting-edge dynamic permissions that provision intent-based access from zero. Furthermore, NVIDIA shares its real-world implementation utilizing OpenShell, SPIFFE SVIDs, credential brokers, and egress proxies to maintain zero standing credentials for agents.

## Key Takeaways

- Agent 365 (A365) Registry & First-Class Identities: Agents created in Copilot Studio, Microsoft Foundry, Salesforce Agentforce, Amazon Bedrock, or via A365 SDK automatically register in Entra with accountable sponsors and owners.
- Automated Lifecycle Workflows & Custom Policies: Lifecycle workflows handle mover/leaver events by reassigning sponsorships to managers, while E7 custom policies allow administrators to set inactivity durations, custom scopes, and automated cleanup rules.
- Access Packages for Digital Teammates: Access packages enable admins to provision time-limited (e.g., 8-hour expiration), approval-governed access for autonomous and assistive digital teammates.
- Dynamic Permissions & Intent-Based Access (Limited Preview): Launched in preview (aka.ms/dynamic permissions preview), dynamic permissions evaluate human intent and admin policies to assign least-privileged, temporary access from zero without manual pre-configuration.
- ID JAG & SaaS Auto-Remediation: ID JAG (Identity Juggling) translates human-driven intent into agent tokens, while dynamic permission remediation scans SaaS applications like Snowflake to automatically mitigate over-permission and segregation-of-duty risks.
- NVIDIA's OpenShell & Zero-Standing-Credential Architecture: NVIDIA demonstrated its digital twin agents running in OpenShell sandboxes using short-lived SPIFFE SVID workload identities, credential brokers, and egress proxies to prevent runtime token exfiltration.
