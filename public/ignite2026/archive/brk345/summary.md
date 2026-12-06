## Short Summary

Session BRK345 at Microsoft Ignite 2026, 'Master Agent Governance with Agent 365,' explores how organizations can scale, govern, and secure AI agent ecosystems to combat operational drift and shadow AI. Speakers Sneha Kohli, Mark Wahl, and customer HC Jo (LG U+) discussed enterprise governance frameworks, including LG U+'s 'zero shadow' co-engineering journey across 10 platforms. The session demonstrated upcoming Agent 365 capabilities such as the Action Center (previewing in mid-December) for automated lifecycle management, unified tool registries with GitHub connectors, and Microsoft Entra Agent ID integration.

## Key Takeaways

- Zero Shadow AI Principle: LG U+ established a strict 'zero shadow' rule requiring every agent to have registration in a single system of record, a distinct identity, and a named active owner before running.
- Action Center (Mid-December Preview): Agent 365's Action Center provides a prioritized dashboard of agent health, governance scores, and built-in automations (such as blocking inactive agents after 90 days) with two-way write-back synchronization to Microsoft Entra ID.
- Unified Tools Registry & Tool Assessments: Consolidates plugins, skills, MCP servers, and Power Platform connectors into one registry, featuring upcoming private preview assessments for tool poisoning, hidden instructions, and supply chain checks.
- GitHub & Third-Party Connectors: Organizations can connect GitHub repository URLs directly to the tools catalog in private preview to ingest hundreds of skills and MCP servers at once.
- Microsoft Entra Agent IDs & Access Packages: Replaces insecure shared API keys and client secrets with distinct Entra Agent IDs, applying least-privilege access via Entra access packages and multi-stage approval workflows.
- Data Protection & Threat Visibility: Integrates Microsoft Purview automatic data labeling and Microsoft Defender visibility (detecting local agent tools like OpenClaw) to prevent data leakage and oversharing across multi-tenant environments.
