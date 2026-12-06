## Short Summary

In Microsoft Ignite 2026 session ODSP2220, Jan Geisbauer and Thomas Naunheim demonstrated how to secure administrative access by separating privileged workflows into a dedicated secondary cloud 'red tenant' instead of mixing admin work and everyday user tasks on the same device and identity. The speakers showcased an architecture utilizing Microsoft Entra ID, Intune, Defender, Global Secure Access, and Azure Virtual Desktop (AVD) to limit lateral movement and credential exposure. They also distinguished between physical Privileged Access Workstations (PAWs) for high-privilege control plane admins and Virtual Admin Workstations (VAWs) for workload admins.

## Key Takeaways

- Deploying a dedicated secondary 'red tenant' as the secure home for privileged assets completely isolates administrator accounts from the productive workforce tenant, preventing flat privilege compromise scenarios like the real-world incident where a single phished Intune admin wiped 80,000 devices.
- Strongly recommending physical dedicated Privileged Access Workstations (PAWs) for high-privilege control plane admins, while introducing Virtual Admin Workstations (VAWs) via Azure Virtual Desktop (AVD) for lower-privileged workload admins to balance security and usability.
- Leveraging Global Secure Access and universal continuous access evaluation (CAE) to cut sessions in near real-time if device compliance or risk signals change, bypassing standard one-hour token lifetimes.
- Requiring phishing-resistant authentication via FIDO2 keys (such as YubiKey Bio) for Azure Virtual Desktop access, and using cloud PKI (SCEP-man) inside the red tenant for certificate-based AD authentication without relying on traditional AD CS.
- Enforcing Tenant Restrictions Version 2 through the Global Secure Access client alongside Entra identity governance access packages and Privileged Identity Management (PIM) to strictly govern cross-tenant and JIT access.
- Replacing traditional point-to-site VPNs with Entra Private Access for segmented, conditional-access-governed on-premises resource access, while using Entra Internet Access to block unmanaged web browsing and data exfiltration.
- Adopting an Infrastructure-as-Code approach with a four-eyes principle and mutual change approval between the service provider and customer to maintain high security standards and eliminate single points of compromise.
