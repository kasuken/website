## Short Summary

In session THR915 at Microsoft Ignite 2026, Microsoft Forward Deployed Engineering and BNY introduced a secure agent-to-agent negotiation network designed to automate and streamline institutional financial trading. The speakers demonstrated the Agentic Negotiation Protocol (AMP) by highlighting the first-ever live agent-negotiated institutional trade: a $1 million US Treasury bill transaction executed across Microsoft Treasury and BNY in 63 seconds. The session emphasized maintaining human oversight and safety bounds while unlocking efficient multi-organization agent collaboration.

## Key Takeaways

- Agentic Negotiation Protocol (AMP): Developed as an additional security and governance layer on top of baseline agent protocols to validate message topics, prevent prompt-injection hallucinations, and maintain central fairness.
- Historic Live Pilot Trade: On October 15, 2026, Microsoft Treasury and BNY successfully executed the world's first agent-negotiated trade—a $1 million US Treasury bill transaction completed in 63 seconds.
- Simulation and Stress Testing: BNY utilized a simulated bond market scaling to 400 hours and 10,000 simulated trades to test adversarial prompts, eliminate P&L losses, and tune pricing accuracy to within 1/10 of a percent of fair value.
- Fleet Command Experience: A dedicated trader interface and planned SDK that provides human traders with visibility, boundary controls, and the ability to accept or reject agent-negotiated terms.
- Human-in-the-Loop Governance: Agents handle unstructured counterparty discovery and conversational negotiation via a neutral registry, while human traders retain absolute control with mandatory confirmation steps (ACON logging) before trade finalization.
- Future Asset Class Expansion: Following initial success in U.S. Treasury bills between Microsoft and BNY, the network roadmap includes scaling to FX, repo, collateral, derivatives, and opening the SDK to broader public market participants.
