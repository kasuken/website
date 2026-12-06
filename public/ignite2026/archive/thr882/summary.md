## Short Summary

Microsoft Ignite 2026 session THR882 introduced 'Database Agent', an AI-powered experience designed to automate evidence gathering, diagnosis, and recommendations for database performance issues. Presented by Brian Holt, the session demonstrated how Database Agent works proactively and reactively in Visual Studio Code (integrated via the Postgres extension and MCP servers) to help engineers transition from gathering evidence to making controlled remediation decisions. Highlights included automated root-cause analysis, GitHub issue generation for long-term fixes, and future support for safe, opt-in automated remediation using pre-vetted Microsoft playbooks.

## Key Takeaways

- Database Agent automates evidence gathering during incidents (such as 2 AM alerts), collecting metrics, logs, query statistics, and internal Azure logs so on-call engineers can skip manual data collection and focus immediately on decision-making.
- The tool integrates directly into Visual Studio Code via the Azure/Postgres extension, providing an interactive performance dashboard, AI-driven explanations ('magic sparkles'), and context-aware MCP (Model Context Protocol) server support.
- Database Agent currently supports Azure Database for PostgreSQL and upcoming Fabric PostgreSQL, with SQL Server support available and Horizon DB coming soon.
- Engineers can seamlessly convert database agent investigations into detailed GitHub issues, which can automatically assign GitHub Copilot to generate pull requests updating infrastructure-as-code (Terraform, Bicep, ARM).
- The system is built on a zero-trust design where the agent never has direct write access to execute arbitrary commands on the database; instead, humans retain final judgment or opt into safe, deterministic low-impact playbooks (like auto-vacuuming) written by Microsoft engineers.
- Database Agent supports multi-phased remediation strategies, accommodating immediate fixes (e.g., killing a bad query or running a concurrent index creation), 8 AM code fixes, and long-term capacity adjustments.
- Database Agent operates via proactive health checks and reactive investigations, backed by 31 tested failure scenario playbooks at launch with plans to scale to around 150.
