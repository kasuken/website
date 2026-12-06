## Short Summary

This Microsoft Ignite 2026 session explores how organizations can transform open models into domain experts by combining NVIDIA's Nemotron open models with Microsoft Foundry's new training services. Speakers from Microsoft, NVIDIA, and EY demonstrated how EY leveraged Microsoft Foundry's newly announced program training capabilities to post-train NVIDIA Nemotron 3 Ultra for enterprise spend classification. The session detailed the business challenge, custom reinforcement learning reward design, and architectural benefits that achieved superior accuracy at a fraction of traditional training costs.

## Key Takeaways

- Microsoft Foundry announced the public preview of program training, a serverless training platform billed by token that abstracts GPU infrastructure management while exposing four primitive GPU operations (sampling, forward/backward pass, optimizer step, and saving weights) for custom training loops via Python.
- NVIDIA showcased the Nemotron open model family, highlighting Nemotron 3 Ultra as a high-reasoning model that is 5x faster than competing open-source models and fully customizable via Supervised Fine-Tuning (SFT), reinforcement learning (RL), and distillation.
- EY successfully applied Microsoft Foundry's program training to post-train NVIDIA Nemotron 3 Ultra for enterprise spend classification using the 8-digit UN/SPSC taxonomy, boosting accuracy from a baseline of 55.8% to 86.6% (outperforming frontier models at 71%).
- By leveraging serverless program training instead of managing bare infrastructure, EY achieved significant cost efficiency, reducing classification costs to approximately $3 per 1,000 classifications compared to $45 per 1,000 transactions with traditional training solutions.
- EY designed a custom reinforcement learning reward model evaluating hierarchical UNSPSC code matches (segments, families, classes, and commodities) over 370 steps with 32 purchase records, achieving rapid accuracy gains within a 24-hour development window.
- Foundry enables enterprises to fully own the continuous improvement loop by integrating production observability, data curation, evaluation frameworks, and reinforcement learning environments to continuously adapt open models to proprietary business IP and data.
