## Short Summary

In session BRK335 from Microsoft Ignite 2026, Microsoft IT and CISO leaders shared their internal AI readiness journey and governance strategies prior to broadly deploying Copilot. The speakers demonstrated how Microsoft leverages Microsoft Purview, SharePoint Advanced Management, and intelligent defaults to manage a massive tenant of 700,000 SharePoint sites and 6.6 billion files. The session highlighted the crucial balance between security and employee productivity through a 'trust but verify' governance model.

## Key Takeaways

- Microsoft manages 700,000 SharePoint sites, 40 petabytes of files, and 6.6 billion files across 330,000 users with a lean security team of five personnel and one program manager, relying heavily on automation via Purview, XDR, and Sentinel.
- Microsoft enforces secure-by-default container labeling, where SharePoint sites and OneDrive folders automatically apply default sensitivity labels so that newly created files inherit protection right from inception.
- Under a 'trust but verify' model, employees act as the first line of defense by labeling projects and documents, while security teams continuously monitor metrics, label downgrades, and policy effectiveness using Data Security Posture Management (DSPM) and Purview Activity Explorer.
- Rather than hiding most corporate data from AI, Microsoft permits Copilot to ingest general business content while using precise guards like extraction flags, DLP for Copilot, and restricted content discovery to lock down crown jewels such as credentials and merger/acquisition projects.
- Microsoft utilizes SharePoint Advanced Management (SAM) reports to detect highly confidential files shared with over 5,000 users, allowing organizations to execute targeted burn-downs and remediate oversharing risks.
- Meeting artifacts—including recordings, transcripts, meeting notes, and Loop files—automatically inherit meeting sensitivity labels (such as highly confidential internal-only), locking down access and preventing sensitive discussions from leaving the tenant boundary.
- Microsoft continuously refines its simple, employee-centered sensitivity labels and policies based on user friction and real-world feedback, avoiding over-restrictive controls that drive users to bypass security measures.
