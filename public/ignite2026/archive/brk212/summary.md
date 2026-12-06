## Short Summary

Microsoft Ignite 2026 session BRK212 explores how organizations can securely adopt Microsoft's first-party Autopilot and autonomous agents at scale using four core zero-trust principles: unique identification, bounded access and governance, continuous protection, and transparency/auditability. The speakers demonstrated how existing enterprise security infrastructure—including Microsoft Entra, Purview, Defender, and Microsoft Agent 365—can be leveraged to manage agent identities, access packages, threat protection, and detailed audit logs. The session highlights that securing autonomous agents reuses 80-90% of established best practices used for human employees and contractors.

## Key Takeaways

- Four Core Trust Principles: Establishing enterprise trust in autonomous agents requires unique identification, bounded access and governance, continuous protection against internal/external risks, and auditability/transparency.
- Autopilot Architecture & Independent Identity: Built on Microsoft Autopilot foundations, agents run inside isolated untrusted containers (using OpenClaw) managed by a trusted multi-tenant service, and possess their own unique Microsoft Entra identity with dedicated email addresses, Teams @mention handles, and OneDrive storage.
- Vendor Management Operating Model: Enterprises can extend their existing third-party vendor management operating models—assigning human employee sponsors and owners—to govern autonomous agents without needing entirely new SecOps workflows.
- Least Privilege Access via Microsoft Entra Governance: IT administrators can grant agents time-bound permissions using Microsoft Entra access packages (such as finance month-close packages) that automatically revoke access after expiration unless renewed.
- Continuous Protection with Defender and Purview: Microsoft Defender monitors runtime activity, blocks prompt injection risks, and tracks security incidents, while Microsoft Purview enforces Data Loss Prevention (DLP) and sensitivity label policies on agent file access.
- Comprehensive Observability and Auditing: Using Microsoft Agent 365, Defender advanced hunting, and Purview's AI activities view, security teams can inspect sign-in logs, trace execution timelines, export exhaustive audit logs to SIEM tools, and selectively block individual rogue agents in real time.
