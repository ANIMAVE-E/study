# Choosing the right Claude model
About 10 min · On Claude Academy (external, counts as Core)
Source: https://academy.claude.com/courses/claude-platform-101/choosing-the-right-model

## The model tiers
Anthropic offers four model tiers, chosen with the `model` parameter in the API call.

- **Claude Fable** -- tier above Opus, built for the toughest challenges. Costs more than Opus; reserve for work where the extra capability is worth paying for.
- **Claude Opus** -- most capable of the three core families, also the slowest and highest cost. Use for deep reasoning, complex analysis, multi-step coding, nuanced writing.
- **Claude Haiku** -- fastest and lowest cost, optimized for speed and cost efficiency over maximum intelligence. Use for high-volume, low-complexity work: classification, extraction, routing.
- **Claude Sonnet** -- the sweet spot: balanced intelligence, speed, and cost. Works well for most production work.

## Start with a simple evaluation
Before writing production code, set up an evaluation: a set of example inputs
run through each model, scored against what good output means for your use
case. 20-30 representative examples from your actual workload is enough.

Then work up the tiers:
1. Run examples through Haiku first. If quality holds, stop -- money saved.
2. If not, step up to Sonnet.
3. Only reach for Opus when the task needs it.

## Comparing the tiers side by side
Send the same prompt through all three models and compare latency and token
counts. Two things happen:
- The loop swaps the `model` field each request -- same prompt, same max tokens, only the model changes.
- `response.usage` returns input and output tokens, which is what the bill is based on.

Opus takes the longest and reads most polished -- for a two-sentence
definition, that polish is wasted. Sonnet tightens the writing a little. Haiku
comes back, often under a second, with a competent two-sentence answer.

The point: the right model is the cheapest one whose output you'd actually
ship. For a definition, Haiku is plenty. For a regulatory response draft,
you'd likely land on Opus. The eval is the same shape every time.

## Routing different work to different models
In a real app, route different kinds of work to different models inside the
same endpoint. Example, a document processing route:
- Every incoming file gets classified with Haiku.
- Client updates get drafted with Sonnet.
- Only RFP responses reach for Opus.

One queue, three models, picked per task.

## Recap
- Four model tiers: Fable (highest capability), Opus (hard problems), Sonnet (daily work), Haiku (volume).
- Set up a simple evaluation -- 20-30 representative examples -- before writing production code.
- Run the eval from Haiku upward, stop at the cheapest model whose output you'd ship.
- `response.usage` reports input and output tokens, the basis for billing.
- In production, route different tasks to different models inside the same endpoint instead of picking one model for everything.

Offline lessons: [open the lesson index](lessons/04_Choosing_the_right_Claude_model/INDEX.md).

The Claude Architect path currently links to a different Academy tutorial, “Choosing a Claude model for knowledge workers.” Its current content is saved in the offline lesson index above.
