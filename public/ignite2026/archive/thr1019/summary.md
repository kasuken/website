## Short Summary

In this Microsoft Ignite 2026 live episode of Azure Friday, Scott Hanselman and Kinectify CTO Mike Calvin explore how machine learning and agentic AI help detect suspicious financial activities and money laundering in the gaming industry. Using a fictional investigation scenario featuring Walter White, they demonstrate how the Kinectify compliance platform ingests player data, monitors transactions in real time, and leverages advanced multi-agent systems to streamline compliance and risk investigations.

## Key Takeaways

- Kinectify is an anti-money laundering (AML) compliance platform tailored for the gaming industry (casinos, sports books, daily fantasy) that processes billions of transactions and terabytes of data annually.
- The platform is fully containerized on Azure Kubernetes Service (AKS), utilizing Azure Cosmos DB as an operational data store, Azure Event Hubs and Azure Service Bus for scalable data ingestion, and Microsoft Fabric for analytical workloads.
- Kinectify recently released a new agentic Know Your Customer (KYC) module built with Semantic Kernel, Microsoft Agent Framework, Python, and C#, comprising about 20 distinct AI agents working together to enrich data, analyze adverse media and legal records, and generate enhanced due diligence reports.
- To combat traditional AML false positive rates of 80-90%, Kinectify introduced a new 'deep analysis' feature that trains a custom machine learning model per tenant based on analyst dispositioning behavior, aiming to drive false positives down into single digits.
- Large Language Models (LLMs) are used selectively for summarization, explainability, and user experience, complementing rigorous traditional machine learning (decision forests trained in Azure Machine Learning) and deterministic rules rather than acting as a standalone black-box solution.
- The platform ensures high-performance elastic scalability and reliability during bursty traffic spikes by leveraging Azure Application Insights from day one for continuous telemetry, APM monitoring, and log aggregation.
