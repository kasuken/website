## Short Summary

Jimmy Herbert, who leads solutions engineering at groundcover, presents a diagnosis rather than a product pitch: observability was built for human investigators, and it breaks when agents write, operate and debug software. He walks through three failures (logs, traces and sampling, and sensitivity and instrumentation), argues telemetry was optimized for human limits, and proposes a model where the LLM orchestrates investigations over a deterministic analytics backend with complete telemetry. He closes by raising open questions about autonomy and guardrails, with the refrain "AI can't fix what AI can't see."

## Key Takeaways

- **Logs Become Reasoning Trails**: Agents produce decision breadcrumbs (retrieving documents, scoring relevance, retrying tool calls) rather than discrete events, so the question shifts from what happened to why the agent made a decision.
- **Sampling Breaks, 200 OK Lies**: Head-based sampling of non-deterministic flows misses the path that mattered, and tail-based sampling cannot hold something like 50,000 spans per session in memory; a 200 OK only means nothing crashed, not that the outcome was right.
- **Telemetry Economics and Sensitivity**: Agent workflows generate thousands of spans and hundreds of tool calls, forcing a cost versus visibility trade-off, and telemetry now contains prompts, PII and business logic, turning SaaS shipping into a liability discussion.
- **Built for the Wrong Consumer**: Summaries and reduced cardinality suit humans, but agents do better with full context; feeding agents summaries is a data completeness problem, and smarter models on incomplete telemetry still decide badly.
- **External MCP Agents Are Guests**: The speaker argues MCP-style demos leave an external agent with partial context, which breeds hallucinated diagnosis, whereas groundcover agents reason over complete system state.
- **Architectural Bets**: Bring your own cloud (telemetry stays in your cloud), zero instrumentation and zero friction (since AI-generated systems outpace manual instrumentation), and one platform for human- and agent-written code.
- **Move the LLM Up, Push Analysis Down**: The LLM interprets intent, chooses investigation strategy and generates deterministic operations, while the backend does analysis near the data; investigations start from intent and return an answer plus next actions, and production telemetry should flow into coding agents and CI/CD as structured context.
- **Open Questions**: How much autonomy the observability layer should have, who approves a 2 a.m. agent fix, who owns incorrect remediation, and how to validate telemetry normalized with no human-defined schema.
