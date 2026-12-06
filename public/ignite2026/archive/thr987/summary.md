## Short Summary

This Microsoft Ignite 2026 session (THR987) demonstrates how Microsoft Fabric Data Agent and Microsoft Foundry combine to investigate a real-world 40% retail sales decline across sales, inventory, and operations. It showcases how natural language queries translated into SQL/KQL/DAX against curated lake house data work alongside Foundry's orchestration and reasoning capabilities. Ultimately, the system uncovers root causes—such as promotional campaign issues rather than stockouts—while maintaining human oversight for final business decisions.

## Key Takeaways

- Fabric Data Agent and Microsoft Foundry Synergy: Fabric investigates and retrieves trusted ground evidence from curated gold-layer lake house data, while Microsoft Foundry orchestrates workflows, reasons over evidence, and recommends actions.
- Fabric IQ Tool: Microsoft Foundry communicates with the Fabric Data Agent through the Fabric IQ tool to query enterprise data securely.
- Natural Language Queries: Business users without technical background (such as SQL, KQL, or DAX) can query enterprise data using plain natural language.
- Code Interpreter for Visualizations: Both the Fabric Data Agent and Foundry leverage code interpreters to automatically generate visual charts (such as bar charts) alongside text responses.
- Root Cause Discovery: In the retail case study investigating a September sales decline, AI analysis debunked the initial assumption of stockouts, identifying store-specific promotional campaign issues instead (stores 5 and 6).
- Enterprise Production Readiness: Moving from a proof-of-concept to production requires identity access, network security, private endpoints, governance, auditing, and robust observability (tracking tokens, pricing, and inputs/outputs).
- Human-in-the-Loop Oversight: AI agents assist with investigation, orchestration, and proposal generation, but final decision-making and actions remain strictly under human control.
