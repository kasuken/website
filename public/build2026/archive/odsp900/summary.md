## Short Summary

David Haikney, Technical Product Director at Arm, demonstrates Arm Performix, a performance analysis toolkit developed with Microsoft performance experts to observe and accelerate workloads on Azure Cobalt instances. He frames performance analysis as a crime investigation that starts broad and then goes deep, and shows the targets-and-recipes workflow in the UI. The demo ends with an MCP server that lets an LLM turn profiling data into suggested optimizations. Performix is free to download and use.

## Key Takeaways

- **Investigative Method**: Start broad with what the platform can do and how the workload behaves, change one variable at a time, repeat runs for consistency and compare against baselines, because performance work is not linear.
- **Targets and Recipes**: Targets are the systems under test (Cobalt instances added via SSH host, user, port and keys) and recipes are the experiments to run; some recipes are marked experimental, and everything in the UI is also available from the command line.
- **System Characterization**: Runs microbenchmarks (for example memory bandwidth versus access size, showing cache behavior) to validate that the instance performs as expected; Performix installs needed dependencies on the target.
- **System Utilization**: Can launch a workload, attach to a process or profile all processes; the demo's CPU heat map of a 96-core system showed about two-thirds of cores busy, hinting at higher thread counts, a different instance size or lock contention.
- **Code Hotspots and Instruction Mix**: Sampling ties time spent back to source code across languages including Java and .NET, which static analysis cannot do; instruction mix compares runs, such as a matrix multiply using Arm NEON versus SVE.
- **CPU Microarchitecture Recipe**: Applies Arm's top-down methodology to examine cache layers and pipeline stalls such as branch mispredictions.
- **MCP Server Integration**: Performix exposes an MCP server so an LLM beside your code in Visual Studio can use profiling results, disassembly and source to suggest confidence-based improvements, making analysis active rather than passive.
