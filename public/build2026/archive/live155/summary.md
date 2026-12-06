## Short Summary

TypeScript PM Daniel Rosenwasser talks with Seth Juarez about the native port of the TypeScript compiler to Go, planned as TypeScript 7.0 and nicknamed tsgo. He explains why the team rewrote it, how the port was done methodically with partly automated tooling, and demos compiling the VS Code codebase going from about 97 seconds to about 10 seconds. The session ends with the native preview extension being available now.

## Key Takeaways

- **TypeScript Is #1 on GitHub**: Rosenwasser says TypeScript became the number one language on GitHub in the Octoverse, passing JavaScript.
- **Why Go**: TypeScript was written in TypeScript for over 10 years, but JavaScript's overhead and single-threaded model created a scalability gap for large codebases. The Go port gives native speed plus shared-memory parallelism, with typical speedups of around 10x.
- **Methodical Port**: The scanner and parser were ported by hand first. The team then used scripts built on TS Morph to generate Go code from the TypeScript ASTs deterministically, reusing unit, input/output and integration tests, with over 95% of tests ported.
- **Same Behavior**: The compiler still parses TypeScript, emits JavaScript and gives the same errors. Most projects can adopt it now, though some API-dependent tooling such as Vue and Angular editing has gaps expected to close soon.
- **Demo Results**: Compiling the VS Code repo (about 1.5 million lines) with the existing compiler needed extra Node memory flags, used one pegged core in htop and took 1 minute 38 seconds. With tsgo it took about 10 seconds for a full non-incremental build, with parsing and emit using all cores and checking using four.
- **How to Try It**: Run `npm install @typescript/native-preview` to get the `tsgo` binary, which replaces `tsc` during preview. The "TypeScript Native Preview" VS Code extension enables the new language server.
- **Adopters**: VS Code, Sentry, Slack, Notion and Figma are using it. One Microsoft team reported saving 400 CI hours per month.
