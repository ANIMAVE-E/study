# Agent brief v2 — upgrade topics to `VZ.lesson` (step-through, animated, fun)

You own **one file** and **one slice of courses**. Your job: take the strongest topics in your slice and rebuild them as **`VZ.lesson`** — a stage that changes as the learner steps through, with a metaphor, a worked example, and a predict beat.

**Read these two files first, completely:**
- `site/visuals/_lib.js` — the `VZ.lesson` implementation and the full API comment above it.
- `site/visuals/lesson-ref.js` — **the worked reference**. Copy its shape exactly. Do not edit either file.

Also available: `site/visuals/keys.json` (every lesson key + its `.md` path).

---

## What "better" means here

The old visuals showed a *list of parts*. A `VZ.lesson` shows the idea **happening**, one step at a time, and the learner drives it. For each lesson you convert:

| Must have | Why |
|---|---|
| **5–7 steps**, each changing the stage in ONE way | one change per step, or the learner can't tell what mattered |
| A **claim title** per step ("Four steps, in order"), never a label ("Introduction") | the title is the thing to remember |
| **2–3 short sentences** of body, from the lesson | the picture shows *what*, the words say *why* |
| **≥1 `callout`** with `label:"Picture it"` — an everyday metaphor | gives a beginner something to hang the idea on |
| **≥1 `example`** — a concrete worked case with real values from the lesson | abstract rules don't stick; cases do |
| **≥1 `predict`** — a question, then the lesson's own answer behind "Show me" | committing before seeing is the strongest memory beat |
| A **persistent `model`** (table / code / stats) with the active row or line lit per step | the learner never has to hold the structure in their head |

## The API (exact)

```js
VZ.register("<lesson-key>", function (prose) {
  var viz = VZ.lesson({
    title: "Explore \u2192 Plan \u2192 Code \u2192 Commit",
    eyebrow: "The workflow",                    // small label above the stage
    layout: "chain",                            // chain | stack | grid
    model: {                                    // optional, pick ONE kind
      kind: "table", head: "What each step gives you",
      headers: ["Step", "What it gives you"], rows: [["Explore", "..."], ["Plan", "..."]]
      // or kind:"code", head:"Pseudocode", lines:["node:", "  value", "  next"]
      // or kind:"stats", head:"Readout"   (values come from each step's model.stats)
    },
    steps: [{
      kind: "Concept",                          // small tag: Concept / Step 1 / Grow / Compare...
      title: "A claim, not a label",
      body: ["First sentence.", "Second sentence."],   // string or array of paragraphs
      callout: { label: "Picture it", text: "an everyday metaphor",
                 tone: "picture" },             // picture (violet) | rule (green) | notice (orange)
      example: "a concrete case with real values\n\u2022 bullets are fine",
      predict: { q: "guess before you look...", a: "the lesson's own answer" },
      stage: {
        boxes: [{ id: "a", label: "Explore", sub: "reads files", tone: "green", badge: "\u2713" }],
        arrows: "auto",                         // "auto" | "none"
        activeArrows: [["a", "b"]],             // adjacent pairs only
        tags: [{ on: "a", text: "plan mode", hot: true }],
        active: ["a"], ghost: ["d"],
        note: "one quiet line under the picture"
      },
      model: { row: 1 }                         // or { highlight: [2,3] } / { stats: [{k,v}] }
    }]
  });
  VZ.mountAfter(prose, /an actual heading from this lesson/i, viz, { fallbackTop: true });
});
```

### How the stage works (important)
- Box `id`s are shared across steps. **Reuse the same id** so the box animates instead of being rebuilt.
- A step's `boxes` array = **what is visible on that step**. Omit a box to hide it; list it in `ghost` to show it faded (use for "removed / not yet / out of play" — never just delete it, the contrast teaches).
- `tone`: `green` · `violet` · `orange` · `mint` · `null` (dashed, for an empty/none box). Leave `tone` off for a plain box.
- `active` turns a box rust and lifts it — that is "this is the one happening now". One or two per step, not all.
- `tags` are labels that move between boxes across steps (`head`, `cur`, `now`, `approved`). `hot:true` makes a tag rust.
- `badge` is a tiny corner mark (`✓`, a count) that pops in.
- `layout`: `chain` for a sequence or flow (arrows between boxes), `stack` for layers (arrows point down), `grid` for a set of peers (no arrows).

Motion, reduced-motion, keyboard ← →, and the step list come free. **Never write your own animation code.**

---

## The law (§0.5) — this still binds
Every box label, tag, number, body sentence, example and predict answer must come from the lesson's own `.md`. **Invent nothing.** The one exception is the `Picture it` metaphor, which is allowed *because it is labelled as a metaphor* — keep it short and obviously an analogy.

Skip (do **not** convert): quizzes, intros/recaps, "try it out" pages, UI click-path walkthroughs, index pages, and photo/screenshot-only lessons.

## Scope — quality over coverage
Convert the **6–12 strongest topics** in your slice. A strong candidate has a real sequence, lifecycle, layered architecture, decision flow, or a set of named parts the lesson actually walks through. Leave everything else on its existing visual: those still work and now follow the new design.

## Rules
- Write **only** your assigned file. Never touch `_lib.js`, `lesson-ref.js`, `tokens.css`, `lesson.css`, `index.html`, another agent's file, or anything outside `site/visuals/`.
- Your file = one `(function(){ "use strict"; ... })();` IIFE, and it **must pass `node --check <yourfile>`**.
- Your file loads AFTER the old visuals, so a key you register **overrides** the old visual for that lesson. That is intended.
- Use `\u2192`-style escapes or plain ASCII for arrows; keep the file ASCII-safe where you can.

## Report back
1. Each key you converted: the layout, the model kind, and one line on why it is a real step-through.
2. Confirm every converted lesson has a metaphor, an example and a predict beat.
3. Confirm `node --check` passed.
4. Anything you deliberately left alone, and why.
