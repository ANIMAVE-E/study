# Exercise: Repair the Underperforming Prompt

Source: https://anthropic-partners.skilljar.com/content/wp/4hdejjwplbrm/uz22sflsgw8g/Associate_M2_vF2.html (screen 9 of 12)

ExerciseRepair the Prompt┬╖6 min

# Exercise: Repair the Underperforming Prompt

This exercise puts the whole module together: a weak prompt, its disappointing output, and your job to diagnose what is missing and repair it using the component stack.

Below is a prompt, the output it produced, and the author's actual goal. Work in three steps: find the specification gaps, match each fix to the component it repairs, then assemble the repaired prompt. The ideal answer is revealed at the end.

The weak prompt

"Summarize the customer feedback and tell me what to do."

The output it produced

A generic five-bullet list of themes ("customers want faster support," "pricing is a concern") with vague advice ("consider improving response times"). Nothing tied to the actual data, no priorities, nothing actionable.

The author's real goal

A product manager has 200 survey responses and needs the top three issues by frequency, each with a representative quote, ranked so she can decide what to fix this quarter.

Stage 1 of 3 ┬╖ Diagnose the gaps

Select every component the prompt is missing or under-specifies.

**Role**

**Context**

**Task (specificity)**

**Constraints**

**Output format**

Confirm gaps

Stage 2 of 3 ┬╖ Match each fix to the component it repairs

Drag each fragment to the component it satisfies. One fragment does not belong.

You are a product analyst

Attached are 200 customer survey responses

Identify the three most frequently raised issues, ranked by how many responses mention each

For each issue include one representative verbatim quote and the approximate share of responses it appears in; use code execution to count accurately rather than estimating

Format as a ranked list, most frequent first

Make the summary sound professional and polished

Role

Context

Task

Constraints

Output format

Does not belong

Check matches

Stage 3 of 3 ┬╖ Assemble the repaired prompt

Order the five fragments into a clean prompt sequence.

Check order
Reveal model answer

Skip for now
