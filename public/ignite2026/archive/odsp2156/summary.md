## Short Summary

In session ODSP2156 at Microsoft Ignite 2026, Splashtop's Brandon Shopp and Microsoft MVP Maxime Guillemin introduced Splashtop Agentic Packer, an AI-powered app packaging workflow designed to solve slow patching caused by manual packaging bottlenecks. The demo showcased automated installer analysis, silent switch detection, packaging via the PSADT framework, install/uninstall testing, virus/malware scanning, and direct delivery to Microsoft Intune with custom user experience notifications and flexible assignment options.

## Key Takeaways

- Splashtop Agentic Packer addresses the industry statistic that 80% of organizations fail to meet the 72-hour NIST/National Center for Cybersecurity recommendation for patching actively exploited vulnerabilities due to manual packaging bottlenecks.
- The tool eliminates manual installer downloading, silent switch hunting, detection rule writing, and testing for over 1,000 pre-cataloged applications, while also allowing admins to bring and upload their own custom applications.
- It wraps applications in the PowerShell App Deployment Toolkit (PSADT) framework to deliver user experience notifications, custom countdowns, deferral options (e.g., allowing up to 3 deferrals), and forced or graceful app closing when an update is triggered.
- The automated packaging pipeline includes analyzing installers for silent switches, conducting install/uninstall testing, performing detection and detection validation, and running virus and malware scans on both the installer and the active test system.
- Admins can configure user experience templates and Intune deployment templates (including dynamic naming conventions, metadata assignment, required/available intents, and supersedence rules keeping up to 5 previous versions for rollback).
- The platform provides complete visibility and trust into automated actions through test scorecards, build logs, artifacts, audit trails, Entra single sign-on (SSO), and two-factor authentication (2FA).
- Admins retain full control over rollout by choosing deployment groups, filters for piloting, waiting periods per app update, and approval checkpoints before updates ship to production Intune environments.
