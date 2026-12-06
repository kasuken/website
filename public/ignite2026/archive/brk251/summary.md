## Short Summary

Microsoft Ignite 2026 session BRK251 explores how Microsoft Foundry helps teams observe, evaluate, and continuously optimize AI agents in production. Presenters from Microsoft and Tata Consultancy Services (TCS) demonstrated practical continuous improvement loops using features like automated tracing, synthetic data generation, rubric evaluators, insights discovery, agent optimizer, and fleet monitoring. The session highlighted how TCS successfully leveraged these capabilities to reduce their AKS operations agent's token consumption by 66% while improving overall quality scores.

## Key Takeaways

- Microsoft Foundry provides default agent tracing stored in Azure Application Insights (or via Microsoft OpenTelemetry Distro for external hosts) to track non-deterministic agent steps, user views, and token trajectories.
- The evaluation framework offers around 60 built-in evaluators, new rubric evaluators for safety and quality, and synthetic data generation from existing agents or live traffic.
- Foundry Insights from production traces is generally available, featuring continuous analysis schedules, evidence-backed traces, default priorities, and custom categories.
- The new preview Fleet View dashboard enables centralized monitoring of agent health, operational metrics, policy violations, token usage, and monthly/daily cost budgeting and forecasting.
- Tata Consultancy Services (TCS) used Foundry in their autonomous operations platform to optimize their AKS operations agent, reducing token consumption by 66% (from 275K to 94K tokens per diagnosis cycle) and raising rubric evaluation scores by 15%.
- Teams can collect human feedback via trace annotations and run automated Agent Optimizer jobs to test multiple candidate configurations against quality rubrics before deployment.
