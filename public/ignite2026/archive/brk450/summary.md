## Short Summary

In session BRK450 at Microsoft Ignite 2026, Bob Ward demonstrated how Azure Local and Microsoft Foundry Local enable organizations to run modern, secure AI-powered applications and SQL Server workloads entirely on-premises in connected or air-gapped environments. The presentation showcased a practical regional care transfer center application leveraging SQL Server 2025's in-engine vector search, REST endpoints, regular expression support, and Ledger tamper-evident audit tables to integrate with local AI models. Additionally, local AI integration for management tools like SQL Server Management Studio (SSMS) and VS Code via GitHub Copilot was highlighted to provide a complete sovereign cloud-consistent developer experience.

## Key Takeaways

- Azure Local provides a cloud-consistent infrastructure running on-prem via OEM partners (Lenovo, Dell, HP) that supports virtual machines, Azure Virtual Desktop, Azure Kubernetes Service (AKS), and can operate in either a cloud-connected or completely air-gapped disconnected scenario.
- SQL Server 2025 introduces native vector data types, vector indices, and in-engine vector similarity search, allowing developers to execute semantic searches directly via T-SQL without external middleware.
- SQL Server supports native REST capabilities and integration with Foundry Local (hosted on AKS with GPUs), enabling secure Retrieval-Augmented Generation (RAG) patterns entirely inside stored procedures.
- SQL Server Ledger provides tamper-evident, immutable append-only audit tables that securely record all AI interactions, prompts, and responses even against database administrator tampering.
- SQL Server 2025 includes advanced T-SQL capabilities such as native JSON data types and regular expression matching to extract unstructured signals from text data like paramedic narratives.
- Developer tooling enhancements bring local AI capabilities to SQL Server Management Studio (SSMS) for automated deadlock analysis using extended events and to VS Code for schema visualization and chat via GitHub Copilot connected to Foundry Local models.
- Licensing for Azure Local can utilize existing Windows Server Datacenter Software Assurance via Azure Hybrid Benefits (requiring a 30-day connection), while SQL Server maintains standard licensing models with optional pay-as-you-go billing via Azure Arc.
