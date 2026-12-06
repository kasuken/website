## Short Summary

In this Microsoft Ignite 2026 session (BRK432), Azure leaders and OpenAI engineers explore how Azure general-purpose compute powers the foundational layers of modern AI systems, including RAG, agentic workflows, and application services. The session showcases hardware and architectural innovations like Cobalt 200, Azure Boost, and guest RDMA, demonstrating massive gains in sandbox creation, network connection setup, and time-to-first-token latency. Through production examples from OpenAI's ChatGPT infrastructure, speakers illustrate how balancing workloads across general compute and specialized accelerators drives end-to-end efficiency and scalability.

## Key Takeaways

- Cobalt 200 GA: Azure announced general availability of ARM-based Cobalt 200 VMs, delivering up to 50% higher CPU performance, larger caches, and significant improvements for agentic AI sandboxes (22% faster creation, 25% greater density, and 55% faster tool execution).
- Azure Boost & Rule Offload Engine (ROE): Azure Boost powers 100% of production SKUs, and the new ROE offloads SDN connection setup to hardware, enabling a single server to handle over 1 million new connections per second (an 18x improvement).
- Guest RDMA for VM-to-VM Communication: Public preview of guest RDMA lets VMs bypass the TCP stack for inter-VM communication, reducing CPU usage by 95% and improving time-to-first-token latency by 42% for distributed KV cache pooling.
- Confidential Computing Expansion: Announced next-gen AMD Turin Gen 7 confidential VMs and Intel TDX (supporting continuous live migration for the first time), alongside Azure Boost Confidential Device integrations achieving 400 Gbps network parity for confidential workloads.
- Specialized High-Performance Storage VMs: Introduced LASv5 (up to 30.7 TB local NVMe storage, 9.6M read IOPS) and LAOSv5 (up to 138 TB storage, 20.7M read IOPS), alongside EBSv6/EBDSV6 for remote storage-bound RAG and vector databases.
- OpenAI Production Architecture: OpenAI relies heavily on Azure general compute for non-model tasks, utilizing F-series for voice relays, D/E-series for conversation orchestration and transceivers, L-series for Rockset real-time database index caches, and container compute for Python code execution.
- Workload Bottleneck Selection Framework: Best practice dictates identifying infrastructure bottlenecks first—using D/DSv7 for balanced tasks, F-series for compute-intensive/latency-sensitive workloads, E/M-series for memory-heavy caching/RAG, and L-series for data pre-processing.
