## Short Summary

In session THR929 at Microsoft Ignite 2026, Elias explores the evolution of multi-agent architectures toward agentic graph engineering, moving beyond serial loops to programmable, dynamic work graphs. The presentation demonstrated how Microsoft Foundry supports these systems using micro-VM-isolated agents, custom harnesses, and unified knowledge integration. It also showcased live demos of a customer service claim workflow and Foundry's built-in evaluation and tracing capabilities.

## Key Takeaways

- Agentic Graph Engineering Architecture: Transitioning from linear agent loops to graph engineering enables multi-agent teams to coordinate tasks dynamically and deterministically via stable capability graphs and dynamic work graphs.
- Microsoft Foundry Micro-VM Agent Isolation: Foundry runs each agent inside its own micro VM with dedicated knowledge, tools, and control planes to prevent noisy neighbors and securely host both native and external agents.
- Bring Your Own Code and Harnesses: Developers can deploy code-based agents packaged in Docker containers using custom harnesses on Foundry, allowing seamless operation across diverse cloud environments.
- Unified Knowledge Integration with Foundry IQ: Foundry IQ aggregates enterprise knowledge from diverse sources—including Work IQ, Model Context Protocol (MCP) servers, Microsoft Fabric, Snowflake, and Databricks—into a single context.
- Runtime Tracing and Cost Governance: Foundry provides real-time runtime tracing to monitor agent activities, specific tool calls, execution errors, and operational costs.
- Automated Evaluation and AI-Driven Analysis: Developers can evaluate output quality, tool usage, and task completion against specific criteria, leveraging automated model analysis via the Foundry SDK to diagnose plan failures.
