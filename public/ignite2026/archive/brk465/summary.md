## Short Summary

In session BRK465 at Microsoft Ignite 2026, presenters from Microsoft and Kantar demonstrated how agentic AI and cloud engineering accelerate creative advertising workflows from days to hours. The session showcased end-to-end optimization loops (score → recommend → generate → re-evaluate) for both static images and videos using Kantar's Link AI integrated with Azure, Dapper workflow, Azure Content Understanding, and Azure Foundry. Through these agentic systems, brands can automatically optimize ad effectiveness dimensions like memorability, branding, and conversion at scale.

## Key Takeaways

- Kantars Link AI, a proprietary deep learning grader trained on 35 years of data and 300,000+ tested ads, evaluates ad effectiveness across six key dimensions (memorability, branding, messaging, differentiation, meaningfulness, and conversion).
- The production engineering architecture leverages Azure Kubernetes Service (AKS), Dapper workflow for durable long-running workflows, and Azure Service Bus priority queues to achieve a 99.9% success rate and handle massive loads.
- Performance metrics achieved in production include a 20x improvement in batch processing (reducing time from days to hours), a 6x speedup for single video processing (under 2 minutes), a 4x reduction in operational costs, and an 8x inference improvement across more than 220,000 scored assets.
- Azure Content Understanding (ACU) is utilized in video optimization loops to automatically segment videos into scenes and decode temporal data for scene-level recommendations.
- Azure Foundry governs the underlying AI workflows, leveraging Azure OpenAI Service models for reasoning and multimodal generation.
- The system employs a siloed agentic task pattern where multiple agents independently generate recommendations that are then filtered and deduplicated by a recommendation aggregator to ensure consistency and prevent stochastic drift.
- Robust evaluation loops—combining automated LLMs-as-a-judge with subject matter expert (SME) calibrations—maintain strict quality control and functional reliability across component upgrades.
