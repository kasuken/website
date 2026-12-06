## Short Summary

Microsoft Ignite 2026 session LIVE77 covers new FinOps capabilities and token optimization tools in Microsoft Foundry for managing agent-based AI spend. Presented by Kosti Vasilakakis and Jeremy Chapman, the session demonstrates fleet-wide cost visibility, automated trace insights, model evaluation via a model router, and policy-based cost controls such as token usage caps.

## Key Takeaways

- Microsoft Foundry now includes fleet-wide cost visibility views across subscriptions, projects, agents, and models, tracking metrics like agent runs, errors, latency, and estimated cost over time.
- Automated trace analysis scans production traces to detect cost spikes, such as zero input tokens going into cache or overuse of expensive models like GPT-6 short.
- Automated model evaluation allows developers to compare multiple models (including GPT-6, Deep-Seek models, and a model router) to find cost-performance trade-offs.
- Foundry features automated hyper-parameter optimization that optimizes agent configurations, including adjusting model selection and system prompts to achieve up to 90% cost reduction relative to a baseline.
- New policy-based Cost Controls enable setting spending boundaries across projects, agents, deployments, sessions, or token levels (e.g., capping a session at 40K tokens per month).
- Cost controls support alerting thresholds (such as notifying when a budget hits 80%) and enforcement actions that automatically block invocations once limits are exceeded.
- Guidance and additional resources for agentic FinOps are available at aka.ms/agenticfinops.
