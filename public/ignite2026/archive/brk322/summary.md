## Short Summary

Microsoft Ignite 2026 session BRK322 introduced Microsoft Perception for IT, an agentic security system designed to bridge the gap between security (SOC) and IT administration by turning vulnerability intelligence into automated, human-approved endpoint remediation. Presenters Alamshad Alemu and Ankur Goyal demonstrated how green-team and explorer agents integrate directly inside Microsoft Intune to enable natural language investigations, dynamic custom reporting, and automated vulnerability patching. The session announced the limited public preview of these new capabilities within Intune.

## Key Takeaways

- Microsoft Perception coordinates specialized red, blue, and green team agents to continuously strengthen security posture and bring machine-speed execution directly to IT administration in Microsoft Intune.
- Natural language insights (powered by the underlying Explorer agent) allow IT admins to query device state, investigate non-compliance, and identify estate-wide patterns (such as devices failing a specific policy) without writing complex KQL queries.
- Dynamic custom reports save investigations, raw data grids, and charts so they automatically rerun on fresh device data every time they are opened, providing lasting evidence and tracking burndown rates.
- The vulnerability remediation agent correlates Microsoft Defender risk findings with Microsoft Intune, evaluating CVE severity, internet-facing context, and fuzzy-matching vulnerable software to managed apps to generate prioritized remediation plans.
- Human-in-the-loop guardrails ensure that while agents handle reasoning and plan generation, changes require explicit IT admin review, custom deployment rings, and optional multi-admin approval before execution.
- Microsoft announced the limited public preview for Perception's natural language insights, custom reports, and the vulnerability remediation agent in Intune, with customer onboarding available via preview sign-up.
