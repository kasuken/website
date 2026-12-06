## Short Summary

In a short fireside chat, Seth Juarez asks Scott Guthrie, who runs Azure and Microsoft's cloud infrastructure, what matters for developers amid the AI noise. Guthrie covers the scale and responsibility of the data-center build-out, the data-layer engineering needed for agent-scale workloads, Azure's data services (SQL, Cosmos DB, Horizon DB, Fabric), and why good data and an IQ layer are essential for agents. He concludes that agents will change operating systems, cloud, tooling, security and operations all at once.

## Key Takeaways

- **Scale of the build-out**: Microsoft added over a gigawatt of data-center capacity in 90 days, operates in 80+ locations, and says capacity is doubling roughly every two years. Sites can have 6,000 construction workers, and the data centers are described as zero water waste with community commitments on electricity prices and taxes.
- **Software must be re-architected constantly**: At 10x scale most software breaks, so the next generation must start as soon as the current one ships. Supply constraints on memory, SSDs and hard drives add pressure.
- **Agent-scale data design**: Cosmos DB for chat memory uses separate regional instances with eventual consistency and no synchronous locks, so scale units replicate and regions fail over; large attachments spill to Blob storage rather than the database. Schemas must be changed without downtime.
- **Azure data services**: The SQL family (including Hyperscale and elastic pools), Cosmos DB, and Horizon DB (cloud-native Postgres with horizontal scale-out, announced in public preview that day) all have AI built in. Fabric/OneLake mounts Databricks and Snowflake tables zero-copy, and Fabric IQ (now GA per Guthrie) surfaces Power BI semantic models in Microsoft 365 Copilot.
- **Agents change load patterns**: A busy web app might see about 1,000 requests per second, whereas agents can drive millions, often 10 to 30x more API calls, and the relational or data tier usually buckles first. Azure adds exabytes of storage per week.
- **Good data is the prerequisite**: "AI with bad data kind of sucks", so the IQ layer and scalable, cost-controlled data systems are key.
- **Infrastructure for ephemeral sandboxes**: Fast VM start times and Cobalt Arm64 silicon (memory architecture tuned for short-lived sandboxed agent apps) plus Windows MXC support these workloads; the change spans OS, cloud, dev tools, security, compliance, monitoring and AI ops.
