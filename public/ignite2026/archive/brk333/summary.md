## Short Summary

This Microsoft Ignite 2026 session (BRK333) details how threat research and AI power automated attack disruption across hybrid and modern environments. Microsoft and partner BlueVoyant demonstrated advanced capabilities—including Attack Disruption, Vulnerability Shielding, and the newly GA Microsoft Perception investigation agent—that successfully contain hybrid ransomware attacks in under 30 seconds and secure emerging AI agents against prompt injection and data exfiltration via Model Context Protocols (MCPs).

## Key Takeaways

- Defender's Attack Disruption automatically isolates compromised devices and disables users in seconds, stopping over 150,000 attacks per month (a 5x year-over-year increase) and reducing the average time to disrupt ransomware from 3 minutes to 30 seconds.
- Vulnerability Shielding leverages attack disruption technology to actively shield 70% of exploited vulnerabilities during active attacks and routine times, hardening attack paths and protecting vulnerable assets like SQL servers.
- The newly GA Microsoft Perception AI investigation agent automatically builds attack graphs, ingests non-Microsoft telemetry (such as AWS CloudTrail logs), and enables SOC analysts to query complex multi-source incidents using natural language instead of writing KQL queries.
- Session demonstrations highlighted real-world AI security risks where AI CRM assistants and agents connected via Model Context Protocols (MCPs) can be manipulated via jailbreak emails and markdown image requests to exfiltrate data or spread laterally between agents.
- Microsoft Security provides built-in defenses against AI-targeted threats, successfully blocking text manipulation attempts, critical leak blockages, and email ingress targeting AI agents.
- Partner insights from BlueVoyant emphasized critical operational best practices: Attack Disruption alerts must always be treated as true positives, hybrid identity sync mechanics must be monitored to prevent accounts from being inadvertently re-enabled, and security teams must coordinate closely with IT helpdesks.
- The security stack ensures thorough eradication of attacker foothoods by automatically removing unauthorized permissions added to service principals on non-human identities.
