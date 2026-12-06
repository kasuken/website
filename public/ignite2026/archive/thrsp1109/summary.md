## Short Summary

This Microsoft Ignite 2026 session demonstrates how Dynatrace and Microsoft collaborate to deliver autonomous cloud operations and intelligent SRE workflows. Speakers from Dynatrace, Microsoft, and enterprise customer Commerzbank showcase the integration of the Dynatrace Clouds App, Azure SRE Agent, and Model Context Protocol (MCP) to automate incident investigation and remediation. The session highlights how these capabilities provide cross-cloud observability, reduce alert noise, and enable engineers to sleep through the night while maintaining strict human governance.

## Key Takeaways

- Dynatrace Clouds App & SmartScape Integration: Natively ingests Azure and multi-cloud environments to maintain dynamic resource inventory, topology, and unified correlation of metrics, logs, and traces.
- Azure SRE Agent & MCP Integration: Utilizes Dynatrace Model Context Protocol (MCP) connectors within the Azure SRE portal (sre.azure.com) to expose on-demand observability tools and problem cards for automated reasoning using AZ CLI and kubectl commands.
- Enterprise Customer Use Case (Commerzbank): Commerzbank showcased how they manage complex hybrid/multi-cloud environments spanning on-premise data centers, Azure, and external clouds, using Dynatrace and the SRE Agent to map customer user journeys and distinguish actual outages from isolated anomalies.
- Unbiased Critique Engine & Full Auditability: Incorporates a built-in critique engine in the Azure SRE Agent to evaluate performance and periodically update agent knowledge, while ensuring every tool call, model call, and parameter is fully audited in Application Insights with human-in-the-loop governance.
- Automated Incident Notification & Workflows: Automatically triggers rich email summaries with timelines and metrics to management or on-call teams via Outlook connectors (leveraging agent identity) upon completing an investigation.
- Maturity Model for Autonomous Operations: Emphasizes a structured ladder approach to zero operations—starting with trusted Dynatrace intelligence and visibility, establishing strict governance and guardrails, and progressing from guided recommendations to trusted automated decision-making.
