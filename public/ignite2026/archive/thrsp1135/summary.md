## Short Summary

Microsoft Ignite 2026 session THRSP1135 demonstrates how to ground AI agents directly on enterprise unstructured file data stored in Azure NetApp Files without making duplicate copies, thereby eliminating the 'copy tax'. The session highlights zero-copy access via Blob Access Points for Microsoft Foundry and Microsoft 365 Copilot, as well as natural language infrastructure management at scale using an MCP Server in VS Code with GitHub Copilot.

## Key Takeaways

- Azure NetApp Files serves as a Microsoft first-party platform service providing native NFS/SMB file operations and an Object REST API, exposing file data through object semantics without data duplication.
- The Blob Access Point (a new virtualization layer in Azure Storage) transparently translates Azure NetApp Files data so services like OneLake and Azure AI Search can access it via standard Blob APIs without creating copies.
- Contoso Wind Farm scenario demonstrated inspecting turbine T14's blade crack, where a Microsoft Foundry agent grounded on Azure NetApp Files cited actual source inspection reports (IR2291) and reflected live repair updates (RS0147) instantly without data synchronization pipelines.
- The same grounded Microsoft Foundry agent was integrated directly into Microsoft 365 Copilot for site operations manager Sam, enabling queries like 'Which turbines can't run and why?' directly in daily workflows.
- Platform engineers can manage Azure NetApp Files infrastructure at scale in natural language using GitHub Copilot in VS Code connected to the Azure MCP Server (e.g., querying capacity and scaling provisioned capacity or throughput entitlement).
- Eliminating data duplication removes the four bills associated with the copy tax: storage for duplicate data, data sync pipelines, separate governance, and the added risk/cost of stale copies.
- Azure NetApp Files supports hybrid mobility and on-premises replication/caching, allowing customers to bring on-prem unstructured data into the same unified, governed Azure NetApp Files experience.
