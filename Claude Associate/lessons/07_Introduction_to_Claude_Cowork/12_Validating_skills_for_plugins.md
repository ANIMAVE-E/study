# Validating skills for plugins

Source: https://anthropic-partners.skilljar.com/path/claude-associate/introduction-to-claude-cowork/485949

## What you'll learn

*Estimated time: 8 minutes*

By the end of this lesson you'll be able to:

- Explain what an eval is and why it matters before you share or rely on a skill
- Run a lightweight eval through skill-creator

## Why this matters

When you build a skill or bundle them into a plugin, you're essentially building a small product that other people will use. And like anything you'd hand to a colleague ΓÇö a template, a spreadsheet model, a checklist ΓÇö it's worth a test drive before it leaves your desk.

When you use a skill you built, you know how to work around any issues or failures. You know exactly what to ask it, what files to give it, and what the answer is supposed to look like. A teammate doesn't have any of that. They might phrase the request a little differently, hand it slightly different inputs, or hit an edge case ΓÇö an unusual-but-real situation, like a request that's just outside what the skill was designed for. That's where skills tend to stumble, and the person using it won't know why.

Testing a skill with evals ΓÇö short for evaluations ΓÇö is how you catch those stumbles before someone else does. Don't let the word intimidate you. An eval is just a try-out: a realistic request goes in, you look at what comes out, and you tell Claude what to fix. No code, no test scripts ΓÇö just your judgment about whether the result is good enough to put your name on.

## How the eval system works

When you build a skill with skill-creator ΓÇö Claude's built-in helper for creating skills ΓÇö it walks you through evals as part of the process. Here's what that actually looks like.

Skill-creator comes up with two or more realistic prompts someone might use with your skill. For each prompt, it produces a pair of outputs:

- One where Claude uses your skill
- One where Claude answers the same prompt *without* your skill

That second one is the comparison point. It's there so you can see, side by side, what difference your skill is actually making ΓÇö not just "is this output okay," but "is this output better than what Claude would have done on its own."

Review each pair and give feedback in plain English, right on the review page. As you read each pair, you're really just answering two questions:

- Is the skill version the one I'd use? If yes, great ΓÇö note what made it better so the skill keeps doing that.
- If not, what's missing or off? Be specific. "The tone is too formal" or "it skipped the executive summary" gives Claude something to act on; "this isn't quite right" doesn't.

Once you submit your feedback, Claude revises the skill for you based on what you said.

## Iterate on the skill

Your feedback is the fix. Once you submit it, Claude updates the skill ΓÇö rewriting the instructions, adjusting the examples, tightening what it asks for ΓÇö and you can run the same prompts again to see if the change stuck.

Change one thing at a time. If the first round showed the skill was too wordy *and* missing a section, pick the one that matters more, fix it, re-run, then come back for another review. You'll be able to tell what actually moved the needle. If you're still not happy with the outputs after the revision, run it again ΓÇö it's a loop, not a one-time gate. Most skills are ready after one or two rounds. The bar for shipping a skill ΓÇö to yourself, to a teammate ΓÇö isn't perfect evals. It's that the cases you care about pass meaningfully better than the baseline, and that you've named the cases you don't yet handle.

And if the outputs already look great on the first pass? You're done. Evals aren't a hoop to jump through ΓÇö they're there for when you need confidence, not ceremony.

## Try it now

Step through a mock eval review below ΓÇö three prompts, each with a with-skill and a without-skill output side by side.

*Validating skills for plugins ΓÇö interactive exercise: enable JavaScript to try this exercise.*

For each pair: pick the version you'd actually send, and write one line of feedback you'd give Claude. That's the whole loop.

## WhatΓÇÖs next

In the next lesson, you'll move from "this works for me" to "this works for the team" ΓÇö the patterns and choices that turn personal workflows into shared infrastructure.
