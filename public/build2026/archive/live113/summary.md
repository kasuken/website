## Short Summary

This is the Simon Willison segment of the "Scott and Mark learn to Vibe Check" show, with Scott Hanselman and Mark Russinovich as hosts. Willison demos Datasette Agent, a plugin that lets an LLM query his 24-year blog database, running on GPT-5.5 and also fully offline on Qwen3.5. He explains plugins as bundles of tools, how he adjusts review depth to the stakes, and why experience still matters. The hosts rate it as AI-augmented software engineering.

## Key Takeaways

- **Datasette Agent**: A plugin for the Datasette data exploration tool (eight years old) that answers questions about data; it counted about 3,000 entries, 1,000 quotes and 8,000 blogmarks and drew charts via a Datasette Agent Charts plugin. The blog is exported from Postgres to a roughly 100 MB SQLite file using his db-to-sqlite tool.
- **Local models are capable**: The same software ran offline against Qwen3.5 on his Mac in LM Studio, correctly writing SQL and making basic tool calls.
- **Plugins as a bundle of tools**: Python's dynamic nature suits plugins; Datasette has 200+ plugins, LLM about 40, and the agent has about five. A plugin registers agent tools via a hook, and Willison says coding agents can one-shot sophisticated plugins; he calls MCP "tools with extra steps".
- **Sandboxed code execution**: He published a Datasette Agent MicroPython plugin that runs agent-written Python in a WebAssembly sandbox, watched the code closely because stakes were high, and had GPT-5.5 try to break out of it.
- **Scrutiny scales with stakes**: He vibe codes throwaway HTML tools (215 of them) without reviewing code, but reviews security-critical code closely. Since January most of his code is written by agents; he uses GPT-5.5 as a security reviewer on top of Opus 4.6, and Hanselman votes across two or three models to grade issues high, medium or low.
- **Hard tasks allow distraction**: Long GPT-5.5 runs of about ten minutes let him do other things, so harder tasks are cheaper to be distracted from than easy ones.
- **Trust and experience**: AI raises expectations and makes professional development harder; he built SwiftUI menu bar tools without knowing SwiftUI and trusts them after four months of use, saying what matters is that real people have used the software over time.
