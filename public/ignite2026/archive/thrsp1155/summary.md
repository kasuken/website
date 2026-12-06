## Short Summary

In session THRSP1155 at Microsoft Ignite 2026, Malavika from Lovable demonstrated how organizations can combine Lovable's AI-powered app creation platform with the Microsoft ecosystem. The session explored flexible deployment paths—ranging from Lovable Cloud and Copilot Managed Runtime to the private preview of "Deploy on Azure" (Bring Your Own Cloud)—enabling teams to build rapidly while maintaining enterprise security and governance. A live demonstration showcased a supplier statement desk integrating Outlook, SharePoint, Excel, Microsoft Fabric, and Teams.

## Key Takeaways

- Four Key Microsoft Interface Integrations: Lovable integrates with Microsoft Graph (unified Office 365 API via OAuth), Copilot Managed Runtime (publishing single-page apps governed like Power Apps), Fabric API (allowing apps to query lakehouses/data warehouses without a separate backend), and Microsoft Entra ID/GitHub (for SSO and code sync).
- Three Tiered Deployment Options: Enterprises can choose between Lovable Cloud (for prototyping), Copilot Managed Runtime (for Office 365 tenant data isolation within 20 minutes setup), and "Deploy on Azure" (Bring Your Own Cloud solution currently in private preview).
- "Deploy on Azure" Architecture: The BYOC private preview runs the Lovable data plane on Azure Kubernetes Service (AKS), static assets in Blob storage (TanStack apps), dynamic compute via Azure Functions, and Azure Database for PostgreSQL inside a dedicated VNet with VNet peering.
- Real-World Supplier Statement Desk Demo: Demonstrated an automated workflow that reads shared Outlook inboxes, matches line items against SharePoint, Excel, and Fabric ledgers, flags mismatched invoices, and integrates directly with Microsoft Teams.
- Centralized Enterprise Governance: Organizations manage user access centrally through Entra ID and enforce data guardrails, ensuring citizen developers operate within strict security perimeters.
- Broad Enterprise Traction: Over 40,000 businesses and 70 million projects utilize Lovable—including major enterprises like Microsoft, Deutsche Telekom, and NVIDIA—building everything from finance workflows to legal contract renewal platforms.
