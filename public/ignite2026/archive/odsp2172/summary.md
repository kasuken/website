## Short Summary

This Microsoft Ignite 2026 session examines how the transition to AI agents breaks traditional human-centric infrastructure assumptions, driving a 10x to 100x increase in concurrency and throughput. Speaker Oded Poncz highlights how companies like Hugging Face and Instacart modernized their in-memory data layers using Dragonfly to handle massive feature store growth. The session demonstrates how Dragonfly successfully replaced complex Redis and ElastiCache setups to deliver massive hardware savings and ultra-low latencies.

## Key Takeaways

- AI agents increase concurrency and throughput by 10x to 100x compared to human-centric traffic patterns, breaking 30-year-old infrastructure assumptions.
- GitHub scaled its capacity planning from an initial 10x increase in October 2025 to a 30x increase just five months later to support coding agents.
- Hugging Face adopted Dragonfly to simplify operations and improve performance after splitting their Redis setup as the Hub reached 3 million models.
- Instacart replaced 348 AWS ElastiCache nodes with 100 Dragonfly nodes in a single cluster, cutting average and P99 latency by 40–50% with zero customer impact.
- Dragonfly enabled Instacart to require 70% less hardware while more than doubling their original feature store capacity.
- A newly launched write-throttling feature allows massive write rates without degrading read latency, supporting demanding ad feature stores.
- Modern AI feature stores have expanded to tens of terabytes, growing at an annual rate of 30% and necessitating high-performance in-memory solutions like Dragonfly.
