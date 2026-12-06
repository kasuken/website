## Short Summary

In Microsoft Ignite 2026 session THR862, Microsoft Foundry and GitHub speakers explored how prompt caching simultaneously reduces AI application latency, increases throughput, and cuts costs by optimizing the prefill phase and KV state storage. They demonstrated real-world success, such as GitHub Copilot achieving over 90% cache hit rates and a 68% cost reduction for users, while detailing Azure Foundry platform features like smart affinity routing, tiered caching, and explicit prompt controls.

## Key Takeaways

- GitHub Copilot achieved an average cache hit rate over 90% and reduced user costs by 68% for the same prompts and models through combined client-side and platform optimizations.
- Major enterprise customers like ByteDance/TikTok maintain sustained cache hit rates above 90%, while Meta achieves 98% to nearly 100% hit rates by optimizing prompt cache keys and routing.
- Azure Foundry incorporates advanced platform features including smart affinity routing for session stickiness, load balancing to mitigate GPU queue bottlenecks, and an advisor tool comparing actual versus attainable cache rates.
- Azure implements a tiered cache infrastructure spanning scarce GPU memory, CPU memory, and local GPU machine SSDs to handle intermediate KV states without expensive recomputation.
- Azure provides three distinct caching tiers: Implicit caching (default in-memory, 10-15 minutes), Extended caching (up to 24 hours using SSDs), and Explicit caching (available on newer models like GPT 5.6+ with custom breakpoints).
- Developers can configure TTLs (ranging from 30-minute to 12-hour settings) alongside corresponding write-cost multipliers (1.25x to 2.5x regular input tokens) to support long-running agentic workflows.
- Prompt structuring best practices require placing stable content—such as system prompts, instructions, and tool definitions—at the top of the prompt while avoiding dynamic elements like timestamps that invalidate the cache.
