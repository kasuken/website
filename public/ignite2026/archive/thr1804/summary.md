## Short Summary

In session THR1804 at Microsoft Ignite 2026, Thomas Herzog demonstrated how to build a stateful, multi-step agent harness using the Microsoft Agent Framework (.NET 10 / C# and Python). The demo showcased automating a monthly invoicing process by having an agent read Excel reports from SharePoint via MCP (Model Context Protocol) servers, track to-do items, handle human-in-the-loop approvals, and create invoices in an internal ERP system. The session also covered session persistence, compaction, security sandboxing, and production hosting options like Foundry hosted agents.

## Key Takeaways

- Microsoft Agent Framework is an SDK and runtime available in C#/.NET and Python (originating from Semantic Kernel) that provides low-level control, flexibility, and extensibility for building agent harnesses.
- The agent harness repeatedly calls the LLM in a loop, handling planning, decomposing tasks, tracking to-do items, session compaction, and tool execution (including conditions, loops, and parallel calls).
- The framework integrates with the Model Context Protocol (MCP) and the AGUI protocol for sending live activity events to the UI so users can observe agent progress.
- Specific NuGet packages (`Microsoft.Agents.AI.*`) and ASP.NET Core (.NET 10) are used to configure chat clients, session stores, skills providers, and expose AGUI endpoints in a web application.
- Security is enforced by scoping tools (e.g., restricting file and MCP access to specific SharePoint folders) and disabling unneeded features like web browsing or arbitrary process execution.
- Human-in-the-loop approvals are supported by wrapping critical AI functions (such as creating invoices) so execution pauses until human authorization is granted.
- For production deployment, hosting agent harnesses in Azure AI Foundry provides managed security sandboxes, automatic scaling, long-term session management, and dedicated agent identities.
