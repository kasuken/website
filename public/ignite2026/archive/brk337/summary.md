## Short Summary

Microsoft Ignite 2026 session BRK337 introduced Project Perception, a new agentic defense system designed to continuously discover, investigate, and remediate evolving AI agent risks at machine speed. The session showcased live demonstrations of Microsoft's new multi-layer cybersecurity stack—integrating Microsoft Entra, Defender, Purview, and Global Secure Access (GSA)—to dynamically enforce just-in-time access, sandbox local coding agents via Microsoft Execution Containers (MXC), and automatically block runtime threats like prompt injection across both Microsoft and third-party agents.

## Key Takeaways

- Project Perception became generally available (GA) at Ignite 2026 as an agentic defense system featuring red, blue, and green AI security agents to simulate attacks, triage alerts, and remediate risks.
- The context engine unifies 160 trillion daily signals across Microsoft Entra, Defender, Purview, and Global Secure Access (GSA) to deliver real-time risk assessment and a single pane of glass for both cloud and endpoint agents.
- Demonstrated with Claude Code querying Snowflake, the access orchestrator intercepts prompts, understands intent, and right-sizes permissions into task-based, time-bound least-privilege access that automatically expires.
- Microsoft Execution Containers (MXC) establish a containerized sandbox environment running below WSL to isolate local coding agents and prevent unauthorized access to sensitive local directories like OneDrive.
- Green agents evaluate the agent estate for gaps and execute automated playbooks to deploy security controls across Entra, Intune, and Purview upon admin approval.
- Global Secure Access (GSA) provides native network-level controls—including web content filtering and threat intelligence—tightly coupled with identity to secure agent network traffic without the latency of traditional man-in-the-middle SASE solutions.
