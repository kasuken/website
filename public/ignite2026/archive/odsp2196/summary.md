## Short Summary

Session ODSP2196 at Microsoft Ignite 2026 presented Foxit's AI, security, and Microsoft 365 integrations, detailing how employees can utilize AI tools on documents while IT maintains control. Speakers Lisa Caudillo and Connor Porter demonstrated Foxit AI Assistant running via cloud models (including Azure OpenAI from Microsoft Foundry), on-device small language models (from Microsoft Foundry Local), or custom endpoints, alongside Foxit Workspace and rollouts via Microsoft Entra ID, Intune, and Purview.

## Key Takeaways

- Foxit AI Assistant operates in three modes: cloud (including Azure OpenAI from Microsoft Foundry), on-device (small language models from the Microsoft Foundry Local catalog requiring no separate purchase or AI credits), and custom IT-chosen OpenAI-compatible endpoints.
- Foxit commits that customer documents, fonts, and outputs are never used to train or fine-tune models without explicit authorization.
- Foxit Workspace aggregates Microsoft 365 content from OneDrive, Outlook mail, calendar, and Teams chats into unified projects, utilizing read-only Microsoft Graph connectors where Teams channel posts require admin approval in Entra ID and local snapshot imports ensure Workspace edits never sync back to M365.
- IT administrators can configure SAML single sign-on, group connections, and automatic license assignment for Foxit PDF Editor Pro Plus using Microsoft Entra ID and the Foxit admin console with directory provisioning.
- Foxit PDF Editor can be deployed and managed via Microsoft Intune as a Win32 app package using recommended command-line transforms, MSI detection rules, and deployment policies.
- Foxit PDF Editor integrates with Microsoft Purview Information Protection, allowing users to apply sensitivity labels directly to documents (such as 'personal') that persist upon checking back into SharePoint.
- Foxit users with a standard account receive 300 AI credits per month (expandable via a 2,000-credit add-on), while local on-device and custom endpoint tasks do not consume any Foxit AI credits.
