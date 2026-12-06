## Short Summary

EPAM and Ahold Delhaize (Albert Heijn) presented an AI-powered decision-support solution built on Microsoft Foundry and Azure OpenAI to help warehouse transport planners optimize split orders during unexpected supply chain disruptions. The system acts as an advisor—not an autonomous actor—combining hard operational rules, flexible relaxing rules, and ranking algorithms with business ontology data to recommend the best split order options. In the demonstration, planners could view overcapacity shipments, request AI advice with fully explained reasoning, and review suggested trip merges to reduce standby truck usage and prevent empty store shelves.

## Key Takeaways

- Built on Microsoft AI / Microsoft Foundry and Azure OpenAI using .NET agentic framework capabilities and five specialized agentic tools (including route evaluation and shipment analysis).
- Addressed supply chain disruptions (such as heatwaves, holiday peaks, and local events) where demand shifts rapidly and night-shift planners face tight time pressure to split over-capacity truck loads.
- Bridged 'isolated capability islands' by creating a shared context using a business ontology dataset built from multiple underlying systems (shipments, store locations, delivery windows, warehouse locations).
- Implemented a human-in-the-loop advisory design where the AI explains its reasoning transparently, empowering both experienced and newly hired/part-time planners to make faster, more consistent decisions without replacing human judgment.
- Incorporated both strict operational rules (adhering strictly to standard procedures) and flexible relaxed modes (e.g., accommodating minor two-minute delivery delays by communicating with stores).
- Achieved key operational metrics including reduced standby truck usage, higher vehicle fill rates, faster operations, and minimization of store stockouts and lost sales.
