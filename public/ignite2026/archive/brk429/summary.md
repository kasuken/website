## Short Summary

This Microsoft Ignite 2026 session explores how Azure IaaS is evolving to power the transition from traditional generative AI to distributed, autonomous agentic systems and high-scale inference. The speakers detail major hardware, storage, networking, and security innovations—including custom Cobalt 200 silicon, guest and BLOB RDMA, context caching, and Agent Grid—designed to optimize performance, slash token costs, and secure agent workflows. Real-world enterprise customer examples, such as Air India and Harting, illustrate these capabilities in production.

## Key Takeaways

- Cobalt 200 VMs: Microsoft's custom silicon powered by Azure Boost is generally available, offering optimized price-performance for AI workloads.
- Guest RDMA & BLOB RDMA: Guest RDMA enables VM-to-VM communication skipping the TCP/IP stack, while BLOB RDMA offloads critical data-copying paths from CPUs to NICs, delivering up to 6x better latency.
- Distributed Accelerator for Cloud Storage (DAX): A shared cache using GPU NVMe drives that reduces model load/cold start times by over 3x (from 50 seconds to 16 seconds per node).
- Context Cache Technology: Caches computed context results to achieve up to a 16x speedup in time-to-first-token (TTFD), dropping plain VLLM latency from ~11 seconds to ~741 milliseconds.
- Agent Sandboxes (AKS) & Azure Container Instances (ACA): Provides first-class support for the autonomous agent life cycle (create, snapshot, clone, restore, delete) with VM-level isolation via Kata containers and warm pools.
- Microsoft Entra Agent ID & Agent Grid: Entra Agent ID manages agent discovery, authentication, and least-privilege authorization, while Agent Grid enforces uniform network security policies, URL filtering, and audit trails across agent communications.
- Enterprise Customer Impact: Highlights real-world deployments such as Air India's AI.G service handling 40,000 customer calls per day and Harting reducing complex product selection time to one minute.
