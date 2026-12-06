## Short Summary

In this Microsoft Ignite 2026 session, Matt Gordon demonstrates how to build an event-driven, agent-ready data architecture by combining Azure SQL Hyperscale change event streaming with Microsoft Fabric's Real-Time Intelligence and Activator. The session explores moving away from fragile batch ETL and slow change data capture (CDC) toward real-time transactional event publishing. A live demonstration showcased simulating ticket sale anomalies, detecting them natively in Fabric Event House using Kusto Query Language (KQL), and triggering automated governance actions.

## Key Takeaways

- Azure SQL Change Event Streaming (CES) is a push-based preview feature for Azure SQL and SQL Server 2025 that immediately publishes transactional commits as cloud events tagged with transaction IDs.
- The four core principles defining agent-ready data are freshness (real-time availability), grounding (guarded by rules and facts), isolation (such as storage in Kusto-powered Event Houses), and actionability.
- Unlike polling-based Change Data Capture (CDC), Change Event Streaming (CES) pushes changes instantly upon commit with minimal database overhead and clear transaction correlation.
- Microsoft Fabric Event House utilizes the high-performance Kusto engine and KQL, featuring built-in functions like series_decompose_anomaly to detect fraudulent or anomalous data spikes visually and numerically.
- Microsoft Fabric Activator closes the insight-to-action loop by watching for specific threshold conditions and automatically triggering Microsoft Teams alerts, API calls, notebook execution, or Azure AI Foundry agent workflows.
- Best practices emphasize keeping AI agents off the core transactional database system of record (Azure SQL) and routing events into Fabric for safe, governed agentic operations.
