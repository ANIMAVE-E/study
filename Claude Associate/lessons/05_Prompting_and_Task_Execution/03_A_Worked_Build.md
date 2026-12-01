# A Worked Build

Source: https://anthropic-partners.skilljar.com/content/wp/4hdejjwplbrm/uz22sflsgw8g/Associate_M2_vF2.html (screen 3 of 12)

TeachingAnatomy of a Prompt┬╖included in L2

# A Worked Build

## Weak prompt: everything left implicit

Weak prompt

"Write a summary of our quarterly operations."

Claude produces three plausible paragraphs that could describe almost any company. No audience, no figures, no format, no sense of what matters. The output is not wrong. It is unusable, because the prompt specified almost nothing.

## Strong prompt: components made explicit

Strong prompt

"You are an operations analyst *(role)*. I am preparing a one-page update for our regional director, who cares about throughput and cost, not process detail *(context and audience)*. Summarize the attached Q3 operations data *(task)*, covering only the three metrics that moved more than 10 percent against target *(constraint)*. Format as a short headline followed by three bullet points, each one sentence *(output format)*."

Same model, same data. The second prompt produces a draft the analyst can refine in two minutes instead of rebuilding from scratch. The difference is entirely in the specification.

## The habit to build

Before sending any prompt that matters

Run the five components in your head: have I given Claude the role, the context it cannot infer, an unambiguous task, the constraints, and the format I want back? Thirty seconds of specification routinely saves several rounds of correction.
