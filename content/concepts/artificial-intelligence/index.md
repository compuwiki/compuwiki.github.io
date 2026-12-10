---
title: Artificial Intelligence
description: How a large language model works, from training to answers, explained through one analogy (the model as a tree) with an interactive triptych in English and Spanish.
created: 2026-12-10
tags: [ai, machine-learning, concept, diagram]
---

## What it is

A **large language model** (LLM) such as Claude, ChatGPT or Gemini is a program that predicts the next piece of text. Nobody writes its knowledge by hand: it lives in hundreds of billions of numbers, the **weights**, adjusted during training on an enormous amount of text.

The easiest way in is an analogy: a model is not built piece by piece, it is **grown**, like a tree. A small seed (the code), water (the data), sun (the energy), and a gardener who guides the branches.

## Interactive triptych

Hover over or tap any point to see what it stands for. **Main parts only** hides the details; **EN / ES** switches the language.

<iframe src="./ai-tree-triptych.html" title="AI as a Tree interactive triptych" style="width:100%;height:85vh;min-height:640px;border:1px solid var(--lightgray);border-radius:8px"></iframe>

<a href="./ai-tree-triptych.html" data-router-ignore>Open the triptych full screen</a> (English / Español, follows the wiki's dark/light theme).

## Key ideas

| Stage         | In the tree                            | In the model                                                             |
| ------------- | -------------------------------------- | ------------------------------------------------------------------------ |
| **Seed**      | Seed and genetic code                  | Architecture (the transformer), learning rule, tokenizer                 |
| **Growth**    | Watering, growth rate, rings           | Pre-training: predict the next token, trillions of times                 |
| **Shaping**   | Trellis, tasters, growing guide        | Fine-tuning and reinforcement learning, guided by written principles     |
| **Inside**    | Sap climbing the trunk's floors        | Activations passing through layers of attention and feed-forward blocks  |
| **Fruit**     | A vine growing node by node            | Generation one token at a time, each one sampled from a probability list |
| **Ecosystem** | Fungi, bacteria, ants, wasps           | The harness, web search, subagents and tool calls                        |
| **Sharing**   | Seedless fruit, cutting, open notebook | Closed models, open weights, open source                                 |
| **Study**     | The botanist's lens                    | Interpretability: reading what happens inside                            |

Three things are worth keeping in mind:

- **Grown, not programmed.** The code is small; the behaviour comes from the data and the training, which is why models are hard to read from the inside.
- **Answering doesn't change the model.** Only training does. Within one conversation it adapts to the context, but its weights stay the same.
- **The model is not the whole product.** What you use is the model plus its harness, tools, filters and servers.

## Where the analogy breaks

A tree doesn't plan or act quickly, and nobody is responsible for a wild one. A model can act through tools, can be copied exactly, and always has someone who chose its seed, water and trellis. The full list is in the essay below.

## Related pages

- [AI as a Tree](../../essays/ai-as-a-tree.md) — the full illustrated essay behind this page.
- [AI Risks](../../essays/ai-risks.md) and [From Egregore to Global Black Box](../../essays/global-black-box-ai.md) — what is at stake.
- [How to Build a Deterministic AI UI Product](../../essays/how-to-build-deterministic-ai-product.md) — the harness side, in practice.
- [Organic Life vs Artificial Life](../../essays/organic-vs-artificial-life.md) — the same kind of mapping, from cell to body.
- [AI Agent Rules](../../web-dev/best-practices/ai-agent-rules.md) — working with coding agents.

## References

- [microgpt by Andrej Karpathy](https://gist.github.com/karpathy/8627fe009c40f57531cb18360106ce95) — a complete GPT in about 200 lines of Python.
- [Neuronpedia](https://www.neuronpedia.org/) — explore concepts found inside real models.
