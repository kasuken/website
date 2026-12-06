## Short Summary

In session BRK259 at Microsoft Ignite 2026, Copilot Studio product manager Alice Appleton introduced the new Microsoft Copilot harness built on the Microsoft Copilot SDK, which powers advanced, long-running business process agents. The session highlighted architectural advantages like Azure container sandboxes and runtime governance, delivering a 45% gain in input token cost efficiency alongside improved reasoning quality. Live demonstrations showcased powerful new preview features including dynamic task agents, lifecycle hooks, and multi-agent MCP/A2A publishing capabilities.

## Key Takeaways

- **Microsoft Copilot SDK Foundation:** Transitioned from legacy chat harnesses to a reasoning harness built on the Microsoft Copilot SDK, featuring an iterative agentic loop, Azure container sandboxes, and enterprise runtime governance with DLP and auditing.
- **Measurable Cost and Quality Gains:** Offline evaluations across 500 test cases demonstrated improved task quality and a 45% gain in input token cost efficiency through efficient caching and orchestration.
- **Auto Model Selection & Vendor Portfolio:** Features automatic model routing across OpenAI, Anthropic, Mistral, and SpaceXAI, incorporating weekly model updates (such as OpenAI 6.2 Soul and Astra) while respecting organizational admin policies.
- **Dynamic Task Agents (Preview):** Enables primary agents to dynamically spin up child agents at runtime for parallel execution or independent reasoning checks, with flexible model assignment (e.g., pairing Haiku with robust reasoning models).
- **Deterministic Hooks (Preview):** Lifecycle hooks (triggered at session start, prompt submission, error, and pre/post tool calls) connect non-deterministic agent decisions to deterministic workflows or Python scripts with configurable blocking rules.
- **MCP and A2A Publishing:** Copilot Studio agents built on the new harness can be published as Model Context Protocol (MCP) or Agent-to-Agent (A2A) endpoints to integrate into Microsoft Foundry and Microsoft 365 Copilot.
- **Internal Dogfooding & Roadmap:** Built using an internal 32-agent multi-agent "software factory" within Copilot Studio, with customer implementations at Wipro, Worley, and Lumen; upcoming features include continuous autonomous sessions.
