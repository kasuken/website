## Short Summary

This session demonstrates how a compromised Windows 365 Cloud PC is handled within a Zero Trust security framework using Microsoft Defender for Endpoint, Microsoft Intune, and Microsoft Entra Conditional Access. It covers the full lifecycle from threat detection and automatic non-compliance enforcement to conditional access blocking, threat remediation, and final trust recovery.

## Key Takeaways

- Windows 365 Cloud PCs are secure by design regarding underlying infrastructure managed by Microsoft, but IT admins retain full responsibility for patching, endpoint protection, continuous monitoring, and threat detection.
- Microsoft Defender for Endpoint evaluates device risk levels (such as detecting EICAR test malware or handling defense evasion like tampering with real-time monitoring) and feeds this posture signal directly into Microsoft Intune.
- Microsoft Intune device compliance policies can be configured to require a specific machine risk score threshold (e.g., 'clear'), immediately marking a Cloud PC non-compliant when risk spikes to 'high'.
- Microsoft Entra Conditional Access policies integrate with Intune device compliance to automatically block user access to protected corporate apps like Microsoft Teams and Microsoft Forms from compromised or non-compliant Cloud PCs.
- Incident graphs and device timelines in Defender provide security teams with rich evidence details, process trees, and attack paths to investigate scopes and resolve alerts.
- Remediation and recovery require investigating alerts, running scans, isolating devices, or reprovisioning if necessary, followed by resolving incidents so Defender risk lowers and compliance is re-evaluated.
- Trust must be fully restored before access is restored: conditional access grants entry only after Defender risk drops, Intune re-evaluates the device as compliant, and a new access request is validated.
