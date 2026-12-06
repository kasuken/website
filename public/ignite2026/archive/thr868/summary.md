## Short Summary

In session THR868 at Microsoft Ignite 2026, the speaker explores whether AI models and ONNX computational graphs are Turing complete by attempting to run the classic game DOOM inside an AI model. Through playful and extreme experiments—ranging from an inefficient ONNX CPU emulation of DOOM to running 952 independent AI decision models simultaneously for guests in Roller Coaster Tycoon 2—the talk illustrates how hardware efficiency, tensor operations, and model quantization work in practice.

## Key Takeaways

- Microsoft publishes open-weight embedding models like Harrier (600M parameters, available in ONNX format), which serves as a core technology in WebIQ and search applications.
- Netron was utilized as an online visualization tool to inspect the computational graphs and internal operations (such as matrix multiplication, addition, and square roots) of ONNX AI models.
- Emulating a sequential CPU architecture inside an ONNX computational graph to run DOOM on a Snapdragon 12-core laptop resulted in extreme inefficiency, taking 8 hours to render a single frame because tensor/GPU hardware is optimized for parallel computations rather than sequential instruction emulation.
- Running Roller Coaster Tycoon 2 on a Surface Laptop Ultra (featuring 6,144 GPU cores) demonstrated that assigning an 800-million parameter decision model to each of 952 park guests enables fast, real-time choices (~100 ms per decision) by outputting classification probabilities.
- Decision models bypass the heavy text-generation overhead of large language models (LLMs) by focusing purely on probabilistic classification tasks, making them significantly faster for localized agentic choices.
- Model quantization (reducing number precision from 32-bit floating-point down to lower bits, analogous to reducing 32-bit color depth) allows models to be drastically compressed while retaining high accuracy.
- Citing research from Unsloth, models can achieve significant size reductions (e.g., 62% smaller) while maintaining roughly 80% accuracy through dynamic quantization, making frontier-class capabilities more viable on local devices like the Surface Laptop Ultra.
