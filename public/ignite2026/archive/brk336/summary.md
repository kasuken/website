## Short Summary

This Microsoft Ignite 2026 session explores how organizations can secure AI across its entire lifecycle, balancing rapid innovation with robust control as autonomous agents take action. Speakers presented a unified security stack integrating Microsoft Entra, Purview, Defender, and Intune to tackle the scale and complexity of managing thousands of enterprise agents. Demonstrations highlighted real-time capabilities like Agent 365 discovery, dynamic permissions, conditional access risk controls, and automated threat remediation using Microsoft Perception.

## Key Takeaways

- Agent 365 & Unified Registry: Serves as the central registry powered by Entra, providing cross-platform visibility over cloud platforms and expanded local agents (such as Claude Code, ChatGPT Desktop, and OpenClaw) via Microsoft Defender and network sensors.
- Dynamic Permissions & Least Privilege: Microsoft Entra Dynamic permissions separate user standing privileges from agent identities, granting time-bound, task-bound least-privilege access and supporting verified human approver proof-of-presence for sensitive actions.
- Microsoft Execution Container (MXC): A cross-platform runtime container configured via Intune (supported on Windows, Mac, and Linux) that sandboxes agents to prevent unauthorized access to local file systems.
- Dynamic Agent Risk Calculation: Fuses signals across runtime risk, exposure risk, and blast radius into a continuous, real-time risk score that automatically prioritizes agent security posture.
- Conditional Access Dynamic Controls: Entra Conditional Access adapts enforcement based on real-time agent risk levels—downscoping permissions at medium risk or blocking actions at high risk—while leaving human user access completely unaffected.
- Microsoft Perception: A GA security capability utilizing red, blue, and green team agents to orchestrate 24/7 machine-speed threat detection, investigation, and remediation playbooks.
- Enterprise Adoption (KPMG Example): Customer KPMG shared real-world scale metrics of managing over 230,000 agents (growing by 1,000+ weekly) using Agent 365 as a multi-disciplinary governance layer to prevent unauthorized data exfiltration.
