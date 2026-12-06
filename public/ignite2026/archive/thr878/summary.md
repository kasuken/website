## Short Summary

In Microsoft Ignite 2026 session THR878, Nick Caramano presents a layered data protection strategy using Microsoft Purview Data Loss Prevention (DLP) across endpoint, browser, and network controls to eliminate exfiltration blind spots. The session architectural scenarios demonstrate how these three enforcement layers work together—from blocking USB transfers and unauthorized cloud uploads to securing unmanaged BYOD devices and AI experiences like ChatGPT web/desktop apps and Office add-ins. Key announcements include enhanced DLP browser capabilities and the removal of pay-as-you-go (PAYGO) pricing for Entra Global Secure Access (GSA) network integration.

## Key Takeaways

- Three-Tiered Defense Architecture: Microsoft Purview DLP coordinates three core layers—DLP for Endpoint, DLP for Browser, and DLP for Network—to create a layered defense strategy where each layer covers different data interaction vectors.
- Endpoint OS-Level Protections: DLP for Endpoint operates at the OS layer via Microsoft Defender AV integration to block sensitive file copies to USB flash drives (even when disconnected offline or when files are renamed with .zip MIME-type tricks) and restrict clipboard pasting.
- Browser Session Control & BYOD: Leveraging Microsoft Edge for Business and Microsoft Entra conditional access, DLP for Browser secures unmanaged personal devices (BYOD) and contractors without requiring full device enrollment or mobile application management (MAM) agents, simply by signing into a work profile in Edge.
- AI Data Leakage Mitigation: Purview DLP mitigates AI exfiltration risks across web AI tools (blocking sensitive prompt pasting and file uploads), desktop AI thick apps (ChatGPT desktop), and third-party Office add-ins that make background API calls.
- Entra GSA Network Integration: DLP for Network uses Microsoft Entra Global Secure Access (GSA) to intercept network traffic and domain/FQDN requests (such as unauthorized SaaS uploads to drive.google.com or AI API calls), acting as a catch-all net.
- Licensing and Pricing Updates: Microsoft announced important licensing updates, noting that DLP for network integration with Entra GSA is no longer pay-as-you-go (PAYGO), making advanced network inspection more accessible.
- Phased Maturity Deployment: Purview recommends a structured maturity journey: baseline devices first, close the AI gap with Edge for Business, protect BYOD personal devices, and finally deploy DLP for network as the comprehensive catch-all layer.
