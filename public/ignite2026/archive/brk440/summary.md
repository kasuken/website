## Short Summary

Microsoft announced the general availability of Cobalt 200 virtual machines at Ignite 2026, delivering up to 50% higher compute performance than Cobalt 100 as Azure's leading price-performance offering. Built on Arm Neoverse V3 cores and TSMC's 3nm process, Cobalt 200 introduces dedicated hardware accelerators and fine-grained per-core power/frequency controls. Customers like OpenAI are already utilizing Cobalt 200 in production, experiencing a 45% boost in throughput and 10–40% lower latency.

## Key Takeaways

- Cobalt 200 General Availability & Performance: GA announced at Ignite 2026, delivering up to 50% generational compute performance uplift over Cobalt 100 using Arm Neoverse V3 cores and TSMC 3nm silicon.
- Dedicated Hardware Accelerators: Includes specialized on-die blocks for compression, decompression, encryption, and decryption that offload common tasks, yielding ~30% better performance at 15% the latency.
- Flexible Processor Modes: Introduces per-core frequency and voltage tuning allowing customers to select between 'opportunistic mode' (maximum throughput/performance) and 'deterministic mode' (consistent, predictable performance).
- OpenAI Production Deployment: OpenAI deployed Cobalt 200 in their ChatGPT stack, achieving a 45% increase in throughput at equalized CPU utilization and a 10–40% latency reduction.
- Expanded VM Families & 1–128 vCPU Range: Introduces five VM families—refreshed general-purpose and memory-optimized (D/E), plus new high-memory (MPSv4) and dense local storage (LPSv5) series—supporting 1 to 128 vCPUs.
- Azure Boost & Storage/Networking Specs: Powered by Azure Boost to provide up to 85 Gbps network bandwidth, 70 Gbps remote storage throughput, and up to 240 GB local NVMe storage per vCPU (reaching 23 TB on largest sizes).
- Accelerated ARM64 Migration with AI: Migration timelines have shortened dramatically (down to ~4 months) by leveraging AI coding assistants like GitHub Copilot and Codex to handle code refactoring and CI/CD adjustments.
