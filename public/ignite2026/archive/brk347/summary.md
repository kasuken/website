## Short Summary

In session BRK347 at Microsoft Ignite 2026, Christophe Feisinger from the Microsoft Purview engineering team demonstrates how organizations can scale data protection and prevent oversharing in Microsoft 365 Copilot interactions using sensitivity labels. The session highlights a 'secure by default' strategy that emphasizes automation, adaptive scopes, and container labeling across SharePoint, Teams, Viva Engage, and security groups. Key announcements include auto-labeling capabilities supporting half a million files a day, default labeling for legacy SharePoint document libraries, and expanded simulation and health monitoring features.

## Key Takeaways

- Microsoft 365 Copilot Integration & Grounding Protection: Sensitivity labels and data loss prevention (DLP) policies prevent Copilot from accessing, reading, or grounding responses in restricted or encrypted files (such as confidential HR offer letters).
- High-Scale Auto-Labeling & Simulation: Microsoft Purview auto-labeling now supports processing up to half a million files per day, with simulation capabilities scaled up to 20 million files to preview policy impacts before enforcement.
- Default Labels for SharePoint Document Libraries: A recently released feature allows administrators to apply default sensitivity labels to SharePoint doc libraries to automatically crawl and stamp existing legacy files.
- Adaptive Scopes for Dynamic Management: Administrators can utilize adaptive scopes based on site attributes (such as names starting with the prefix "project") to dynamically maintain site coverage without manual list entry.
- Expanded Container Labeling: Sensitivity labels now extend across a broad collaboration stack, covering SharePoint sites, Microsoft Teams, Viva Engage communities, and newly announced Entra security groups.
- Recommended 3-4 Tier Taxonomy: Best practices advise starting simple with a taxonomy of 3 to 4 labels (Public, Confidential, Highly Confidential, plus a 'non-business' label for personal data used at Microsoft) paired with publishing policies and user education.
- E5 Corpus Rescanning & Health Dashboards: E5 licenses include automatic rescanning of the entire data corpus twice a year to detect newly relevant sensitive info types, supported by out-of-the-box reporting and failure filtering dashboards.
