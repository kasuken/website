## Short Summary

At Microsoft Ignite 2026, Microsoft announced Windows Server 2028 in public preview, introducing major investments across hybrid intelligence, security baselines, and enterprise infrastructure. The session demonstrated new on-premise AI token factories managed via a unified inference fabric (including support for NVIDIA DGX Station for Windows and AMD Instinct MI350P accelerators), secure-by-default Server Core configurations, and enhanced modern management tools like Intune for Windows Server.

## Key Takeaways

- Windows Server 2028 is officially in public preview, with enrollment open via the Windows Server TAP program (aka.ms/WSTAP) and Insiders.
- Introduction of Hybrid Intelligence and token factories in enterprise data centers, extending Microsoft Foundry to local inference fleets.
- Support for new high-performance AI hardware accelerators, including the NVIDIA DGX Station for Windows (Grace Blackwell GB300) and the AMD Instinct MI350P PCIe discrete accelerator card (144GB HBM3E).
- Shifting to a secure-by-default philosophy starting with Server Core, applying security baselines out of the box.
- Modernizing infrastructure and security by removing legacy components (such as SMB1, VBScript, legacy BIOS/Gen1 VM support, and WOW64 subsystem by default) while introducing native NVMe support, NVMe-over-Fabric initiators, and ReFS boot volume support.
- Expanding modern cloud management and identity options by bringing native Microsoft Entra ID integration and Intune support for Windows Server alongside Windows Admin Center virtualization mode (VMode).
- Streamlining server lifecycle operations with free Arc hot-patching for Windows Server 2025, one-click feature updates via Windows Update, dynamic GUI desktop re-add capability on Server Core, and a temporary two-week rollback feature.
