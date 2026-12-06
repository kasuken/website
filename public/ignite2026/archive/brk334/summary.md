## Short Summary

Microsoft Ignite 2026 session BRK334 explores how AI-accelerated phishing and social engineering go beyond the initial click to compromise user accounts and identities through device code authorization, help desk account recovery fraud, and fake IT worker onboarding. Presenters from Microsoft demonstrated integrated defenses across Microsoft Defender and Microsoft Entra, highlighting deepfake detection in Teams, automated passkey enforcement playbooks, and high-assurance Microsoft Entra Verified ID workflows. These capabilities enable organizations to shift security left by enforcing phishing-resistant authentication and rigorous identity verification throughout the entire credential lifecycle.

## Key Takeaways

- AI-generated phishing attacks achieve a 54% click-through rate compared to 12% for traditional phishing, with automated toolkits like Evil Tokens compressing campaign execution times from 14 days to just over an hour.
- Microsoft Defender features advanced e-mail/collaboration security with click-time URL checks, message reassessment, and real-time Microsoft Teams deepfake/synthetic speech detection alerts backed by advanced hunting queries (syntheticMediaDetectionEvents).
- Microsoft Entra Passkeys deliver a 14x speed improvement and 95% sign-in success rate over traditional passwords, supported by registration nudges, default passkey experiences, and agentic workflows that automatically scan for vulnerable high-privileged users and enforce passkey-only Conditional Access policies.
- Microsoft Entra Verified ID integrates NIST-compliant identity proofing using government-issued documents (such as passports or driver's licenses) and biometrics to secure high-risk sign-ins and sensitive Microsoft Teams meetings.
- High-assurance account recovery allows users who lost device-bound credentials to securely self-recover using trusted identity verification providers like IDEMIA (scanning a driver's license and performing a face check) before registering a new passkey without help desk social engineering vulnerabilities (Octo Tempest/Scatter Spider).
- Entra ID governance lifecycle workflows secure new hire onboarding by requiring pre-hire and day-one identity verification via Verified ID before issuing any initial credentials, mitigating North Korea-aligned remote IT worker threats like Jasper Sleet.
- Passkeys registered following ID verification are tracked as high-assurance credentials in Microsoft Entra, allowing organizations to systematically phase out phishable credentials across the user lifecycle.
