## Short Summary

In this Microsoft Ignite 2026 session, leaders from TowneBank and Files.com demonstrate how regulated financial institutions can leverage AI agents to streamline critical file transfer troubleshooting and operations. The speakers showcase a custom Model Context Protocol (MCP) server integrated with Azure API Management and Files.com, enabling developers using GitHub Copilot to perform secure, natural-language diagnostics. This setup successfully cuts down emergency troubleshooting time, eliminates manual log digging during early-morning alerts, and accelerates integration onboarding from months to days.

## Key Takeaways

- Custom MCP Server on Azure APIM: TowneBank built a custom Model Context Protocol (MCP) server hosted in Azure API Management (APIM) in front of Files.com, acting as a secure gateway for AI agents to query automation runs and logs.
- Delegated OAuth Authentication & Entra ID: The architecture uses Microsoft Entra ID with short-lived delegated OAuth tokens, ensuring zero hardcoded secrets and full traceability across both the API gateway and the Files.com backend.
- Natural-Language 4 AM Troubleshooting: Developers using GitHub Copilot can ask natural-language questions (e.g., checking failed automation templates, validating file sizes, or finding stuck files) to instantly diagnose issues during emergency on-call shifts.
- Cloud-First Streaming & Azure Storage: TowneBank replaced legacy on-premise SFTP and PowerShell scripts by mounting Azure storage accounts directly into Files.com, enabling secure file streaming without temporary storage on the SaaS platform.
- Rapid Acquisition Onboarding: By combining Files.com with Azure Logic Apps (blob triggers), TowneBank reduced the onboarding timeline for newly acquired bank infrastructures from months down to a few days (Monday to Friday).
- Comprehensive SIEM Telemetry: All activities across Files.com, Entra ID, and Azure API Management feed directly into TowneBank's SIEM so the Security Operations Center (SOC) can monitor human and agent actions.
- Human-in-the-Loop Risk Governance: Adhering to strict banking risk appetites, AI agents are restricted to read-only investigation and reporting, leaving final critical actions to human discretion.
