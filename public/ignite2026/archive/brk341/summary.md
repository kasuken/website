## Short Summary

Microsoft Ignite 2026 session BRK341, presented by Karen Dahmen and Vivek Vinod Sharma from Microsoft's Office of the CISO, explores practical strategies, governance lessons, and internal Customer Zero experiences in securing a rapidly growing agentic estate using Microsoft Agent 365. The speakers demonstrated how Agent 365 provides a unified observability platform to discover agents, monitor shadow AI (such as Claude Desktop and GitHub Copilot CLI), analyze unified risk scores, integrate with tools like Microsoft Defender, Entra, Intune, and GSA, and execute precise proactive guardrails and reactive containment measures.

## Key Takeaways

- Microsoft Agent 365 operates as a unified observability and governance platform that helps organizations discover their entire agent estate, assign accountability, understand data/tool access relationships, and prioritize risks.
- Microsoft's Office of the CISO manages an agentic estate exceeding one million agents, utilizing Agent 365's Shadow AI tracking to monitor over 35 local agent types including Claude Desktop, OpenAI Codex, and GitHub Copilot CLI.
- A structured multi-persona accountability model divides responsibilities between Microsoft Digital (IT Admins managing health, lifecycle, and cost), the Office of the CISO (Security Admins handling high-risk exposure and threats), and business makers/sponsors.
- Risk assessment evaluates autonomy, untrusted input (prompt injections and persistent jailbreaks), blast radius, and action reversibility, allowing admins to apply tiered containment from blocking agents to restricting network access via GSA or marking devices non-compliant via Intune.
- Security workflows integrate Microsoft Defender with Agent 365 to investigate blocked tool invocations (such as Power Platform's Send Email connector or billing MCP servers), confirm user compromises, and execute advanced hunting queries against the AI agents info table.
- Best practices emphasize shifting governance left through policy-as-code during pre-deployment, setting pre-deployment guardrails, and maintaining a continuous cyclic feedback loop where operational incidents refine policies and playbooks.
