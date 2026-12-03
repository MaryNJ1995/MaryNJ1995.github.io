---
lang: "en"
part: 12
slug: "part-12"
date: "2026-12-02"
chapter: "agents"
series: "From Research to Production"
title: "Schema engineering: when JSON field order changes model accuracy"
summary: "Swapping the order of two fields in a JSON output took a model's accuracy from 31% to 80%!"
tags: ["ResearchToProduction", "AIEngineering", "StructuredOutputs", "ConstrainedDecoding", "LLM", "AIAgents"]
---

Swapping the order of two fields in a JSON output took a model's accuracy from 31% to 80%!

The model did not get bigger, no fine-tuning was done, and no new training data was added. A new study by PayPal researchers (October 2026) shows that even the order in which output fields are generated can affect a model's problem-solving ability.

In the previous part, we saw how to design an agent's tools. But the interface between the model and a tool is not just the function name and its description; the structure of the data the model generates matters too. Look at these two structures:

Structure A:
{"answer": "...", "reasoning": "..."}

Structure B:
{"reasoning": "...", "answer": "..."}

From a programmer's point of view, these two are almost equivalent. But an autoregressive model generates tokens in order, and each token depends on the ones before it. So in structure A, the model commits to the answer before the reasoning, while in structure B, the generated reasoning can play a role in choosing the answer.

The Structure Tax study measured exactly this across five models and four benchmarks. On GSM8K math problems alone, changing the order of these two fields produced these results:

• Llama 3.1-8B: from 31% to 80%
• GPT-4o: from 55% to 96%
• Gemma3-4B: from 27% to 84%

Of course, the improvement was not the same across all models and tasks, but the message is clear: designing a JSON Schema is not just about setting the output format; it can also change the model's behavior.

Now let's go one layer deeper: how do we make the model follow this structure? When you write "Only return JSON" in the prompt, you only increase the probability that the structure is followed. In JSON mode, the goal is to produce valid JSON, but the fields and data types do not necessarily match your contract. And with Structured Outputs, generation is constrained to the supported schema; in the grammar-based approach, tokens that would violate the allowed structure are masked before selection. We call this technique constrained decoding.

But constraining the model is not free. The CRANE study at ICML 2025 showed that strict grammar constraints can reduce a model's reasoning ability, and that combining free space for reasoning with constrained generation brought improvements of up to 10 percentage points on some benchmarks. It is the same lesson as the field order: first give the model room to think, then constrain the output.

What do these findings look like in production? Suppose an agent has to classify support tickets. Instead of asking only for category, ask it to first generate evidence, meaning the relevant phrase from the customer's message, and then category. For the category, define an enum instead of a free-form string, and add an unknown option in case there is not enough evidence. Just remember that the presence of evidence alone does not guarantee the decision is correct; the link between the evidence and the decision also has to be checked.

The best schema for one model is not necessarily the best for another, so test these changes on your own real data.

We usually turn to prompt engineering to improve an LLM, but maybe it is time we took schema engineering seriously too, because the output contract does not just determine how the model answers; it also affects the answer itself.

⏭ Next part: The user has not written a single word yet, but the agent has already filled about 55,000 tokens of its context!

## 💬 Details and examples

**🔬 Five practical tips for schema engineering:**

1. Do not leave field order to chance.

According to OpenAI's documentation, keys are generated in the order they are defined in the schema. For reasoning tasks, experiment with generating the evidence before the conclusion.

2. Do not force the model to guess.

If a field is required but its information may be missing from the input, allow null or unknown.

3. Take field descriptions seriously.

Field descriptions in the schema are also part of the model's input. Watch out for contradictions between them and the system prompt.

4. Remove unnecessary constraints.

A more complex schema can increase the cost of grammar compilation and processing.

5. In Persian-language projects, use fixed identifiers such as technical\_issue for enums and show the Persian label in the UI.

Do not forget to also check for refusals and incomplete responses before parsing.

Just as you version and evaluate your prompts, version your schemas too.

Changing a schema is not just a cosmetic API change; it may change the model's behavior.

## 📎 Sources

**📚 Research sources for Part 12:**

🔹 Kumar et al. (October 2026), Structure Tax: How Structured Output affects LLMs Performance
https://arxiv.org/abs/2610.12056

**🔹 Banerjee et al. (ICML 2025), CRANE: Reasoning with Constrained LLM Generation**
https://arxiv.org/abs/2502.09061

**🔹 Geng et al. (2025), JSONSchemaBench**
https://arxiv.org/abs/2501.10868

**🔹 OpenAI documentation, Structured Outputs**
https://developers.openai.com/api/docs/guides/structured-outputs

**🔹 Anthropic documentation, Structured Outputs**
https://platform.claude.com/docs/en/build-with-claude/structured-outputs

Scientific note:

The Structure Tax results relate to specific models and benchmarks and to prompt-based formatting, not necessarily to strict constrained decoding.

The CRANE figures likewise relate to specific symbolic reasoning experiments.

The ticket classification scenario and the experiment suggested in the comment are engineering applications of these findings and should not be confused with the results reported in the papers.
