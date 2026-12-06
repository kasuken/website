## Short Summary

In session BRK436, Azure infrastructure leaders detailed how Microsoft co-engineers end-to-end hardware systems—spanning custom silicon, flexible CXL memory, advanced networking, hardware-rooted security, and sustainable power and cooling—to meet the 3,000x token demand surge driven by agentic AI. The session showcased groundbreaking production-ready technologies like Maya 300 inference accelerators, Cobalt 200 CPUs, Azure Boost DPUs, and Mount Diablo power architecture designed to maximize performance per watt at enterprise scale.

## Key Takeaways

- Maya 300 AI Accelerators: Delivers 7x higher rack-level inference throughput and 40% more tokens per megawatt compared to GPU systems, packing 96 accelerators into a single 167kW rack with 5x higher HBM bandwidth.
- Cobalt 200 CPUs & Silicon Telemetry: Built on Arm Neoverse v3, Cobalt 200 achieves up to 50% performance gains over Cobalt 100 and features industry-first per-VM power monitoring telemetry in silicon that reduces system power by 35% without impacting critical workloads.
- Azure Boost DPU: Integrates multiple server storage and networking functions into a dedicated ASIC running a dataflow operating system, delivering 4x performance acceleration at 1/3 the power of legacy server setups.
- CXL Memory Expansion & Pooling: Azure's preview of M-series high-memory VMs with CXL expansion provides 8TB of memory on a 2-socket platform (replacing 4-socket setups), yielding 26% higher vCPU performance, 47% lower package power, and support for mixed DDR5/DDR4 memory tiers.
- Advanced AI Networking (MRC & OCI): Training networks use Multipath Reliable Connections (MRC) with packet streaking and out-of-order delivery (deployed in Fairwater data centers), while scale-up networks advance through open standards like Optical Computer Interface (OCI) and OCP Ethernet for Scale-Up.
- Azure Integrated HSM & Hardware Security: Every Azure server incorporates a local, FIPS 140 Level 3 tamper-proof Azure Integrated HSM and Data Center Secure Control Module (DCSCM) with a secure BMC, removing network bottlenecks for cryptographic operations and securing infrastructure below the OS.
- Mount Diablo & Microfluidic Cooling: Datacenter sustainability and power delivery are modernized via Mount Diablo (disaggregated 800V DC rack architecture), solid-state transformers (60% smaller), and a microfluidics program featuring precision-etched microchannels for direct chip cooling.
