## Short Summary

In this segment of the "Scott and Mark learn to Vibe Check" show, Cassidy Williams shows a deliberately cursed browser-based SQL query shell in which SQLite loads via WebAssembly but all querying, filtering, limiting and ordering is performed by pure CSS. Scott Hanselman and Mark Russinovich question how much was hand-written versus AI-generated, how she steered the agent, and how long it took. They conclude it sits "two or three notches" beyond vibes toward AI-augmented engineering and give it a "Best vibes" award.

## Key Takeaways

- **What it is**: A browser-tab query shell (with a query builder) that runs queries like SELECT, WHERE, ORDER BY and LIMIT on a table of ideas ranked by "cursedness"; a real sample SQLite database can be attached.
- **CSS as the query engine**: JavaScript and WebAssembly only load the data and HTML shows it; the actual querying uses CSS selectors, CSS variables, `if()` functions, `sibling-index` for limiting, and Flexbox ordering to flip ascending and descending. A hard-coded cap of 12 queries was extended live by copy-pasting a rule.
- **Tools and split**: She used the GitHub Copilot app alongside VS Code, with side chats for control, and estimates she hand-wrote about 20% of the code, stepping in whenever the output was wrong or ugly.
- **Human steering required**: She said no AI would propose a CSS query engine, and the agent never pushed back ("You're absolutely right"); you need enough CSS knowledge to know you should not do this and to massage it into working.
- **Time spent**: About two hours of clock time, over roughly a week and a half since Hanselman first messaged her.
- **Verdict**: The hosts judged it past vibes and toward AI-augmented engineering because it could not be one-shotted. The project is open source on her GitHub.
