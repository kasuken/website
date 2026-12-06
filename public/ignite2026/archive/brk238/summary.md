## Short Summary

In session BRK238 of Microsoft Ignite 2026, Microsoft introduced Frontier Tuning, a platform enabling enterprises to build custom enterprise learning loops that optimize AI agents, skills, and models for real-world business workflows. Presenters demonstrated how organizations can encode business processes into digital twins using Work IQ, Copilot Cowork, and GitHub Copilot, combining expert rubrics, evaluations, and tree-search-driven hill climbing. Real-world case studies from Land O'Lakes, Pearson, and EY illustrated how tuning smaller models like MAI-11 can achieve or exceed frontier quality at a fraction of the operating cost.

## Key Takeaways

- Frontier Tuning enables enterprises to create digital twins of business processes by combining Work IQ data (emails, Teams messages, SharePoint files) and subject-matter expert (SME) interviews conducted via Copilot Cowork.
- The tuning platform features advanced evaluation capabilities, including rubrics hardening, rubrics-guided tree search for generating hard test samples, and virtualized tools that prevent spurious side effects during evaluation rollouts.
- Demonstrations proved that smaller base models (such as Microsoft's MAI-11 or GPT-6 Luna) can achieve or surpass the performance of large frontier models (like GPT-5.6) through iterative skill/harness tuning and model fine-tuning.
- Real-world cost efficiency was highlighted by Pearson, where tuning an MAI model reduced task costs from $1.78 (frontier baseline) to $0.25 while maintaining high coaching quality.
- Land O'Lakes successfully utilized Frontier Tuning to automate and standardize critical sensory reports by codifying expert quality standards into rigorous evaluation rubrics.
- EY showcased an enterprise-scale Level 3 multi-agent tax advisory system utilizing a fine-tuned research tax advisor agent integrated with EY POCA knowledge bases, designed for deployment across 75,000 tax professionals globally.
- Frontier Tuning is built on top of Microsoft Foundry and integrates directly with Copilot Studio, GitHub Copilot plugins, and Agent 365 for enterprise governance.
