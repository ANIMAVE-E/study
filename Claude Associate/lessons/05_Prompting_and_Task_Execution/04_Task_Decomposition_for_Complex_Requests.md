# Task Decomposition for Complex Requests

Source: https://anthropic-partners.skilljar.com/content/wp/4hdejjwplbrm/uz22sflsgw8g/Associate_M2_vF2.html (screen 4 of 12)

TeachingTask Decomposition┬╖10 min

# Task Decomposition for Complex Requests

Some requests are too large to specify as a single instruction.

When a task has several distinct stages, packing it into one prompt produces shallow work on every stage. Decomposition is how you break a complex request into a sequence Claude can execute well.

Decomposition means splitting a multi-part problem into discrete, ordered steps, then running them in sequence rather than asking for everything at once. A vendor evaluation is a good example: it is really four tasks wearing one sentence.

## The single-prompt version that underperforms

Single prompt

"Evaluate these three vendors and tell me which to pick."

Claude has to invent criteria, apply them, weigh trade-offs, and recommend, all in one pass. It will do all four shallowly and you will not see the reasoning behind the recommendation.

## The decomposed version

1

Derive criteria

2

Score vendors

3

Raise trade-offs

4

Recommend

Step 1 ┬╖ Derive criteria

From the requirements document, derive the evaluation criteria that matter and weigh them.

Each step produces a checkable intermediate result. If the criteria in Step 1 are wrong, you catch it before scoring, not after the recommendation. Decomposition also makes the work auditable, which matters when someone asks how the recommendation was reached.

## One conversation or several

Keep sequential steps that build on each other in one conversation, so each step sees the prior results. Move to a separate conversation when a step is genuinely independent, or when the conversation has grown long enough that early context is degrading. That judgment connects directly to the context-management skills from Module 1.
