## Short Summary

Microsoft Ignite 2026 session ODSP2126, presented by Chih-Hao Kung, introduces ASUS ExpertGuardian—an enterprise-grade, multi-layer security architecture built into ASUS ExpertBook business PCs to protect endpoints at the firmware level before Windows boots. The session demonstrates how hardware-root-of-trust capabilities, self-healing BIOS recovery, NIST SP 800-193 compliance, post-quantum cryptography, and UEFI-level media sanitization secure fleets for Zero Trust and AI-era threats.

## Key Takeaways

- **ASUS ExpertGuardian Three-Layer Architecture:** Integrates IT management (Intune, DFCI), OS-level real-time protection, and platform firmware protection to secure the foundation before Windows starts.
- **Security Processor Unit (SPU):** A separate, physically isolated microprocessor built into every ExpertBook and ExpertCenter device that protects and repairs BIOS/firmware from isolated memory without network or USB dependency while logging tampering events.
- **NIST SP 800-193 & Dual-ROM Recovery:** Aligns with NIST SP 800-193 standards across protection, detection, and recovery, featuring dual-ROM BIOS recovery on ExpertBook B-series devices from 2026 Q2 onwards.
- **Post-Quantum Cryptography (PQC):** Implements NIST-standardized post-quantum algorithms (ML-KEM and ML-DSA) into firmware signing to defend against quantum decryption attacks and align with CNSA 2.0 requirements.
- **Chassis Intrusion Detection:** Features a dedicated physical sensor that detects unauthorized bottom cover removal, shuts down the system, and mandates AC power reconnection before displaying an intrusion warning during POST.
- **UEFI Capsule Updates for Components:** Updates component firmware (cameras, fingerprint sensors, touchpads, Thunderbolt retimers, and Type-C power delivery) securely during boot time, isolated from OS-level attacks and user intervention.
- **UEFI-Level Media Sanitization:** Provides NIST SP 800-88 and IEEE 2883-2022 compliant drive sanitization with 'Clear' and 'Purge' modes directly within the UEFI BIOS, eliminating the need for auxiliary software or bootable USBs.
