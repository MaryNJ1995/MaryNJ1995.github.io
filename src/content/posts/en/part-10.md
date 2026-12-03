---
lang: "en"
part: 10
slug: "part-10"
date: "2026-11-28"
chapter: "agents"
series: "From Research to Production"
title: "How many agents do we really need? From automation to multi-agent"
summary: "You designed four AI agents. One makes a mistake, and the other three agents confirm that same mistake."
tags: ["ResearchToProduction", "AIEngineering", "AIAgents", "MultiAgent"]
---

You designed four AI agents. One makes a mistake, and the other three agents confirm that same mistake.

Congratulations! Now, instead of one wrong answer, you have a convincing wrong decision!

In Part 9, we saw how an agent can continue correctly after a crash. Now let's look at how many agents we need in the first place.

Suppose you have designed an online store's refund system with LangGraph and four agents: request review, policy check, payment and oversight.

But what if the first agent gets the order amount wrong and the others make their decisions based on it?

This is called error propagation. Each new agent also increases coordination cost, context transfer and points of failure.

🎯 The criterion is not the size of the project; it is who decides the next step: the code or the model? There are four cases:

1. All steps and rules are known in advance → Automation

For example, if more than 30 days have passed since the purchase, the return request is rejected. A simple condition is enough; a model would only add cost and errors.

2. The path is fixed, but one step needs language understanding → LLM Workflow

The customer writes: "The item arrived broken, I don't want it anymore." The model extracts the request type and the reason for the return; the rest of the path is code.

3. The goal is clear, but the model has to discover the path itself → AI Agent

For example, finding the cause of a bug among thousands of files. Until the model checks the logs, it does not know which file to open.

4. Several subtasks with independent decision paths → Multi-Agent

For example, researching five markets: each agent investigates one market and the results are combined. If the subtasks' paths are known in advance, a parallel workflow may also be enough.

But does giving more autonomy to multiple agents produce better results?

Anthropic reported that its multi-agent research system scored 90.2% higher than a single-agent system on an internal evaluation. But in the BrowseComp evaluation, token usage alone explained about 80% of the variance in performance. Multi-agent systems also used about 15 times as many tokens as regular chats.

So we need to figure out whether the improvement comes from the agents collaborating or just from more compute.

Why should a simple request and a complex case have the same architecture?

The solution: adaptive routing, meaning each request goes to the simplest architecture that is sufficient:

• Simple request: LLM Workflow
• Complex case: Single-Agent
• Research with independent subtasks: Multi-Agent
• High-risk decision: Human Review

But on every path, the amount calculation and the financial rules stay in code, because code gives the same answer every time and can be tested, while the model's output is probabilistic. We also do not give the agent the authority to move money; it only makes a recommendation, so the blast radius stays small and, if it makes a mistake, the damage is limited.

For the same reason, verification must also be independent of the model: if several agents all read from the same wrong source, their agreement only repeats a shared error; it does not prove the decision is right.

So before making the architecture more complex, measure it against the simplest baseline with the same token budget. If there is no significant improvement, you are buying complexity, not intelligence!

A professional AI engineer does not just know how to give the model autonomy; they know where to take it away.

⏭ Next part: How do we connect an agent to the real world? Why does removing tools sometimes improve an agent's performance? From function calling to MCP.

## 💬 Details and examples

🔥 How do we prove that a multi-agent system really adds value?

Compare these five architectures on the same tasks:
• Architecture A: LLM Workflow
• Architecture B: Single-Agent
• Architecture C: Single-Agent with a larger token budget
• Architecture D: Several independent agents with no interaction
• Architecture E: Multi-Agent with the ability to interact

Architectures C and D matter most, because they separate the effect of agent collaboration from the effect of extra compute and extra attempts. Keep the base model, tools, data and token budget fixed.

**📊 Metrics:**
• Task success rate
• Cost per successful task, including retries
• Response time at the 95th percentile (P95 latency)
• Tool-call failure rate
• Human intervention rate
• Recovery rate after errors

🧪 Do not test only normal conditions; use fault injection to take down an API, give one agent wrong data, cut the communication between agents, or stop the system mid-task. See whether the error is detected, propagates, or creates duplicate operations. (In a test environment, with no real transactions.)

A system that only works under ideal conditions is not ready for production.

## 📎 Sources

**📚 Sources for Part 10 | for deeper reading:**

🔹 Anthropic (2024), Building Effective Agents: https://www.anthropic.com/research/building-effective-agents

🔹 Anthropic (2025), How We Built Our Multi-Agent Research System: https://www.anthropic.com/research/multi-agent-research-system

🔹 Cemri et al. (2025), Why Do Multi-Agent LLM Systems Fail?: https://arxiv.org/abs/2503.13657

🔹 LangGraph documentation, Thinking in the Graph API: https://docs.langchain.com/oss/python/langgraph/thinking-in-langgraph
