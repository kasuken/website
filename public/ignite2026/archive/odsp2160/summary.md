## Short Summary

In session ODSP2160 at Microsoft Ignite 2026, Ivan Tadic (CTO and Co-Founder of Doctavian) demonstrated how to make AI-generated enterprise documents consistent and auditable by separating reasoning from rendering. The platform uses Model Context Protocol (MCP) to let agents like Claude interpret intent, discover templates, map structured parameters, and trigger deterministic document creation and eIDAS-compliant digital signatures. This approach prevents LLM hallucinations and legal liabilities, turning chat-driven requests into reliable, enterprise-grade workflows.

## Key Takeaways

- Doctavian separates reasoning from rendering by letting LLMs map user requests to structured parameters while a proven deterministic engine handles actual document creation.
- The architecture consists of three layers: a reasoning layer for Claude, a contract layer through Doctavian's MCP server, and a rendering engine.
- The rendering engine is already trusted by enterprise customers like VodafoneZiggo and DEKRA for mission-critical document operations.
- Determinism is strictly enforced at the render stage, ensuring that given the same data and template, the final document output is identical every time.
- The platform extends determinism into execution by executing eIDAS-compliant advanced seals backed by qualified certificates with a tamper-evident audit trail.
- Doctavian chose the Model Context Protocol (MCP) because it provides a typed, discoverable interface that enables autonomous agents to act unsupervised.
- During the live demo, Claude drafted a professional services quote for Acme, caught missing fields and optional terms, rendered the document via the Doctavian engine, and sent a draft envelope for signature entirely within the chat interface.
