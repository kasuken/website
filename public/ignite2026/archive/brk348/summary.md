## Short Summary

Microsoft Purview session BRK348 explores how organizations can scale data security and confidently adopt Copilot by moving from understanding sensitive data to automatically protecting it. The speakers detailed end-to-end capabilities across content extraction, AI-powered classification quality (using precision and recall), and policy enforcement. Major announcements included the inclusion of Recurring Classification refreshes in E5 licenses, 5x auto-labeling scalability improvements, the Unified Classifier Experience, and direct SIT-based DLP for Copilot grounding.

## Key Takeaways

- Recurring Classification Refresh Included in E5: Automated baseline scans and twice-a-year classification refreshes are now included in E5 licenses at no extra charge, keeping older untouched files continuously evaluated as classifiers evolve.
- AI-Driven Classifier Factory & Metrics: Microsoft utilizes an automated GPU-powered classifier factory to optimize built-in Sensitive Information Types (SITs) by focusing on precision and recall to minimize false positives and false negatives.
- Unified Classifier Experience (Public Preview): A centralized management page that brings all classifiers together, displaying their status, classified items count, and direct links to affected policies.
- 5x Auto-Labeling Scalability: Auto-labeling throughput increased from 100k to 500k files per day, and simulation mode capacity scaled from 4 million to 20 million items to handle tenant-wide data growth.
- Default Library Labels for All Files: Default library labels can now be combined with auto-labeling policies to apply default sensitivity labels to all existing unlabeled files across the estate, not just newly created ones.
- SIT-Based DLP for Copilot Grounding: Administrators can directly use Sensitive Information Types (SITs) as conditions in Data Loss Prevention (DLP) policies to block sensitive data from being surfaced in Copilot interactions without requiring a manual sensitivity label first.
