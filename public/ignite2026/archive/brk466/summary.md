## Short Summary

Microsoft Ignite 2026 session BRK466 explores how organizations can securely deploy artificial intelligence and operational technology (OT) workloads at the edge using Microsoft's adaptive cloud approach. The session demonstrates how Azure Local, Foundry Local, and Azure IoT integrate to provide hardened infrastructure, confidential computing, automated certificate management, and runtime guardrails. Key announcements and demonstrations include generally available AMD confidential VMs, IoT certificate management, IBM Granite Switch model compression, and integrated content safety guardrails for edge AI agents.

## Key Takeaways

- Azure Local Infrastructure & Confidential Computing: AMD confidential VMs (CVMs) are now generally available (with Intel CVMs in preview) across OEM partner hardware from Dell, HP, and Lenovo, while confidential compute for SQL data services enters public preview.
- Automated IoT Certificate Management: The newly generally available IoT Certificate Management service automates X.509 certificate issuance, renewal, and rotation via policy-driven PKI solutions to maintain device identity trust.
- Firmware Vulnerability Analysis: Azure Device Registry (ADR) surfaces firmware analysis metadata and known exploited vulnerabilities directly in device records, streamlining fleet remediation through over-the-air updates.
- Cryptographic Model Verification: Deploying custom models (such as fine-tuned IBM Granite models) on confidential VMs utilizes hardware attestation tokens and SigStore transparency logs to cryptographically verify model integrity before deployment.
- Economy of Mechanism via IBM Granite Switch: The open-source Granite Switch compiler bundles a base model and multiple task-specific adapters into a single deployable artifact, reducing attack surface and optimizing edge inference.
- Foundry Local Guardrails: Foundry Local introduces preview content safety guardrails in the request path to detect and block prompt injections, jailbreaks, and PII leaks for edge AI models running on CPU or GPU.
- Unified OT Security & Governance: Integration of Azure IoT Model Context Protocol (MCP), Bring Your Own Key (BYOK) with AKV, Key Vault Secret Store extensions, and partner solutions (Trellix EDR and Forescout) provides cohesive SecOps and OT data governance across connected and disconnected environments.
