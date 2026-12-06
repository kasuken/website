## Short Summary

This Microsoft Ignite 2026 session (BRK271) explores how enterprise IT admins and engineering leaders can manage GitHub Copilot spending, govern model usage, and measure team adoption. The speakers demonstrated FinOps tools, budget allocation by cost center, model controls, and the new Copilot Fusion feature which orchestrates multiple AI models to handle complex workflows cost-effectively. Additionally, they highlighted impact dashboards that categorize user maturity cohorts and correlate AI engagement with pull request throughput.

## Key Takeaways

- GitHub Copilot provides a FinOps 'control plane' featuring visibility into usage by user, model, tokens, and soon clients/agents, alongside data warehouse connectors (in private preview) for Azure and AWS.
- Budget governance supports setting spend caps and thresholds at enterprise, organization, cost center, and user levels, with upcoming features for budget-increase requests/approvals and automated budget-based model fallback.
- Delegated billing roles enable cost center managers to handle team budgets without exposing full enterprise billing or license management data.
- Copilot Fusion orchestrates multiple AI models across different execution phases (e.g., GPT Soul for main pass, Luna for review, Opus for fixes) to tackle complex tasks efficiently, achieving a 71.2% resolution rate on Terminal Bench 4.1 at significantly lower cost.
- GitHub Copilot is now included directly in the GitHub Enterprise license for developers, with a separate $10/person standalone license available for non-technical personas using the Copilot app.
- The Copilot Impact Dashboard categorizes developers into adoption cohorts (passive, code-first, agent-first, multi-agent) to track engagement and measure pull request output lift.
- An agentic engineering system approach emphasizes capturing shared SharePoint/ADO knowledge into custom agents, skills, and instructions while maintaining automated CI/CD guardrails to prevent technical debt accumulation.
