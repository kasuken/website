## Short Summary

This Microsoft Ignite 2026 session details how Cribl Stream and Cribl Search integrate with Microsoft Sentinel and Microsoft Copilot to handle exponential telemetry growth and rising data costs. The speaker demonstrates how Cribl Stream filters, enriches, and tiers security data in motion—routing clean signals to Sentinel while sending raw logs to low-cost blob storage—and how federated search with natural language interfaces accelerates investigations through Microsoft Copilot.

## Key Takeaways

- Telemetry volume growth is accelerating to a 50-60% CAGR driven by AI workloads and autonomous agents generating massive logs and traces.
- Cribl Stream acts as an in-flight pipeline intercepting data to filter noise, mask PII, and strip heavy base64-encoded email/chat attachments before storage.
- Data tiering separates high-value security signals sent to Microsoft Sentinel from raw compliance logs stored cheaply in object storage (Azure Blob/S3).
- Pre-built marketplace template apps reduce top-source onboarding into Sentinel from 50 pages of documentation to simple wizard-driven setups using existing Azure commitments.
- Cribl Search enables federated querying across historical archives, data lakes, and merged company infrastructures without requiring risky, wholesale data migrations.
- Natural language integrations connect Cribl's investigative interfaces directly with Microsoft Security Copilot via Model Context Protocol (MCP) to simplify analyst queries.
- Customer examples highlight rapid migrations, such as Yale New Haven Health migrating in two weeks and another achieving stability at 4 TB/day in 68 days.
