## Short Summary

In this 15-minute Broadcast Stage conversation, AMD's Adrian Macias talks with a Build host about how AI development is changing for developers. He covers agentic AI, open-source ecosystems, AI PCs, and the WinML SDK work AMD is doing with Microsoft. His central message is that the cost of exploring is now close to zero, so developers should experiment with where workloads run, which modalities they use, and which devices they target. He also says that measuring the quality of agentic AI is still an open problem.

## Key Takeaways

- **From Expert to Experimenter**: Macias says the old model of committing to a plan and becoming an expert has given way to experimenting, because "the cost to explore is zero." If an approach fails, you can set the code aside and try another.
- **Three New Dimensions to Explore**: He names locality (cloud, AI PC, or a hybrid), modality (speech, vision, emotion detection, text, image and rich-media generation) and devices (CPU, GPU, and the NPUs in AI PCs). Each dimension trades off cost, power and performance.
- **Open Source as AMD's Pillar**: AMD treats open-source software and open platforms as a key pillar. In some ecosystems more outside developers contribute than AMD has developers on the codebase. The session positions Ryzen AI PCs, ROCm and Azure as the open stack.
- **WinML SDK Announcement**: AMD and Microsoft are working on the WinML SDK to reduce fragmentation across hardware and software. Developers can start at a higher level of abstraction instead of investing in low-level, hardware-specific work.
- **Local vs. Cloud Decisions**: Cost drives placement. Macias says he may run locally because tokens are expensive, or use the cloud when he wants result quality. He also cites memory cost as a design factor. Agentic AI can help make these routing choices dynamically.
- **Security via Intelligent Routing**: He calls security a platform-level concern, from user data down to networking and file access. A highlighted capability is routing that keeps personal information local on an AI PC while still using cloud foundation models when needed.
- **Dynamic, Adaptive Software**: He expects applications in the next six months to adapt to users as they interact, rather than ship static features. Developers will also need to think about orchestration across multi-agent ecosystems.
- **Redefining Quality**: Quality has moved from simple model accuracy, to LLM task evaluation, to agentic AI. For agentic AI there is no deterministic way to judge whether an agent routes data or makes decisions well, so new measures have to be invented.
