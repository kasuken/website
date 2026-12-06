## Short Summary

Session BRK392 at Microsoft Ignite 2026 outlines Windows security modernization initiatives designed to protect applications and devices through proactive safeguards. Speakers demonstrated Windows Baseline Protection—which enforces key hardware and driver security standards with a near one-click experience and developer APIs—alongside migrations away from legacy NTLM authentication toward Kerberos, iacurb, and local KDC. Additional announcements included Admin Protection for just-in-time privilege elevation, affordable Azure artifact signing, and the upcoming Windows Developer Portal.

## Key Takeaways

- Windows Baseline Protection enforces 8 core hardware and driver security standards across Windows 11 devices, configurable via Intune/M365 Admin Center and the Windows Settings app, and checkable via readiness audit APIs and Azure Attestation.
- Adobe's Consumer Trust Team demonstrated how they collaborate with Microsoft using baseline protection and genuine service integration to proactively block counterfeit software and bad actors before installation.
- Enhanced NTLM auditing has been backported to Windows Server 2019 and 2022, accompanied by new granular NTLM blocking policies in Windows Insiders and the upcoming December release of iacurb and local KDC to enable Kerberos authentication without direct domain controller line-of-sight.
- Admin Protection (made generally available at the conference) allows administrators to run with standard user rights by default, granting temporary elevated privileges just-in-time via Windows Hello only when required by specific tasks.
- Azure artifact signing (starting at $10/month) simplifies cloud-backed code signing to establish application reputation with Smart App Control, supported by an upcoming Windows Developer Portal in private preview for preloading keys, crash analytics, and security notifications.
- Service deprivileging initiatives are underway to refactor system services down the privilege ladder away from the high-risk SYSTEM account to more secure operating states.
