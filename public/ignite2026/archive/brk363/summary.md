## Short Summary

In session BRK363 at Microsoft Ignite 2026, Microsoft introduced the Database Hub in Microsoft Fabric and intelligent database agents to streamline database management across hybrid, multi-cloud, and on-premises estates. Presenters Patrick LeBlanc and Charles Webb demonstrated how Database Hub centralizes fleet observability for Azure SQL, PostgreSQL, and Cosmos DB, while database agents proactively surface issues like blocking and high CPU. The session also highlighted Copilot integration in SSMS and the MSSQL/PostgreSQL extensions for VS Code to explain root causes and provide query rewrite recommendations.

## Key Takeaways

- Database Hub in Microsoft Fabric is a free centralized tool providing fleet management, security assessments, and performance observability for Azure SQL, PostgreSQL, and Cosmos DB via Azure Arc.
- Database agents feature eight initial default skills/scenarios (blocking, long-running queries, plan regression, missing indexes, high CPU, high memory, and high IO) operating non-intrusively without creating custom tables.
- Copilot integration across the Fabric portal, SSMS, and VS Code extensions enables natural language conversation with the database context to explain root causes and suggest optimized query rewrites.
- Context hand-off features allow users to click an action button in the portal to open SSMS or VS Code with the relevant server, database, and diagnostic query pre-loaded.
- Security is enforced using existing Azure RBAC permissions, ensuring users only view databases they are authorized to access, with human-in-the-loop validation required for any fixes.
- The product roadmap includes General Availability (GA) in March 2027 at FabCon US, along with multi-channel alerting (Teams, Slack), custom skill development, and Agent 365 integration.
