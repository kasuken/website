## Short Summary

In session THR1002 at Microsoft Ignite 2026, Thales Valeach from Azure Brazil.cloud shared field lessons from a 7-month deployment of an autonomous code agent system across seven engineering teams. The presentation demonstrated a production-ready "software factory" built on Azure DevOps, Microsoft Foundry, GitHub Copilot, and Microsoft Teams that handles 100% of pull request code reviews and autonomously implements about 20% of tickets. It highlighted end-to-end automation workflows—including a structured "grill" requirement-gathering phase, multi-agent planning, and MCP-based integration with Elasticsearch and Azure metrics for production observability.

## Key Takeaways

- Azure Brazil.cloud's "Software Factory" Architecture runs on physical Mac Mini hosts (or AKS, App Services, VMs), integrating Azure DevOps, Microsoft Foundry, and GitHub Copilot to streamline development workflows.
- The "Grill" Requirement-Gathering Phase uses Azure DevOps labels (grill and grill answered) to trigger multi-round interactive Q&A between agents and developers, transforming brief descriptions into comprehensive 1,300+ line technical specifications before coding begins.
- Model Complexity Tiering maps task complexity to specific model tiers—low complexity uses Luna 6, medium uses GPT-6 Luna (with Sonnet 5.5 for planning and coding), and high complexity uses Opus 5.5 and Luna.
- Microsoft Teams Bot Integration ("Joker") serves as a virtual teammate in public channels, providing status updates, handling human-in-the-loop approvals (like plan verification), and reporting AI credit usage.
- Production Observability via Model Context Protocol (MCP) connects agents to Elasticsearch and Azure metrics (via an open-source AKS agent using Azure CLI) to query traces, logs, and database DTU usage in natural language.
- Automated Daily Reporting via Foundry Routines runs scheduled prompts at 9 AM daily to generate natural language telemetry and failure trace summaries consolidating Elasticsearch and Azure data.
- Human-in-the-Loop Production Metrics show that 100% of human PRs are machine-reviewed, 100% of machine PRs are human-reviewed, and roughly 20% (one in five) of production tickets are autonomously coded.
