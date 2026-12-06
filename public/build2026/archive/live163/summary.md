## Short Summary

Seth Juarez talks with Linda Li (Product Manager, Microsoft Foundry) and Atul Aggarwal (Partner Engineering Manager) about Toolboxes in Foundry. A Toolbox bundles many tool types behind one MCP-compatible endpoint, with runtime tool search and guardrails. Li demos a toolbox with a custom MCP server, OpenAPI tool, knowledge base and skills attached to an agent built with Microsoft Agent Framework. Toolbox is in public preview, with general availability planned this month.

## Key Takeaways

- **Problems Solved**: Authentication across tool protocols (OpenAPI, MCP, A2A, skills, built-in tools), context-window bloat from exposing many tool definitions, and governance policies that otherwise require custom code per tool and framework.
- **Unified Endpoint**: Create a Toolbox, attach tools, and get back an MCP-compatible endpoint to give to any agent. It works across agent frameworks and compute infrastructures. You can create multiple toolboxes with different tool combinations.
- **Tool Search**: With Tool Search enabled, the endpoint exposes only two meta tools, search and call. The model finds relevant tools per prompt. You can pin tools to always show them, and frequently used tools can be auto-pinned.
- **How Search Works**: It uses CPU-bound BM25 today, with LLM-powered search coming soon. Juarez calls it RAG for tools.
- **Guardrails**: Create a guardrail in Foundry and attach it to the Toolbox, and it applies to pre-tool and post-tool invocations out of the box.
- **Skills**: Skills in a Toolbox tell the agent how to use tools. Customers wanted a private, versioned skills catalog and auto-discovery and loading so skills can be updated without redeploying code.
- **Tool Catalog**: Includes Work IQ (Teams, Outlook and others) with authentication handled, and Fabric IQ and browser automation are being released. Custom tools can be brought in.
- **Availability**: Public preview now, GA this month. Upcoming governance controls include dashboards for tool usage, token consumption and ROI, plus network controls to reduce data exfiltration and prompt injection risk.
