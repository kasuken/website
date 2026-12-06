## Short Summary

In session BRK215 at Microsoft Ignite 2026, Microsoft leaders addressed the escalating AI-accelerated threat landscape targeting on-premises servers like Exchange, SharePoint, and Skype for Business. They announced new Q1 capabilities—including automated targeted security updates, Emergency Mitigation Service (EMS) 2.0, and default configuration baselines—designed to uplift on-premise security. Additionally, they highlighted proactive defenses like Microsoft Defender HTTP request inspection and recommended best practices such as putting authenticated reverse proxies in front of internet-facing servers.

## Key Takeaways

- AI-Accelerated Exploitation: Threat actors use modern AI tools to reverse-engineer on-prem software and weaponize published CVEs within an hour of release, drastically shortening attack timelines.
- Automated Targeted Security Updates: Slated for Q1 (targeting February), Microsoft will roll out automatic security updates to ensure unpatched servers are brought within a 30-45 day patch window.
- Emergency Mitigation Service (EMS) 2.0: EMS 2.0 will be enabled by default across Exchange, SharePoint, and Skype for Business, providing broader out-of-band mitigations for active exploits.
- Defender HTTP Request Inspection: Microsoft Defender integrates with on-prem Exchange and SharePoint to inspect incoming HTTP request URLs and post bodies, blocking malicious traffic before patches are announced.
- End of Support for Legacy Exchange: Non-subscription Exchange servers reached end of support on October 31, 2026, with build systems deprecated on December 1st, as older legacy code cannot be patched under modern timelines.
- M365 Local & Simplified Configuration: Microsoft introduced M365 Local and built-in default configuration baselines to deliver cloud-like, template-driven secure deployments for on-prem estates.
- Essential Architectural Safeguards: Microsoft strongly advises pulling servers off the direct internet or deploying an authenticated reverse proxy to block unauthenticated zero-day remote code execution attempts.
