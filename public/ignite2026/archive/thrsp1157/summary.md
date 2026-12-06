## Short Summary

In Microsoft Ignite 2026 session THRSP1157, Anthropic applied AI engineer Maya Nealon explored how to build production-grade AI agents using Claude within Microsoft Foundry. The talk presented a three-layer decision framework—evaluating models, harnesses, and infrastructure—to help developers navigate options ranging from Anthropic's Agent SDK and Claude Managed Agents to Microsoft Agent Framework and Copilot Studio. It also highlighted how Model Context Protocol (MCP) and skills maintain tool portability across different architectural stacks.

## Key Takeaways

- Three-Layer Decision Framework: Moving agents from local prototypes to production requires evaluating three distinct layers: the model, the harness (loop, permissions, error recovery), and the infrastructure (runtime, sandboxes, scaling).
- Claude Model Procurement & Hosting in Foundry: Models can be hosted on Azure infrastructure (supporting Entra ID sign-in and Azure commit burn-down) or hosted on Anthropic infrastructure when requiring specific Messages API features like code execution or the files API.
- Anthropic Developer Services (Messages API, Agent SDK, & CMA): Anthropic offers bare-metal access via the Messages API, the open-source Agent SDK (powering Claude Code in Python/TypeScript), and Claude Managed Agents (CMA) which separates the agent loop ("brain") from the sandbox ("hands").
- Self-Hosted Claude Managed Agents: Introduced in private beta last week, the fully self-hosted version of Claude Managed Agents allows organizations with strict data regulatory requirements to run both the brain and the hands entirely inside their own network.
- Microsoft Harness Alternatives: Developers can use the open-source Microsoft Agent Framework (.NET/Python) for multi-model workflows or Copilot Studio for low-code/no-code solutions where builders describe agents in plain language.
- Foundry Hosted Agents Runtime: For custom or SDK-based harnesses, Foundry Hosted Agents provide a managed container runtime with per-session isolated sandboxes, Entra ID identity, and Application Insights observability.
- Tool Portability via MCP and Skills: Regardless of the chosen hosting stack or harness, tools and prompts remain completely portable by leveraging Model Context Protocol (MCP) servers and reusable skills.
