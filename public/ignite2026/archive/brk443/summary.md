## Short Summary

In session BRK443 at Microsoft Ignite 2026, Microsoft and OpenAI leaders showcased how Azure Confidential Computing delivers hardware-backed protection for frontier-scale AI workloads across models, prompts, and infrastructure. Key announcements included industry-first innovations like confidential live migration, Azure Boost Confidential Device (ABCD) achieving 400 Gbps network parity, and confidential bare metal support for large language models on NVIDIA Rubin (VR72) GPUs. Additionally, OpenAI introduced Private Intelligence features such as private safety processing and private inference alpha, ensuring end-to-end cryptographic isolation and zero employee visibility into sensitive customer data.

## Key Takeaways

- Confidential Live Migration: Demonstrated an industry-first live migration capability (implemented with Intel TDX) that moves confidential virtual machines between nodes for security patching without service downtime.
- Azure Boost Confidential Device (ABCD): Overcomes traditional overhead in confidential I/O by connecting confidential VMs and containers directly to Azure Boost hardware, achieving network performance parity up to 400 Gbps and latency parity.
- NVIDIA Rubin (VR72) Confidential Bare Metal: Showcased a 397-billion parameter Qwen 3.5 model running across 4 Rubin GPUs on a single compute node in confidential bare metal mode, featuring full CPU/GPU remote attestation and encrypted CPU-GPU/GPU-GPU links.
- OpenAI Private Intelligence & Private Safety Processing: Combines zero data retention (ZDR) with double encryption (customer-owned key plus keys released only to attested confidential environments) so safety reviews occur without exposing prompt or response tokens to OpenAI employees.
- OpenAI Private Inference (Alpha): Extends hardware-level confidential computing isolation to general enterprise AI usage, ensuring prompts and responses remain encrypted end-to-end between the client and attested execution enclaves with no middle layers having access.
- Robust Attestation and Secret Management: Leverages Microsoft Azure Attestation and Managed HSM (Azure Key Vault Premium) to verify hardware root of trust measurements and release cryptographic keys strictly based on validated security policies.
- Broad Ecosystem and Enterprise Adoption: Highlights widespread production deployment, including Microsoft's Secure Future Initiative running Entra ID 100% in confidential computing, alongside expanding support for AMD SEV-SNP, Intel TDX, ARM64 (Cobalt), and Kata Containers (Kata Coco).
