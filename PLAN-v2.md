# PLAN v2 — Study Lab redesign: fun, interactive, visual-first

Two references, two different jobs. Measured from their live CSS/DOM on 2026-11-28.

| Reference | What we take from it | What we do NOT take |
|---|---|---|
| [designed-to-scale](https://designed-to-scale.vercel.app/) | **Font + colour + shadow language** | its content, its logo |
| [byte-sized-algorithms /linked-lists](https://byte-sized-algorithms.vercel.app/#/linked-lists/1) | **The visual teaching pattern** (stage + steps + model) | its lessons, its diagrams |

---

## 1. What is wrong with the site today

The content and the reader work. The *learning* is still flat:

| Today | Problem |
|---|---|
| 115 visuals, mostly static pills + 3 primitives | Shows a list, doesn't show a thing *happening* |
| Inter sans, Algo-Lab coral palette | Not the look the user picked |
| Soft paper shadows | Reads as "document", not "lab you can poke" |
| No worked example inside a visual | Learner reads *about* the idea, never watches it run |
| No metaphor | Nothing to hang an abstract idea on |

---

## 2. Measured facts — designed-to-scale (the design reference)

**Font: JetBrains Mono for EVERYTHING.** One family, whole site (`--font: "JetBrains Mono", ui-monospace, …`). Small and dense: 11px / 12px / 12.5px / 13px dominate. Heavy weights: 600 / 700 / 800. Positive letter-spacing (`.02em` → `.08em`).

**Palette (light):**
| Token | Hex | Job |
|---|---|---|
| `--paper` | `#f4ebe0` | page (warmer, yellower than today) |
| `--sheet` / `--card` | `#f9f2e8` / `#f8f0e6` | raised surfaces |
| `--line` / `--line-strong` | `#ddd3c5` / `#c6bbac` | borders |
| `--edge` | `#46413b` | dark drawn edge |
| `--ink` / `--ink-2` | `#1d1b18` / `#34302b` | text |
| `--muted` / `--muted-2` | `#6f6961` / `#8b847a` | secondary text |
| `--green` / `--green-2` / `--green-3` | `#cfe3b2` / `#b2d491` / `#7fc278` | the main accent family |
| `--violet` / `--violet-tile` | `#e7ddf5` / `#ebe3f1` | second category |
| `--orange` / `--mint` | `#fcdcbd` / `#dff0de` | third / fourth category |
| `--rust` / `--rust-2` | `#d0683a` / `#d97a4f` | the hot "active / now" accent |

**Dark:** `--paper:#211e1a`, `--card:#26231e`, `--ink:#efe6d6`, `--muted:#a3998b`, tiles deepen (`--green:#3f4c2b`, `--violet:#493563`).

**The signature move — hard offset shadow:**
```css
--pop-shadow: 1.5px 2.5px 0 var(--drop);   /* --drop = --ink */
```
No blur. A solid ink offset, like a sticker or a printed block. This single token is most of the playful, tactile feel.

**Radius:** `12px` base (`--radius`), with 8/9px on controls, 3/4px on chips.
**Easing:** `cubic-bezier(.2,.7,.2,1)` for normal moves, **`cubic-bezier(.34,1.56,.64,1)`** for overshoot (the bouncy, fun one).

## 3. Measured facts — byte-sized-algorithms (the visuals reference)

The linked-lists lesson is built from **named SVG actors** that mutate per step:
`actor block node` (value boxes) · `actor ptr` (pointer arrows) · `actor tag` / `tag--coral` / `tag--quiet` (labels: `head`, `cur`, `prev`) · `beads` (read order) · `actor runner`.

The screen is five parts working as one:
1. **Stage** — nodes `12 → 33 → 27 → 45 → null`, tags pointing at them. Mutates every step.
2. **Step list** — `IN THIS LESSON`, 7 numbered steps, clickable.
3. **Step card** — `STEP 1 / 7` · `CONCEPT` · claim title · 2–3 sentences · a callout.
4. **Metaphor callout** — `PICTURE IT: A treasure hunt. Each clue tells you where to find the next one.`
5. **Persistent model** — `In memory` (address/value/next table) **and** `Pseudocode` (numbered lines), with the active row/line lit.

Buttons name their destination: `Next: Follow the pointers`.

---

## 4. The plan

### Phase A — Design swap (Lead, this turn)
1. New `site/tokens.css` carrying the designed-to-scale palette, mono font, `--pop-shadow`, radii, both easings, light + dark.
2. Repoint `styles.css` at the new tokens: JetBrains Mono everywhere, cream paper, hard offset shadows on cards/buttons/pills, green as the resting accent and **rust as "active now"**.
3. Self-host nothing new: JetBrains Mono already loads from the font CDN in `index.html`.

### Phase B — New teaching engine (Lead, this turn)
Add **`VZ.lesson()`** to `site/visuals/_lib.js` — the byte-sized pattern as one declarative call. Agents write *data*, never animation code:

```js
VZ.lesson({
  title: "...", layout: "chain",          // chain | stack | grid
  model: { kind: "code", lines: [...] },  // persistent panel, optional
  steps: [{
    kind: "CONCEPT", title: "A claim, not a label",
    body: "Two or three short sentences.",
    callout: { label: "PICTURE IT", text: "an everyday metaphor" },
    example: "a concrete worked case with real values",
    stage: { boxes:[{id,label,sub,tone}], arrows:[[from,to]],
             tags:[{on,text,hot}], active:[ids], ghost:[ids] },
    model: { highlight:[2,3] }            // light those lines
  }]
});
```
One `render(state)` drives stage + card + list + model together (the sync rule). CSS transitions on `fill`/`transform`/`opacity` animate changes for free. Keyboard ← →, reduced-motion, and a `PREDICT` beat come built in.

Kept from the existing engine: `spectrum`, `steps`, `nodes` (115 visuals keep working, restyled by the new tokens).

### Phase C — Agent wave (max effort, claude-opus-5.5)
Five agents, one file each, one slice of courses each. Each one **upgrades its best topics to `VZ.lesson`** — a real stage, a metaphor, a worked example, a persistent model — and leaves the rest on the existing primitives.

| Agent | File | Slice |
|---|---|---|
| L1 | `visuals/lesson-arch-a.js` | Architect 01–04 |
| L2 | `visuals/lesson-arch-b.js` | Architect 05–07 |
| L3 | `visuals/lesson-arch-c.js` | Architect 08–11 |
| L4 | `visuals/lesson-assoc-a.js` | Associate 01–05 |
| L5 | `visuals/lesson-assoc-b.js` | Associate 06–10 |

A `VZ.lesson` registered for a key **overrides** the older visual for that lesson, so the upgrade is additive and nothing breaks.

### Phase D — Review (Lead)
Serve, screenshot desktop + mobile in light and dark, fix, report.

---

## 5. Rules that still bind

- **The law (§0.5):** every box, arrow, tag, number and label must come from the lesson text. No invented values. Metaphors are clearly marked `PICTURE IT` so they are never mistaken for source facts.
- Photos, screenshots, quizzes and UI click-paths stay as they are — animating them would be decoration.
- Reduced-motion jumps to end states; every control is keyboard reachable.
- This stays a **local study build**. Publishing Anthropic's content remains a separate decision.
