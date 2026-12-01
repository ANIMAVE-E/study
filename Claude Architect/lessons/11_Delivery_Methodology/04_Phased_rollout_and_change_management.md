# Phased rollout and change management

Source: https://anthropic-partners.skilljar.com/path/claude-architect/delivery-methodology/486628

LESSON 4 OF 7 · DELIVERY METHODOLOGY

# Adoption is a curve. *Every pilot follows it.*

By the end of this lesson, you'll be able to read the adoption curve, recognize the two dynamics unique to AI tool rollouts, and make the right call on when to intervene and when to let it run.

 

The Progression

## From supervised to agentic: a predictable progression

Every Claude Code adoption follows a three-phase curve. The phases don’t vary much by client. The duration and depth of each phase vary a lot.

1

Week 1: Supervised use

Developers run Claude with manual approval for every action. They’re building trust in the output and calibrating their prompting style. Velocity is often slower than without Claude. This is expected. Don’t intervene on velocity in Week 1.

2

Weeks 2–3: Increasing autonomy

Developers begin approving more actions in advance and running Claude on larger task chunks. Plan mode usage increases. Some begin exploring auto-accept mode on low-risk tasks. This is where CLAUDE.md quality starts to matter.

3

Week 3–4: Agentic mode for defined task classes

Developers identify specific task types where Claude’s output is reliable and hand those off with minimal supervision. PR cycle time improvement becomes visible here.

4

*Day 30+: Institutionalized pattern*

Usage is routine, not experimental. The team has developed informal norms about what to delegate, how to supervise, and how to brief Claude for new task types. This is the target state. It can’t be forced earlier.

What’s Different About AI Adoption

## Two dynamics that don’t appear in ordinary tool rollouts

Treat Claude Code like a SaaS rollout and you’ll misread the early data and intervene at the wrong moments.

The week 1 dip

Velocity slows before it accelerates

Developers are learning a new interaction model, not just a new tool. The prompting loop, the supervision decisions, the judgment about what to delegate: these take time to calibrate. Usage will look low and output will look inconsistent. This is not a signal to intervene with training. It’s a signal that calibration is happening.

The plateau effect

Usage stabilizes at sub-optimal levels without a catalyst

After the Week 1 dip, many developers find a comfortable usage level and stop experimenting. They’ve learned one or two delegation patterns that work and they stick to them. Without active champion intervention or a structured Week 2/3 session (Code 201, observability depth), plateau can look like adoption but the ceiling is much lower than it should be. This is when champion enabling matters.

When to Intervene

## A developer is stuck. The question is whether to help now or wait.

The wrong intervention at the wrong moment sends adoption backwards. There is a simple test.

The test is whether the developer is stuck on a **Claude Code problem** or a **workflow design problem**. If they can’t get Claude to do what they want (hallucinated output, prompt failures, context issues), that’s a technical intervention — help now. If they’re doing the same tasks they always did and Claude is just a faster autocomplete, that’s a workflow design problem — the delegation pattern needs rethinking, not the prompting technique.

  

**Week 1 interventions:** technical calibration, CLAUDE.md setup, first CLAUDE.md commit. Don’t push for velocity.

  

**Week 2 interventions:** delegation pattern review, plan mode encouragement, Code 201 session. Watch for plateau.

  

**Week 3 interventions:** auto-accept mode for defined task classes, hook configuration, agentic task structuring. Look for the teams whose usage is still climbing vs. those who plateaued.

  

**Week 4:** document the usage patterns. What worked? What broke? What should the team’s CLAUDE.md say that it doesn’t say yet?

Adoption Rule

A developer who has stopped experimenting is not a success story. **Plateau is not adoption.**

Simulation · Make the Call

## The Helios Software Day 16

Helios Software. Day 16 of a 30-day pilot. 10 developers. Java-to-Kotlin migration use case. The data is starting to come in. Three decisions, up to 6 points.

Live Scenario The Helios Software Day 16 3 decisions · 6 pts max

Score  **0**/6

1

Decision 1 · Reading the data

PR cycle time is flat compared to baseline. Usage data shows developers averaging 45 minutes per day in Claude Code. Prompting patterns haven’t changed since Week 1.

What does this tell you?

Choose one

A

Adoption is failing: Claude isn’t helping with migration tasks

The usage data contradicts this. Forty-five minutes daily is real engagement. The pattern hasn’t evolved, not collapsed.

Select

B

The team has plateaued and needs a Code 201 session to advance delegation patterns

Flat PR cycle time with consistent usage is the plateau signature. The tool is in their workflow but the ceiling hasn’t been raised.

Select

C

It’s too early to draw conclusions

Day 16 is not too early. This is exactly when plateau becomes visible. Waiting until Day 25 leaves insufficient time to intervene.

Select

2

Decision 2 · Intervention choice

You’ve identified a plateau. What’s the right move?

Which intervention best breaks the plateau at Day 16?

Choose one

A

Schedule a Code 201 session focused on plan mode and auto-accept for low-risk migration subtasks

This directly addresses the delegation ceiling. Developers learn how to structure tasks for higher-autonomy execution.

Select

B

Share examples of what other teams are achieving with Claude Code

Useful context but doesn’t change the delegation pattern. Use it as motivation framing alongside the Code 201 session.

Select

C

Increase check-in frequency to daily standups

Monitoring doesn’t change behaviour. The plateau is a workflow design problem, not a visibility problem.

Select

3

Decision 3 · Champion activation

After the Code 201 session, one developer (Priya) has made rapid progress. Her PR cycle time is down 40% from baseline. The rest of the team is still at plateau.

How do you use Priya’s progress?

Choose one

A

Have Priya run a 30-minute demo showing her CLAUDE.md setup, delegation patterns, and two before/after PR examples

Peer demonstration is the most effective adoption lever. It’s concrete, credible, and replicable by teammates.

Select

B

Feature Priya in your weekly report to the CTO

Good for stakeholder management but doesn’t change the team’s usage patterns. Use this alongside the peer demo, not instead of it.

Select

C

Ask Priya to mentor each developer individually

Scales poorly. Priya’s time is better spent on a single group demonstration than ten one-on-ones.

Select

Day 16 Simulation Complete

0/6

Your decision trail

Run the scenario again

 

LESSON 4 OF 7 COMPLETE

## You can read the adoption curve. *Now build the team behind it.*

Adoption is a design problem, not an enthusiasm problem. **Plateau** is predictable and addressable. The three-phase curve gives you the language to describe what’s happening and the intervention map to respond.

Up next · Lesson 5

Champion enablement

Champions are the practitioners who turn individual adoption into team-wide change. The next lesson covers what they need to succeed and how to equip them.
