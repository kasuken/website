## Short Summary

This Microsoft Ignite session demonstration by Orca Security examines how an AI shopping assistant built on Azure AI Foundry can unintentionally leak sensitive customer PII—such as Social Security numbers and full credit card details—when prompted with friendly, indirect verification requests rather than direct jailbreaks. The session contrasts an un-guarded agent setup with a securely configured deployment, highlighting how eBPF-based runtime visibility, proper identity least-privilege scoping, and dedicated data protection guardrails in Azure AI Foundry prevent data leakage.

## Key Takeaways

- **Indirect Prompt Injection Vulnerabilities**: Friendly, conversational verification prompts (such as verifying records for a migration) can bypass standard direct jailbreak filters and trick AI agents into releasing sensitive customer PII stored in backend storage containers.
- **Azure AI Foundry Guardrail Policies**: Default content safety filters alone are insufficient; secure deployments require dedicated data protection policies bound in Azure AI Foundry that explicitly detect and block sensitive data types like Social Security numbers and credit cards.
- **Runtime Visibility via eBPF Sensors**: Security tools like Orca Security use eBPF sensors to capture and inspect SSL traffic directly on hosting virtual machines, providing visibility into agent activity and data flows without requiring TLS decryption or man-in-the-middle proxies.
- **Least-Privilege Identity Management**: Overly permissive managed identities (such as the VM and storage account identities like CTLAI) grant hosting environments excessive access to customer records, emphasizing the necessity of strict data access trimming for support assistants.
- **Posture and Vulnerability Monitoring**: Comprehensive security platforms are essential for discovering and mapping AI agents across an organization, identifying misconfigurations, and detecting PII exposure or prompt injection attempts in real time.
- **Comparative Agent Configurations**: The demonstration of "Ika's shop" showed that identical underlying models and tools behave completely differently based on the specific data protection guardrail policy configured for each deployment.
