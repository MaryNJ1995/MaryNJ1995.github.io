---
lang: "en"
part: 11
slug: "part-11"
date: "2026-11-30"
chapter: "agents"
series: "From Research to Production"
title: "From function calling to MCP: getting agent tool design right"
summary: "To improve its AI agent, Vercel's engineering team removed 80% of the agent's tools instead of adding new features!"
tags: ["ResearchToProduction", "MCP", "AIEngineering", "AIAgents", "FunctionCalling", "SystemDesign"]
---

To improve its AI agent, Vercel's engineering team removed 80% of the agent's tools instead of adding new features!

The results on five test queries:
• Speed: 3.5x faster
• Token usage: 37% lower
• Successful queries: from 4 to 5

Your agent's problem may not be a lack of tools either; it may be badly designed tools.

In Part 10, we saw when we really need an agent. Now suppose the refund agent is ready and has to connect to four systems: the orders database, the payment gateway, email and the CRM. Your manager also says the support agent and the warehouse agent need these same tools.

That means 3 applications × 4 systems = 12 custom integrations that have to be built and maintained separately.

To see how this problem is solved, we first need to know the difference between three concepts:

🔹 API layer: the interface for communicating with a service, for example fetching order details.
🔹 Function calling layer: the model proposes the function name and its parameters; your software executes the function.
🔹 MCP layer: a standard protocol through which AI applications discover and use the tools and data of different services.

With MCP, each system is put behind a server once, and each application connects once. So, ideally, the number of implementations drops from M×N to M+N: in our example, from 12 to 7. Of course, if you only have one application and a few internal functions, plain function calling may be enough.

But connecting is only the beginning. A common mistake after choosing MCP is turning every endpoint into a tool; for example, building six tools to check a return: get\_customer, get\_orders, get\_payment, get\_refund, get\_policy and calculate\_refund.

The result? The model has to choose the tool, the execution order and the parameters of each step by itself, even though most of this path is known in advance. Every extra choice is an extra chance for error, the same lesson Vercel's experiment showed.

This is where the difference between API design and agent tool design starts to matter.

🎯 Four techniques for better tool design, based on engineering recommendations from Anthropic and OpenAI and OWASP's security principles:

1. Task-oriented tools
Instead of six scattered tools, build one: get\_refund\_eligibility(order\_id). Let your software check the order, the payment and the rules, and give the model only the result.

2. Negative instructions
In the tool description, say when it should not be chosen; for example, order cancellation is not for orders that have already shipped. Put the actual restriction in code as well.

3. Self-correcting responses
Instead of a vague Error 400, return the cause of the error and the correct parameter so the model can fix its request.

4. Separate reads from writes
The tool that checks returns should not have the authority to transfer money: the same blast radius from Part 10.

In the end, the MCP protocol standardizes how tools are connected, not the quality of their design or their security. So before buying a stronger model, redesign your agent's tools; you may be forcing the model to do something a Python function can easily do.

⏭ Next part: Two JSON outputs with exactly the same fields, but very different accuracy! Why can even the order of the fields affect the model's reasoning ability?

## 💬 Details and examples

**🔐 If you are taking MCP to production, take these six points seriously:**

1. Local MCP: With a stdio connection, restrict the server process's access to files, the network and environment variables.

2. Remote MCP: With Streamable HTTP, use HTTPS, proper authorization and token audience validation.

3. Token passthrough: Do not pass the token the MCP server receives directly on to other services; each service must get its own token.

4. Version pinning: Lock the package version and hash, and review every change to the code, dependencies or tool definitions.

5. Least privilege: Each tool should have access only to what it needs. The readOnlyHint annotation is declared by the server itself and is not a security guarantee.

6. Monitoring: Log tool calls, sensitive operations and where data is sent, without logging credentials or personal information.

⚠️ And one last point: the security of each individual tool does not guarantee the security of their combination. If one tool has access to private data and another can publish something publicly, a single indirect prompt injection is enough for data to leak from the first to the second. Tool poisoning and rug pull attacks are also a reminder that a tool's description and the data it returns cannot be trusted.

## 📎 Sources

**📚 Main sources for Part 11:**

🔹 Anthropic, Writing Effective Tools for Agents: https://www.anthropic.com/research/writing-tools-for-agents

🔹 OpenAI, Function Calling Best Practices: https://developers.openai.com/api/docs/guides/function-calling

🔹 OWASP, MCP Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/MCP\_Security\_Cheat\_Sheet.html

The Anthropic article in particular is worth reading in full; many of the techniques in this post come directly from that engineering report.

**📎 Other sources:**
🔹 Vercel, We removed 80% of our agent's tools: https://vercel.com/blog/we-removed-80-percent-of-our-agents-tools
🔹 Anthropic's introduction to MCP: https://www.anthropic.com/news/model-context-protocol
