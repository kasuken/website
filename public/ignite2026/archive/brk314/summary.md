## Short Summary

In Microsoft Ignite 2026 session BRK314, Azure engineers Manjunath Gururaja and Sai Tej Nagamuthu shared production AIOps lessons on agentic incident management used by Azure Engineering Direct (AED). They demonstrated two AI agents—a customer retail agent (Caldova) and Microsoft's AD Intelligent MCP agent—collaborating securely across Model Context Protocol (MCP) boundaries from initial alert to recovery during a cloud platform outage. The session highlighted how production-grade AIOps requires separating deterministic execution engines from LLM reasoning, bounded incident memory, and robust governance to cut critical incident resolution times by over 50%.

## Key Takeaways

- Secure Cross-Agent MCP Collaboration: Demonstrated how customer-side agents (e.g., Caldova) and Microsoft-side agents (AD Intelligent MCP) collaborate across secure Model Context Protocol (MCP) boundaries without manual ticket creation or phone calls.
- Durable Execution Engine Separation: Kept computation and diagnostics separate from LLM context using an execution runtime that handles YAML-based runbooks, deterministic API/ADX queries, large log chunking (e.g., 10,000 VPN log rows), and state persistence across transient failures without restarting investigations.
- Bounded Incident Memory Architecture: Implemented a dedicated incident memory system separating deterministic source facts (status, P1/P0 severity) from LLM-interpreted hypotheses and findings, preventing unbounded context window growth while maintaining a clear operational picture.
- Strict Security & Guarded Approvals: Enforced that model confidence does not equal authorization; all risky operations (like regional failovers) require explicit human approval and are governed by strict execution-layer scope and permission allowlists.
- Multi-Layer Evaluation and ROI Tracking: Evaluated agent performance using a 3-layer rubric (code checks, model graders, human reviews) while tracking model costs, run records, and manual-effort equivalencies to measure real operational value.
- Measurable Production Impact: Achieved a 50%+ reduction in high-severity incident mitigation time, reduced RCA drafting from hours to seconds, lowered low-risk incident volumes by 40% through automated resolution, and maintained a 4.92/5 customer satisfaction score across FY2026.
- Leveraging Microsoft Copilot SDK: Utilized the Microsoft GitHub Microsoft Copilot SDK (formerly GitHub Copilot SDK) as the core harness for conversation control, tooling integration, and execution boundary enforcement.
