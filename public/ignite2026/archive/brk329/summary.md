## Short Summary

Microsoft Ignite 2026 session BRK329 explores how organizations must prioritize data readiness as AI agents and users rapidly access exponential volumes of enterprise data. Shilpa and Erin demonstrated how Microsoft Purview provides a native, boundary-contained solution to discover, classify, protect, and monitor sensitive data across human workflows and AI interactions. The session highlighted major new capabilities including AI-enhanced out-of-box classifiers, unified classification management, expanded auto-labeling scale, and new Data Loss Prevention (DLP) controls for Copilot grounding and local AI agents.

## Key Takeaways

- Microsoft Purview Data Security Posture Management (DSPM) provides a centralized dashboard with outcome-driven objectives and risk assessments to identify oversharing risks and Copilot interactions involving sensitive information.
- Microsoft announced high-precision enhancements to its top 100 out-of-box Sensitive Information Types (SITs) using an automated classifier factory to reduce false positives and false negatives at scale.
- A new unified classification management experience (in public preview) brings together out-of-box SITs, custom SITs, trainable classifiers, exact data match (EDM), and document fingerprinting into a single interface.
- Auto-labeling policies received major scalability boosts, supporting 500K files (up from 100K) and simulation testing up to 20 million files, alongside automated default labeling for untouched files in high-priority SharePoint libraries.
- DLP for Copilot grounding now supports Sensitive Information Types (SITs) natively even on unlabeled data, preventing Copilot from grounding responses on sensitive information without requiring prior manual labeling.
- DLP policy controls have been extended to local AI agents (such as Claude Code) via an agent picker, blocking unauthorized prompts and file reads containing sensitive SITs.
- Purview alerts (from Insider Risk Management and DLP) integrate directly with Microsoft Defender XDR and advanced hunting tables, providing unified incident investigation and adaptive protection controls based on user risk levels.
