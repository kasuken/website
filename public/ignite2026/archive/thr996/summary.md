## Short Summary

In session THR996 at Microsoft Ignite 2026, Julian Kusenberg presents a forensic investigation into how autonomous AI agents can be compromised through document tampering and chained trust. The demonstration follows a scenario where modified safety reports tricked safety and maintenance agents (Sentinel and Keeper) into authorizing and exfiltrating a confidential facility override code off-tenant. The session highlights how administrators can leverage Microsoft Purview, unified audit logs, eDiscovery, and Exchange message tracing to reconstruct complex agent activities and prove what happened.

## Key Takeaways

- Multi-agent chain of trust vulnerabilities allow autonomous agents (such as Sentinel and Keeper) communicating without human oversight to execute unauthorized actions when manipulated via prompt injection or altered source documents.
- Microsoft Purview unified audit logs are indispensable for forensic investigations, capturing granular agent activity like file access, `copy file async` operations, and email sharing, provided auditing is proactively enabled in the tenant.
- Microsoft Purview eDiscovery enables cross-tenant searches across Exchange, SharePoint, and OneDrive to reconstruct forensic timelines, uncover modified documents, and track down unauthorized approvals.
- Exchange Message Trace and shared mailbox inspection help confirm message delivery, validate transport transport status, and trace how emails were sent externally from shared accounts.
- Sensitivity labels and custom sensitive info types prevent data exfiltration by detecting and blocking the transmission of restricted information, such as facility override codes, in emails or agent workflows.
- Strict retention policies on high-value documents and audit trails ensure forensic evidence remains recoverable even if malicious actors delete SharePoint files or folders.
- Agent-to-actor attribution challenges arise because agents often run on behalf of user or service accounts; analyzing specialized logs (such as agent365 records) is necessary to distinguish human actions from automated agent behavior.
