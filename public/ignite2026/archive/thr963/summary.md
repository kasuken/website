## Short Summary

Microsoft Ignite 2026 session THR963 explores how organizations can scale GitHub Agentic Workflows from a single team and repository to thousands across the enterprise. The speakers, Alejandro Menocal and Peli de Halleux, introduced secure human-agent processes like "daily code improvers" and demonstrated Central Agentic Ops (CAO/COW), a research prototype designed for centralized orchestration, campaign management, token optimization, and cost governance.

## Key Takeaways

- GitHub Agentic Workflows combine natural language intents and guardrails (defined in Markdown) with trusted GitHub Actions infrastructure to run agents in secure sandboxes.
- Security by design is enforced via filtering untrusted inputs, running agents in containers or microVMs (using NVX, the same micro-VM tech powering Azure), removing secrets from agents, and granting only read-only tokens with guardrailed, audited mutations.
- New automation paradigms include "daily code improvers" that act as self-healing processes to surgically detect and refactor duplicate technical debt, creating targeted pull requests daily.
- Central Agentic Ops (CAO/COW) is a research prototype that provides enterprise-level oversight, allowing central DevOps teams to coordinate multi-repo campaigns from a single repository without deploying workflows to every individual repo.
- CAO incorporates factory health metrics, token cost optimization dashboards (including identifying high-token-burning agents), and fleet update/upgrade mechanisms to keep pace with rapid AI model and CLI changes.
- For teams using Azure DevOps, the GitHub Next team developed a research prototype called ADO-AW, which brings the same security model and markdown-based intent/guardrail construct to ADO pipelines.
- Agents can leverage Model Context Protocol (MCP) servers and integrate with Azure Monitor for robust telemetry, observability, and operational insight.
