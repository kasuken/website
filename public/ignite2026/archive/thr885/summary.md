## Short Summary

In session THR885 at Microsoft Ignite 2026, Principal Product Manager Jared Hall demonstrated how Dynamics 365 ERP integrates with agent foundations using the Model Context Protocol (MCP) and Work IQ. The session highlighted major updates including version 10.51 security enhancements for granular agent permissions, performance optimizations, and the public preview of ERP 'business skills' and AI metadata descriptions. Attendees saw practical demonstrations of agents performing complex inventory and cash flow analyses and automatically generating shareable business skills.

## Key Takeaways

- Version 10.51 Security Overhaul: Introduces granular security profiles allowing administrators to define separate roles, duties, and privileges for users accessing F&O via AI agents versus traditional UI applications.
- Public Preview of Business Skills: Released in version 10.0.51, business skills encapsulate organizational policies and procedures, secured by the F&O security model and shareable across roles and agent harnesses.
- AOT Node for ISVs: Business skills can now be defined as a new node in the Application Object Tree (AOT), enabling ISVs and Microsoft to ship built-in agent intelligence alongside standard forms and classes.
- Work IQ Integration: Combines read-only queries across 42 common entities (via ACS/Dataverse search using the 'Ask' tool) with full transactional ERP MCP access (650,000 operations via 'do action') in Work IQ.
- AI Metadata Descriptions: Makers can augment application metadata (column names and tool tips) with AI descriptions to help agents more accurately understand and select ERP data objects.
- MCP Server Enhancements: Recent and upcoming updates bring significant performance speedups, deep links in API responses, attachment support, downloadable resources, and configurable MCP settings.
- Cross-Harness Support: ERP agent foundations integrate seamlessly with Copilot Studio, GitHub, and Cowork, allowing natural language prompts to drive complex analyses and automated skill creation.
