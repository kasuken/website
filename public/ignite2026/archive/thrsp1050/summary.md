## Short Summary

In session THRSP1050 at Microsoft Ignite 2026, speakers from Rackspace and Rubrik discuss how to build business resiliency against targeted ransomware attacks by prioritizing identity recovery. The session highlights how attackers frequently target identity systems—such as Microsoft Entra ID and Active Directory—and outlines an orchestrated recovery strategy leveraging Rackspace's recovery-as-code and Rubrik's SaaS platform. They demonstrate how defining a "minimum viable business" (MVB) and sequencing workload recovery helps organizations navigate partial outages and recover securely.

## Key Takeaways

- 70% of prioritized attacks target identity across Microsoft Entra ID, Active Directory, or hybrid synchronization setups, granting attackers broad access to enterprise sprawl.
- High-profile breaches like Jaguar Land Rover ($2.5 billion estimated cost) and Marks and Spencer ($100 million) underscore that business resiliency is an urgent organizational imperative affecting brand reputation and revenue.
- The partnership between Rackspace, Rubrik, and Microsoft combines Azure-native capabilities, AIOps triage, and SaaS orchestration for a unified resiliency framework.
- Rackspace utilizes "recovery-as-code" built via Terraform, ARM, or Bicep, tailored to each customer's specific Minimum Viable Business (MVB) and tier-1/tier-2 application dependencies.
- Rubrik integration allows organizations to rebuild Active Directory forests and Microsoft Entra ID in real-time while rehydrating RBACs, permissions, and conditional access policies, alongside using Microsoft Sentinel and Defender for Cloud to isolate clean point-in-time indicators of compromise (IOCs).
- Rackspace's Insignis operations and AIOps platform triage over 2 billion events per month to detect configuration drift and automate incident response runbooks.
- Organizations must establish rehearsed recovery runbooks and cross-departmental alignment to reconcile conflicting priorities among engineering, security, and executive stakeholders during a breach.
