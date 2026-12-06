## Short Summary

Microsoft Ignite 2026 session BRK309 explores how Web IQ and the newly announced Web IQ Auto solve the quality-latency-cost trade-offs in AI agent grounding. Knut, engineering lead for Web IQ, alongside partners Cloud Force and Genspark, demonstrated how zero-shot search orchestration dramatically reduces token consumption and latency in production applications. The session provides developers with actionable decision frameworks and architectures to move away from manual retrieval loops toward automated, high-freshness agent grounding.

## Key Takeaways

- Web IQ Auto General Availability: Announced as generally available on Azure, Web IQ Auto automates search orchestration, query formulation, and iteration so developers and agents no longer need to manage custom multi-turn search loops.
- Cloud Force Case Study (Nebula One): Integrated across more than 100 universities and 22,000 students, Web IQ Auto reduced token consumption by 58%, increased search speed by 12.5x, and enabled support for nested PDFs on university websites.
- Genspark Voice Agent Integration: Genspark integrated Web IQ into a real-time speech-to-speech voice agent pipeline, reducing worst-case latency from over 6 seconds down to 0.6 seconds (10x faster) by returning concise passages instead of full pages.
- Dramatic Token & Query Reduction: Benchmarks demonstrated that Web IQ Auto cuts token usage by over 90% (e.g., from 370k to 25k tokens) and significantly reduces query counts (e.g., from 35 down to 7 queries) compared to standard manual harnesses.
- Unified Multi-Source Evidence: Web IQ aggregates diverse data types in single calls—including web passages, news articles, images, videos, structured finance quotes, local business places, and real-time weather reports.
- Configurable Operating Modes: Developers can select between standard Web IQ for fast fact lookups, Web IQ Auto for multi-intent discovery, and Web IQ Auto Advanced for deep research tasks requiring custom latency and character length budgets.
- Fresh Search Continuous Benchmarking: Microsoft utilizes a custom continuous benchmark framework called 'Fresh Search' to measure and optimize index freshness and pick-up rates for fast-moving news, stocks, and weather.
