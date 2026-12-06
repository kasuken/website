## Short Summary

Anthony Shaw, a technical advisor and former Python advocate at Microsoft, explains with Burke Holland how ONNX models work by building a RISC-V CPU emulator in ONNX nodes that runs Doom, and also in Excel formulas. He then uses the exercise to teach practical advice for getting AI agents like Copilot to optimize code. His conclusion is that yes, Doom can be a tensor, but it is not efficient, and models must be matched to the hardware they run on.

## Key Takeaways

- **What a Tensor Is**: Data with a size and shape, often shown as a matrix. A model is more than weights, since it also contains instructions for processing input through layers. Shaw uses Netron to inspect models, for example the Harrier text embedding model.
- **Turing-Complete ONNX**: ONNX includes operations like and, if and loops, so Shaw reasoned it could run Doom by emulating a RISC-V CPU (chosen for its few instruction types) in ONNX nodes, with RAM treated as a tensor.
- **Doom in Excel**: He disassembled and then interpreted the compiled machine code in Excel using formulas, with program, RAM and register sheets, and hit Excel's roughly one million row limit.
- **Performance Reality**: The first ONNX frame took about six hours, equivalent to a 2 kHz CPU. After Copilot compacted the graph it reached about 4 kHz, still around one frame per three hours. The final demo was sped up about a million times and only ran the demo reel, with no keyboard or sound.
- **Optimization Order**: Try caching first, then reduce work, then scale up or out. Doom is single-threaded, so scaling out does not help.
- **Coaching AI Agents**: Give agents a benchmark up front so they do not guess, and use Copilot CLI's rubber duck feature to challenge changes, with the human verifying each change actually sped things up.
- **Model Choice Note**: Shaw said Opus 4.7 said the task would take weeks, so he went back to the more willing Opus 4.6.
- **Hardware Match**: Model nodes like matrix multiplication are specific to CPU or GPU hardware. A model downloaded from Hugging Face may not be optimized for your device, and a new NPU or tensor core does not guarantee faster results.
