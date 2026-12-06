## Short Summary

William Liang from the Foundry Fine Tuning team demonstrates how to distill expensive frontier-model agents into small, fast, task-specific models using production agent traces and supervised fine-tuning (SFT) in Microsoft Foundry. Framing the challenge around making intelligence affordable enough to run an agent 100 million times, he walks through a customer support benchmark where a GPT-5.5 teacher model generates traces used to fine-tune a 4.1-nano student model. The demo highlights how trace-based distillation improves latency, cost, policy compliance, and tool-calling trajectories without requiring manual synthetic dataset creation.

## Key Takeaways

- **Teacher-Student Trace Distillation**: Foundry automatically captures multi-turn production agent traces—including real off-script user queries, tool calls, ordering, and arguments—and converts them via a "Create dataset" flow directly into SFT training datasets.
- **100-Task Evaluation Benchmark**: William evaluates models on 100 challenging multi-turn customer support scenarios (80 train, 20 holdout) scored with `pass@k` (3 attempts) across four dimensions: decision correctness, tool trajectory, financial accuracy, and communication.
- **Closing the Student-Teacher Gap**: Fine-tuning the small 4.1-nano student on traces from the GPT-5.5 teacher recovers more than half of the performance headroom and matches the teacher on holdout tasks, demonstrating generalization rather than memorization.
- **Preventing Costly Policy Shortcuts**: Concrete before-and-after examples show base 4.1-nano falling for user framing (waiving a 15% restocking fee on a keyboard, crediting a final-sale water bottle as "defective," or calling `check_inventory` on out-of-scope requests), whereas the distilled student enforces policy accurately.
- **Enforcing Correct Tool Trajectories**: Even when base 4.1-nano reaches the right outcome (canceling an unshipped order), it skips the `check_resolution_policy` step and jumps straight to `submit_resolution`; the fine-tuned model learns to execute the full compliant tool sequence.
- **Four Enterprise Wins**: Trace-based distillation delivers lower inference cost (even edge/device-sized models), faster responses, teacher-level narrow-task accuracy, and more consistent agent behavior.
