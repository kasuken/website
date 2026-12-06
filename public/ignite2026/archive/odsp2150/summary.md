## Short Summary

In this Microsoft Ignite 2026 session, Robert Hann (Global VP of Technical Solutions at Entrust) discusses how enterprises can modernize and consolidate fragmented Microsoft Active Directory Certificate Services (ADCS) landscapes to prepare for agentic AI and the post-quantum era. The speaker highlights strategies such as eliminating CA sprawl, automating certificate lifecycles, and deploying crypto-agile nShield HSMs without discarding existing investments. Ultimately, the session provides a roadmap for reducing operational risk, achieving continuous visibility via a cryptographic bill of materials (CBOM), and transitioning smoothly to post-quantum cryptography over an 18- to 24-month journey.

## Key Takeaways

- Entrust Ponemon Study Findings on CA Sprawl: Major enterprises average 29 certificate authorities (CAs), with extreme cases like a Middle Eastern bank managing up to 180 CAs, highlighting widespread operational fragmentation and shadow PKI risks.
- Cryptographic Bill of Materials (CBOM) & Discovery: Implementing continuous discovery across keys, secrets, and certificates generates an up-to-date CBOM, providing vital insights into security governance, asset ownership, and risk.
- Public SSL Misuse in Private Trust: Between 25% and 50% of public SSL certificates are improperly utilized in private trust use cases, creating unnecessary third-party dependency, loss of internal control, and commercial waste.
- Impact of Shortened Lifecycles and Agentic AI: Shortening public SSL lifecycles (moving from 200 days down to 100 days and eventually 47 days) alongside ultra-short-lived certificates (lasting only seconds) driven by agentic AI necessitates robust, policy-driven automation.
- Crypto-Agile nShield HSMs: Protecting critical CA keys with hardware security modules—specifically crypto-agile nShield HSMs—secures high-assurance production environments while enabling seamless migration to NIST post-quantum cryptographic algorithms.
- Structured 3-Step Modernization Strategy: Organizations should execute a phased approach—stopping further CA growth, migrating private dependencies from public SSL, and retiring duplicated/shadow CAs—over an 18- to 24-month timeline ahead of quantum-as-a-service availability in 2029.
- Policy Management Authority (PMA) and Governance: Recognizing that PKI is 70% people and process rather than just technology, enterprises must re-establish a formal PMA and ensure unified certificate policies and practice statements across consolidated operations.
