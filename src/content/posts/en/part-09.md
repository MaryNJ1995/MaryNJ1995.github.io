---
lang: "en"
part: 9
slug: "part-09"
date: "2026-11-25"
chapter: "agents"
series: "From Research to Production"
title: "Crash-safe AI agents: from checkpoints to idempotency"
summary: "Imagine a customer asked for a 5 million toman refund, but your AI agent sent 10 million toman back to their account!"
tags: ["ResearchToProduction", "AIEngineering", "AIAgents", "LangGraph", "LangChain", "TechInterview"]
---

Imagine a customer asked for a 5 million toman refund, but your AI agent sent 10 million toman back to their account!

The model had not made a mistake.
The prompt was fine, too.
The server had simply restarted in the middle of the job.

If you were given this scenario in an AI Engineer interview, what solution would you propose?

Until the previous part, our concern was wrong answers. But when AI moves from "answering" to "doing", the rules of the game change.

Suppose you have built an agent for an online store that:

• Reviews the customer's order.
• Gets approval from a manager.
• Refunds the money.
• Sends the customer a message.

Everything is great in the demo, until the server crashes right after the payment and before the status is recorded.

The server comes back up, the operation is repeated, and the customer gets paid a second time.

🎤 Question 1: LangChain or LangGraph?

**❌ "Always LangGraph, because it's newer and more professional."**

✅ The choice depends on how much control we need over the execution flow.

For an agent with simple tools, LangChain and its create\_agent function can be enough.

But for complex flows with multiple paths, pauses, human approval and precise control over each step, LangGraph gives you more flexibility.

Interestingly, LangChain agents themselves run on LangGraph. So the two are not necessarily competitors!

🎤 Question 2: What if the server goes down in the middle of the job?

With persistent checkpoints, we save the system's execution state in a database such as PostgreSQL.

After a restart, the system can continue from the saved state.

But there is a trap here:

With checkpoints, the system knows how far it has got, but it does not necessarily know whether the money was actually transferred to the customer's account!

🎤 Question 3: How do you prevent a duplicate payment?

With an idempotency key.

Before the payment, we record a unique, stable identifier for the operation. If the request is repeated, we send the same identifier to the payment service so the operation is not carried out again.

If the transaction status is unclear, we must check the actual payment status before taking any new action.

These concepts come from distributed systems engineering, not from prompt engineering.

🎤 Question 4: Isn't human approval enough?

Not necessarily!

In LangGraph, on resume, the node containing the interrupt runs again from the beginning.

If you have placed an irreversible operation before the interrupt, it will run again on every resume.

So split human approval and the execution of sensitive operations into separate steps.

**🧪 Before releasing your agent, run these four tests:**

1. Shut down the server mid-operation; it should continue from that exact point.
2. Send the same request several times; only one payment should be recorded.
3. Reject the human approval; no money should move.
4. After the payment, deliberately cut the connection to the API; the system should first check the payment status.

If your system does not pass these tests, swapping GPT for Claude or Gemini will not necessarily solve your problem.

A good engineer does not only design for when everything works; they also have a plan for when everything breaks.

💬 If an AI agent had access to your bank account tomorrow, what condition would you set before trusting it?

⏭ Next part: Why is a simple Python function sometimes a better choice than an advanced AI agent?

## 💬 Details and examples

💬 Do not confuse three layers: the checkpoint tells us where we were; idempotency tells us whether an action has been repeated; reconciliation tells us what actually happened in the real world. External operations need all three.
🔹 Build the operation ID from the order number, not at random; otherwise it changes when the node re-runs and will not prevent the second payment.
🔹 Check how long the key stays valid in the target API; for example, in version 1 of the Stripe API, a key can be deleted after at least 24 hours.

## 📎 Sources

🔹 LangChain documentation (Overview): https://docs.langchain.com/oss/python/langchain/overview
🔹 LangGraph documentation (Interrupts): https://docs.langchain.com/oss/python/langgraph/interrupts
🔹 LangGraph documentation (Persistence): https://docs.langchain.com/oss/python/langgraph/persistence
🔹 Stripe documentation (Idempotent requests): https://docs.stripe.com/api/idempotent\_requests
