## Short Summary

In Microsoft Ignite session BRK310, speakers Divya Cherasani and Ahmad Kadeji from Microsoft Foundry demonstrate how to build a comprehensive evaluation and observability loop for context-aware agents using Microsoft IQ. The session covers establishing golden datasets, configuring model-based evaluations and rubric-based checks, leveraging the new Decision Model 1.1 for 100x-200x token-efficient continuous evaluation, and utilizing automated insights to systematically optimize agent performance. Through a travel agent demo, they showcase how to track traces, measure quality against policies, and prevent regressions in production.

## Key Takeaways

- Microsoft IQ integrates web IQ, work IQ, fabric IQ, and foundry IQ to provide enterprise agents with unified context across web, employee workflows, business operations, and knowledge repositories.
- Auto-instrumented tracing is generally available via the Microsoft OpenTelemetry (OTel) Distro Library and Azure Monitor Application Insights integration, tracking step-by-step agent trajectories and conversations.
- Golden datasets combine synthetic generation or filtered production traces with human/specialist feedback, ground truth expectations, and newly announced Boolean scoring and safety rubric evaluators.
- Decision Model 1.1 is a specialized state-and-typed-questions evaluation model that delivers 100x to 200x token efficiency and significant cost savings compared to traditional chat models.
- Continuous evaluation on live production traffic supports hourly cadences and intelligent sampling to capture non-redundant, representative traces of agent behavior.
- The insights engine detects live operational and behavioral anomalies—such as currency conversion bugs and travel policy budget violations—and enables developers to annotate bad behaviors and automatically generate optimized agent candidates.
