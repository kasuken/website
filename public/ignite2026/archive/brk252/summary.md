## Short Summary

Microsoft Ignite 2026 session BRK252 demonstrated how Microsoft Foundry unites managed and programmed training, reinforcement learning, and Reinforcement Learning Environments (RLE) to turn production data into continuous AI agent improvement. The session announced broad expansions to Foundry's training catalog—including open-weight models (Qwen, Muse/Mistral, Nematron) and Microsoft's new MAI model family (such as MAI Code 1.1 Flash)—and featured real-world case studies from DocuSign and Heidi Health showing massive cost savings and accuracy gains.

## Key Takeaways

- Managed vs. Programmed Training: Foundry provides 'managed training' for fire-and-forget pre-defined recipes (SFT, DPO, RL) and 'programmed training' for granular control over training loops and weight optimization while Foundry manages serverless GPUs via the Tinker API.
- Reinforcement Learning Environments (RLE): RLE acts as a business task simulator (supporting Harbor, OpenAI, JSONL task formats and Gym/BYOH harnesses) that packages domain knowledge, tasks, and Python graders so agents can learn multi-step workflows and iteratively hill-climb.
- New Model Catalog & MAI Models: Foundry expanded fine-tuning support beyond OpenAI to open-weight models (Qwen, Muse/Mistral, Nematron) and Microsoft's proprietary MAI models (debuting with MAI Code 1.1 Flash), optimized for high specialization and cost efficiency.
- Managed Compute General Availability: Foundry's GA of managed compute enables organizations to own GPU deployments and efficiently serve base models alongside LoRa and RFT adapters (SFT and reinforcement fine-tuning weights).
- DocuSign Agreement Manager Case Study: DocuSign utilized SFT (LoRa) and RFT (using GRPO optimization and Python graders) with MAI Code 1.1 Flash to process millions of daily agreements, cutting training dataset requirements by 80% and boosting reasoning F1 scores by 3-18%.
- Heidi Health Clinical Scribe Case Study: Heidi Health—handling 2.7 million weekly consultations across Canada, UK, Australia, and New Zealand—used Microsoft Foundry RL training in under 40 hours to achieve 10x lower inference costs (saving millions monthly), faster latency, and strict healthcare compliance.
- Production Code Review Demonstration: A live code review demo illustrated how training smaller models (like Qwen) with SFT and RFT on GitHub PR traces significantly reduces token consumption and tool call counts while outperforming base models.
