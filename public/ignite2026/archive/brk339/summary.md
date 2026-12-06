## Short Summary

Microsoft Ignite 2026 session BRK339 covers how organizations can discover, govern, secure, and investigate local AI agents running on employee devices (such as Windows 365 or local laptops) without disrupting user productivity. The session demonstrates a finance workflow where a local agent (Claude) assists a financial analyst (Melissa) with quarter-end tasks, while Microsoft 365 layers—including Microsoft Entra ID governance, Entra Conditional Access, Microsoft Defender, Microsoft Purview, Microsoft Intune, and Agent 365—work together to provide distinct agent identities, dynamic least-privilege permissions, real-time risk scoring, runtime containerization, and SOC investigation.

## Key Takeaways

- Microsoft Entra automatically assigns a distinct agent identity (agent ID) to local agents when first run, separating agent activity from user activity and preventing agents from inheriting unconstrained user permissions.
- Microsoft Agent 365 serves as the unified observability platform and agent registry bringing together context and telemetry across identity, data, network, endpoint, and runtime layers.
- Microsoft Entra ID governance dynamic permissions grant local agents least-privileged, time-bound access starting from zero access with user permissions acting strictly as the ceiling.
- Dynamic agent risk scores aggregate signals from multiple sensors (including Microsoft Defender and Microsoft Purview) into a unified risk score anchored directly to the agent identity rather than the user.
- Microsoft Entra Conditional Access dynamic controls enforce continuous access evaluation on the data path, automatically restricting sensitive actions or blocking agents in real time when dynamic risk changes to medium or high.
- Microsoft Intune and Microsoft Execution Containers (MXC) provide endpoint policy enforcement and local isolation, allowing administrators to restrict local agent file access (e.g., permitting local workspace/finance network drives while blocking synced OneDrive sensitive folders).
- Microsoft Defender XDR provides SOC administrators with a dedicated incident and attack graph attributing malicious prompts (such as prompt injections or data exfiltrations) specifically to the agent rather than compromising the human employee.
