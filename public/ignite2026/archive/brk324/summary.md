## Short Summary

In session BRK324 at Microsoft Ignite 2026, security leaders Rob Lefferts, Allie Mellen, and Amir Gharib outline the blueprint for the Agentic SOC in response to autonomous, AI-driven cyberattacks operating at unprecedented speed and scale. The session demonstrates how Microsoft Defender, Microsoft Sentinel, and Perception agents automate threat investigation, attack disruption, and predictive vulnerability shielding. Furthermore, it highlights the strategic shift required for human analysts to transition from manual alert triage to a detection engineering and frontier team model.

## Key Takeaways

- Autonomous AI attack frameworks (such as ARTEX, tracked across ~15 frameworks) enable threat actors to execute multi-step exploitation chains end-to-end in minutes, evidenced by attacks like the ConnectWise supply chain breach (200 tenants signed into in under 4 minutes) and GitHub credential leaks (5 minutes to exfiltration).
- Phishing and credential access campaigns have scaled dramatically, with kits like EvilTokens achieving a 300x increase in speed, reaching 3,000 users in 25 minutes compared to two weeks previously.
- The Integrated Security Operations Center (ISOC) combines Microsoft Sentinel (SIEM) and Microsoft Defender (XDR) into a unified data foundation and single workspace, eliminating the need for analysts to swivel across an average of 10.9 different consoles and 60-80 disjointed tools.
- Perception investigations automatically trigger for high-priority incidents (priority score over 70), synthesizing threat intelligence (such as identifying threat actor Peach Sandstorm), attack graphs, timelines, and boringly practical remediation recommendations.
- Automated Attack Disruption and Predictive Vulnerability Shielding provide instantaneous containment (isolating compromised devices like rayt-pc, disabling accounts like aaronb and angelb) and reactive network shielding (restricting access to vulnerable SQL databases) before attackers can pivot.
- Cross-functional security playbooks unite red, blue, and green team agents to simulate specific threat actor behaviors in the local environment and generate posture prioritization recommendations.
- Human SOC analysts transition into a "frontier team" and detection-engineering function focused on detection-as-code, playbook improvement, and validating agent-driven automated actions rather than manual alert triage.
