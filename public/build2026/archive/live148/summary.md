## Short Summary

Nate Waters from Azure Product interviews Milos Colic of Xoople, a Spanish-based startup building an "Earth system of record" data layer for AI. They discuss how Xoople runs satellite-imagery AI workloads with Ray on Anyscale on Azure, which was announced in public preview. Colic explains the build-versus-buy decision, the GPU utilization results, and offers advice on scaling Python and approaching AI problems.

## Key Takeaways

- **Anyscale on Azure**: Runs on Azure Kubernetes Service and brings the open source distributed framework Ray to Azure through Anyscale's managed platform. It is available in public preview.
- **Xoople's Use Case**: An Earth data infrastructure layer lets AI reason about physical assets for customers in agriculture, insurance and critical infrastructure, for example monitoring a long railway corridor for vegetation or nearby construction.
- **Hybrid CPU and GPU Pipelines**: CPUs prepare data and GPUs run foundation models. Colic cites TerraMind, from IBM and NASA, which produces embeddings used for few-shot land-use classification.
- **Data Scale**: Images have 10-15 or more spectral bands and can be hundreds of megabytes. He says the data is in the trillions of pixels, and that is just Spain for under a year.
- **Buy Over Build**: As a young, small team Xoople chose to buy, keeping engineering hours close to customer value rather than competing at generic distributed systems.
- **GPU Utilization**: Working with Anyscale Forward Deployed Engineers, Xoople reached high-80s to 90% GPU utilization by tuning the CPU-to-GPU data loading handoff.
- **Think in Smallest Solvable Units**: Scaling is about independent parallel units, so decompose the problem so millions of small units can be issued, which also helps roadmap planning.
- **Start With the Problem**: Colic recommends finding the problem and value first, before comparing model metrics, citing Uri Levine's "Fall in Love with a Problem, Not a Solution." He also expects engineers to manage teams of agents.
