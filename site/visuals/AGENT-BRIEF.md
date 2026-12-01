# Agent brief — turn real diagrams into live visuals

You are one of several agents. You own **one JS file** and **one slice of courses**. Build live, interactive, animated visuals for the genuine diagrams in your lessons. Work only in your file.

## The law (§0.5) — read first
A visual must map to real content. Build one **only** where a lesson contains a genuine conceptual thing:
- a **spectrum / trade-off** (A on one end, B on the other),
- a **process / sequence / phases / lifecycle / steps**,
- a **framework / set of named parts** (e.g. "4 D's", "3 pillars"),
- a **comparison** of a few named options,
- a **decision / branching** flow.

**Skip** (do NOT build a visual for): photos, headshots, screenshots, UI captures, logos, decorative icons, or plain prose. If a lesson has no real diagram, **skip it**. Quality over coverage — five strong visuals beat forty weak ones.

Every label and number a visual shows must come **verbatim** from the lesson text. Never invent a value. If unsure, leave it out.

## What to produce
In your file, register one function per lesson that deserves a visual:

```js
VZ.register("<lesson-key>", function (prose, ctx) {
  var viz = VZ.steps({ /* ...from the lesson... */ });
  VZ.mountAfter(prose, /some heading in this lesson/i, viz, { hideFlat: true, fallbackTop: true });
});
```

- `<lesson-key>` = `"<pathSlug>/<courseSlug>/<lessonSlug>"`. Get the exact key and the lesson's `.md` path from `keys.json` in this folder.
- `prose` is the lesson's rendered `.prose` element. `VZ.mountAfter` inserts your viz after a matching heading and (with `hideFlat:true`) hides the flat icon/label block that followed it. If there is no good heading, use `VZ.prepend(prose, viz)`.

## The engine (window.VZ) — use these, don't reinvent
- `VZ.spectrum({ title, note, left, right, rightTag, hint, rows:[{name, q, leftText, rightText, v}] })` — v is 0–100 resting position; markers are draggable + keyboard.
- `VZ.steps({ title, note, steps:[{label, body}] })` — Back/Next walkthrough with a node track that lights up.
- `VZ.nodes({ title, note, items:[{name, sub, body}] })` — framework pills, click to expand `body`; reveal with stagger.
- `VZ.mountAfter(prose, /heading/i, viz, {hideFlat, fallbackTop})`, `VZ.prepend(prose, viz)`, `VZ.register(key, fn)`, `VZ.el(tag, cls, html)`.
- Motion, reduced-motion, and keyboard a11y are built in. Don't add your own animation hacks.

`body` fields accept simple HTML (`<strong>`, `<br>`, `<em>`). Escape `<`/`&` in any literal user text.

## Rules
- Write **only** your assigned file. Do not edit `_lib.js`, `visuals.js`, `index.html`, other agents' files, or anything outside `site/visuals/`.
- Read your lessons' `.md` files (paths in `keys.json`) to get real content.
- Your file must be wrapped in one `(function(){ "use strict"; ... })();` IIFE and must pass **`node --check <yourfile>`**. If it doesn't parse, fix it before finishing.
- Pick the primitive that fits the diagram's shape (spectrum / steps / nodes). One viz per lesson.

## Report back
List, for your slice:
1. Each lesson you added a visual to: its key, the primitive used, and the one-line reason it's a real diagram.
2. Lessons you deliberately skipped and why (photo-only, prose-only, etc.).
3. Confirm `node --check` passed on your file.
