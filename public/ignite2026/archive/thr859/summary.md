## Short Summary

In session THR859 at Microsoft Ignite 2026, Microsoft introduced Toolboxes in Microsoft Foundry, a centralized feature that unifies MCP servers, OpenAPI services, A2A agents, skills, and data connectors behind a single Model Context Protocol (MCP) endpoint. Glenn demonstrated how toolboxes solve context bloat and integration overhead through built-in tool search, enterprise governance via Azure policy, OpenTelemetry monitoring, and cross-framework support for any MCP-compatible agent harness.

## Key Takeaways

- Foundry Toolboxes allow developers to curate collections of tools, skills, OpenAPI endpoints, and A2A agents behind a single MCP endpoint that any framework (such as LangGraph, Copilot SDK, or local VS Code Copilot harnesses) can consume.
- Built-in tool search prevents context window token bloat when dealing with large collections (e.g., 1,000 tools), reducing token usage by up to 36x by dynamically searching and retrieving only relevant tool definitions.
- Toolboxes support advanced capabilities like web search powered by Web IQ, browser automation (browser use) for GUI tasks, SQL data connectors, and prompt-hosted shared skills.
- Enterprise governance allows organizations to enforce runtime policy checks via Azure policy (such as blocking unauthorized tools globally) across all consuming agents.
- Centralized monitoring dashboards powered by OpenTelemetry (Otel) and semantic conventions for AI track tool calls, executions, and error failures across all agents consuming a shared toolbox.
- OAuth consent workflows (OBO) are supported across the MCP boundary by passing consent URLs through MCP error responses when user authorization is required.
