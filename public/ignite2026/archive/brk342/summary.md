## Short Summary

Microsoft Ignite 2026 session BRK342 explores how Microsoft Purview secures data and manages AI risks for Microsoft Copilot Chat and Cowork. Speakers Nathalia Borges and Ran Maron demonstrate how AI amplifies underlying data exposure risks and highlight Purview's native integration within M365 to discover sensitive data, enforce protection guardrails, audit interactions, and maintain compliance. Key announcements include sensitive information type (SIT)-based grounding and prompt protection starting January 2027.

## Key Takeaways

- Data Security Posture Management (DSPM): Unified management dashboard to identify overexposed SharePoint sites, track sensitive classification trends, and monitor risky AI interactions across the M365 and Fabric data estate.
- Data Risk Assessment & Oversharing Analysis: Tools to evaluate the volume of files shared with everyone, internally, or externally across sites, drilling down into specific site risks like unlabeled sensitive information.
- Enhanced Built-In Classifiers: Upgraded accuracy for top 100 built-in sensitive information types (SITs) using context (e.g., distinguishing secretive R&D drug development DEA numbers from supply chain shipping numbers) without manual tuning.
- SIT-Based Grounding (Announced for January 2027): Ability to create Data Loss Prevention (DLP) policies that prevent Copilot from grounding responses on sensitive data based on SITs, even if the source files are unlabeled.
- Expanded Prompt Protection (Announced for January 2027): Extension of Copilot DLP policies to block user prompts that include files or file links containing sensitive information types.
- Insider Risk Management & Adaptive Protection: Spotting risky AI sequential behaviors (such as repeated unauthorized access attempts or prompt injections) and automatically adjusting access via integration with Entra Conditional Access and Microsoft Defender XDR.
- Compliance Manager & Data Lifecycle Management: Access to nearly 400 global regulatory templates (including the EU AI Act) and general availability of data lifecycle management extending to Copilot to audit, retain, and investigate prompts and responses as business content.
