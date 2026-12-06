## Short Summary

In the Microsoft Ignite 2026 session "THR1010: RAG: Two years later," speaker Spencer Schneidenbach discusses the evolution of Retrieval-Augmented Generation (RAG) into advanced "agentic search." He demonstrates how modern capabilities like 1-million-token context windows, pre-answer reasoning, and sub-agents enable AI to synthesize insights across structured databases and unstructured document stores. Using a hospital work-order system demo deployed in Microsoft Foundry and a healthcare analytics case study, he illustrates how these advancements drive massive time savings and business value.

## Key Takeaways

- Evolution to Agentic Search: Modern RAG has transitioned from static keyword/embedding queries to "agentic search," where LLMs dynamically plan, invoke tools, and reason through multi-step investigations before answering.
- Expanded Context Windows and Reliability: Context windows have grown from 256k to 1 million tokens with significantly improved attention span, virtually eliminating context drift and allowing reliable processing of vast amounts of data.
- Microsoft Foundry and Copilot Deployment: Developers can build custom RAG agents with database and document tools in Microsoft Foundry and publish them directly to Microsoft Copilot while maintaining enterprise authorization flow-through via Entra ID.
- Cross-System Data Blending: Demos showcased agents combining structured data (Postgres databases tracking 50,000 hospital work orders) with unstructured document stores (vendor contracts and SLAs) to identify root operational bottlenecks and vendor compliance issues.
- Measurable Business ROI and Productivity: In client implementations for healthcare data analytics analyzing millions of service calls, agentic search achieved an 80% conservative reduction in time spent finding insights, significantly boosting employee productivity and software license revenue.
- Macro-to-Micro Reasoning: Frontier models leverage pre-answer thinking to examine macro-level trends across entire tenants and seamlessly drill down to micro-level evidence, extracting exact customer quotes and specific conversation records.
