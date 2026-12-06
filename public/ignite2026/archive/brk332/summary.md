## Short Summary

This Microsoft Ignite 2026 session (BRK332) explores how unifying Microsoft Entra and Microsoft Defender bridges the operational gap between identity and security teams to stop threats faster. Speakers Yair Tor and Martin Schwarzman demonstrated integrated workflows spanning hybrid identity attacks, AI agent risk management in Agent 365, device code flow phishing, and automated posture remediation. The session highlighted how real-time risk signals, native OS telemetry, and autonomous attack disruption turn identity security into a seamless, interconnected system.

## Key Takeaways

- Unified Identity Inventory & Risk Scoring: Microsoft Entra and Microsoft Defender correlate human users, non-human identities, and third-party SaaS accounts into a unified inventory, feeding into compound risk scores that power real-time access decisions.
- Unified Agent Risk in Agent 365: Set for public preview in mid-December 2026, dynamic agent risk fuses runtime signals, blast radius, and exposure levels (such as tool permissions and user reach) to evaluate AI agent security posture.
- Dynamic Conditional Access for AI Agents: Integrating with Microsoft Graph, Work IQ, and Global Secure Access, dynamic conditional access policies can automatically block malicious agent activities, trigger human-in-the-loop approvals, or downgrade access from write to read.
- Automated Attack Disruption via OS Telemetry: Leveraging deep integration with operating system telemetry (updates to Kerberos, NTLM, RPC, and LDAP), Microsoft Defender automatically detects complex hybrid attacks (like Kerberoasting and cookie theft) and disrupts them without manual SOC intervention.
- User Self-Remediation via Identity Verification: End users flagged as high-risk can self-remediate their risk status through interactive identity verification during sign-in, lowering Entra risk scores without requiring manual IT or help desk intervention.
- Closing Attack Paths with Microsoft Perception Playbooks: Microsoft Perception orchestrates agentic playbooks (such as 'Close Identity Attack Paths') that analyze organization gaps—like enabled device code flows—and automatically propose audited conditional access policy hardening.
