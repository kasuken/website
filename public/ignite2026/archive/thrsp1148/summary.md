## Short Summary

Microsoft Ignite 2026 session THRSP1148 features Napster CTO Edo Segal, Dima, and Igor discussing how to leverage recursive self-improvement (RSI) to train Omni agents safely. Rather than fine-tuning base models, Napster equips agents with tool harnesses and runs a three-stage process (automated run, the dojo training with observation/repair/repeat cycles, and independent reviewer evaluation) to ensure controllable, auditable agent improvement. They demonstrated this with real-world examples from Booking.com, Decathlon, and Expedia Group, achieving an internal benchmark score of 83%.

## Key Takeaways

- Napster deploys 'Omni agents' that operate across any website, CRM, or in-store kiosk (like Napster Station) as a pair of hands for users.
- Instead of fine-tuning base models—which introduces uncontrollable regressions and loses track of what changed—Napster equips agents with a robust harness and dedicated tool files that integrate seamlessly with organizational change management processes.
- The three-stage training process consists of: (1) automated runs/swarming the website to map capabilities, (2) the 'dojo' phase where synthetic agents simulate customer conversations and repair tools or prompts on failure, and (3) an independent reviewer agent that side-by-side compares initial and candidate versions without code-modification rights.
- During dojo training, a repair agent observes failures (e.g., confusing nightly rates with total trip costs on Booking.com or dropping shopper context on Decathlon), fixes the underlying tool bundle or prompt instructions, and generates regression tests.
- The reviewer agent enforces strict passing gates (e.g., at least 80% passing checks with zero regressions, or a net gain of >10 percentage points in confirmed repairs, no critical issues, and at most one retry per tool).
- Agents run on a daily schedule to automatically discover new website features, updated forms, and user paths, closing the self-learning loop with full documentation, diffs, and paper trails.
- Napster introduced their internal benchmark at the September HumanX conference, reporting a current score of 83% for agent self-improvement.
