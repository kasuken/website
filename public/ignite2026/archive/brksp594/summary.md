## Short Summary

In this Microsoft Ignite 2026 session, leaders from Fireworks AI and PayPal demonstrate how organizations can escape single-model dependency by adopting model portfolios, advanced routing, and serverless custom training on Foundry. Presenters show that ensembles of open and closed models outperform individual frontier models while significantly reducing intelligence costs. Additionally, PayPal shares how they built custom evaluation pipelines using gateway logs to optimize developer workflows on Fireworks on Foundry.

## Key Takeaways

- **Model Portfolios and Routing (Fireworks Nexus):** Moving beyond single-model dependency to an ensemble of models using Fireworks Nexus enables higher task completion rates (up to 97.6% on DeepSuite coding tasks) while cutting costs by an average of 40% even when routing to closed models.
- **Specialized Intelligence Index (SII):** Across 479 tasks over 5 benchmarks, no single model wins more than half of all tasks, proving that selecting a portfolio of models with different task affinities optimizes both accuracy and cost-per-task.
- **PayPal's Enterprise Adoption & Evaluation Pipeline:** PayPal overcame GPU scarcity and rapid model release cycles by adopting Fireworks on Foundry on a pay-as-you-go basis, using Clio to cluster LLM gateway logs into hierarchical task taxonomies linked to Jira tickets and pull requests.
- **Serverless Per-Token Training & Multi-LoRA:** Fireworks serverless training allows organizations to train custom model adapters (Multi-LoRA) on a per-token basis rather than renting GPUs hourly, enabling behavioral customization (such as adapting models to organization-specific web design taste guidelines) for as little as $29.
- **Streamlined Custom Model Deployment in Foundry:** Enterprises spending over $15,000 a month on inference benefit from custom models, which can be seamlessly brought to Azure via a five-step process: prepare files, register model in Foundry, upload, deploy, and test in a playground.
- **System-Level Optimization & Trace Analysis:** Effective AI optimization requires evaluating the entire system—including harnesses, tools, and sub-agents—by mapping product signals (edits, retries, accepted work) to model traces rather than relying solely on generic public benchmarks.
