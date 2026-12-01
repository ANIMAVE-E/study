# DESIGN BRAIN — "Warm Paper Lab"

A reusable design system for your next website.
Reverse-engineered from **Algo Lab** ([byte-sized-algorithms.vercel.app](https://byte-sized-algorithms.vercel.app/#/big-o/1)), measured from its live CSS, then extended with original signature moves (Part B) so your site is not a copy.

> How to use: give this whole file to your AI builder / developer as the design contract. Every value here is a real token. Part A is the proven base. Part B is what makes yours unique.

---

## 0. The Soul (read this first)

| Idea | Rule |
|---|---|
| **Feel** | A calm, warm desk. Paper, ink, one red pencil. |
| **Not** | Not neon, not glassy, not gradient-heavy, not "SaaS blue". |
| **One accent** | Coral is the only loud colour. It means "look here / this is live". |
| **Teach by moving** | The picture changes as the words change. Text and diagram are one thing. |
| **Quiet chrome** | Navigation is thin and grey so content wins. |
| **Craft in the tiny** | Odd-precision values (650 weight, 14.5px text, 7px chip radius). Nothing is a default. |

Design principle in one line: **"Warm paper, black ink, one coral idea at a time."**

---

# PART A — THE MEASURED SYSTEM

## 1. Colour

### 1.1 Light theme (default warm paper)

| Token | Hex | Job |
|---|---|---|
| `--page` | `#f7f4ee` | Whole-page background |
| `--paper` | `#f7f4ee` | Base surface |
| `--paper-raised` | `#f9f7f2` | Cards, stage, raised panels |
| `--paper-sunk` | `#e9e3da` | Wells, inputs, quiet tags |
| `--paper-sunk-strong` | `#e1dbd2` | Pressed / deeper wells |
| `--line-soft` | `#e7e3db` | Hairline inside cards |
| `--line` | `#dfdbd2` | Default border |
| `--line-strong` | `#cfc9bf` | Dividers, scrollbar, disabled border |
| `--ink` | `#2a2b2f` | Headings, main text (never pure black) |
| `--ink-2` | `#434247` | Body text |
| `--ink-3` | `#77746f` | Secondary / meta text |
| `--ink-4` | `#a5a19a` | Placeholder, disabled |
| `--coral` | `#e2705a` | THE accent |
| `--coral-deep` | `#d6624b` | Accent hover / pressed |
| `--coral-300` | `#f3bcae` | Accent border, strong tint |
| `--coral-200` | `#f7cec0` | Highlight mark (`::selection`, `<mark>`) |
| `--coral-100` | `#fae0d6` | Soft tint background |
| `--coral-50` | `#fcece5` | Faintest tint |
| `--coral-ink` | `#7c2717` | Text on coral tints |
| `--hover` | `#2b2c300d` | Universal hover wash (ink at 5%) |
| `--veil` | `#e9e3da9e` | Modal backdrop |
| `--grid-line` | `#d2cabd` | Diagram floor grid |

### 1.2 Dark theme (warm night, not blue night)

| Token | Hex |
|---|---|
| `--page` | `#0b0c0e` |
| `--paper` | `#141518` |
| `--paper-raised` | `#1a1b1f` |
| `--paper-sunk` | `#24262b` |
| `--paper-sunk-strong` | `#2e3036` |
| `--line-soft` | `#1f2125` |
| `--line` | `#26282d` |
| `--line-strong` | `#383b42` |
| `--ink` | `#f2f0eb` |
| `--ink-2` | `#c8c5bf` |
| `--ink-3` | `#908d87` |
| `--ink-4` | `#66645f` |
| `--coral` | `#e8694e` |
| `--coral-deep` | `#f07a5f` (hover goes **lighter** in dark) |
| `--coral-300 / 200 / 100 / 50` | `#94402e` / `#6e2f21` / `#4c2219` / `#271612` (tints **invert** to deep embers) |
| `--coral-ink` | `#f6ab98` |
| `--hover` | `#ffffff0f` |
| `--veil` | `#060708a8` |

**Key dark-mode lesson:** the tint ramp flips. In light, `coral-50` is near-white pink. In dark, `coral-50` is near-black ember. Never reuse light tints in dark.

### 1.3 Code block palette (same in both themes, slightly deeper in dark)

| Token | Light | Dark |
|---|---|---|
| `--code-bg` | `#2d2e32` | `#101114` |
| `--code-fg` | `#e9e6e0` | same |
| `--code-dim` | `#a3a7b8` | `#9da1b0` |
| `--code-gutter` | `#7c7e87` | `#6c6e77` |
| `--code-kw` (keywords) | `#f08a6d` | same — coral family |
| `--code-str` (strings) | `#e6c477` | same — warm gold |
| `--code-type` (types) | `#93cfc6` | same — muted teal |

Code is always a dark slab, even in light mode. It reads as "a different material" on the paper.

### 1.4 Colour rules
1. Greys are **warm** (yellow-brown undertone). Never use cool `#f5f5f5`-style greys.
2. Ink is never `#000`. Paper is never `#fff`.
3. Coral covers **< 5 %** of any screen.
4. White text on coral (`--on-coral: #fff`) is used only on bold, large buttons. For small text on coral, use `--coral-ink` on a coral tint.
5. Theme is set **before first paint** (inline script in `<head>` reads `localStorage['<app>:theme']`, falls back to `prefers-color-scheme`), and also updates `<meta name="theme-color">`.

---

## 2. Texture — the paper grain

A full-screen noise layer makes flat colour feel like real paper.

```css
body::after {
  content: "";
  position: fixed; inset: 0;
  z-index: 100;
  pointer-events: none;
  mix-blend-mode: var(--grain-blend);   /* light: multiply | dark: soft-light */
  opacity: var(--grain);                /* light: .55      | dark: .22 */
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0.06 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
```

Rule: grain sits **above** everything but cannot be clicked. It is the cheapest "premium" trick in the system.

---

## 3. Typography

### 3.1 Families
```css
--font-sans: "Inter Variable", "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
--font-mono: "JetBrains Mono Variable", "JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;
```
Plus per-language fallback stacks via `--script-fonts` (Chinese SC/TC, Japanese, Korean, Devanagari, Arabic, Hebrew). Set them on `:lang(...)` so every script gets a native font.

### 3.2 Scale (as measured — small, dense, precise)

| Role | Size | Weight | Tracking |
|---|---|---|---|
| Page title / lesson H1 | 27–30px | 750–780 | -0.032em |
| Section heading | 22px | 700 | -0.02em |
| Card heading / step title | 17.5–19px | 680 | -0.016em |
| Lead body | 15px (base), line-height 1.4 | 450–470 | -0.006em |
| UI body | 14–14.5px | 500 | -0.01em |
| Small UI / nav | 13–13.5px | 560–620 | -0.01em |
| Meta / chip | 12–12.5px | 600–650 | 0 |
| Eyebrow label (`CONCEPT`, `STEP 1 / 7`) | 10.5–11.5px, UPPERCASE | 650 | **+0.06em** |
| Code | 12.8–13.8px mono | 500 | 0 |

### 3.3 Type rules
1. Use **variable-font in-between weights** (560, 620, 650, 680, 750). This is a big part of the "crafted" look.
2. Big text gets **tighter** tracking. Tiny uppercase gets **looser** tracking.
3. `-webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility;`
4. Numbers in stats use `font-variant-numeric: tabular-nums` so counters do not wobble.
5. Body base is 15px — the whole app is slightly smaller than normal web; it feels like a tool, not a blog.

---

## 4. Shape, depth, spacing

### 4.1 Radius (only three)
| Token | Value | Used on |
|---|---|---|
| `--r-card` | `14px` | Cards, panels, stage, modals |
| `--r-ctl` | `8px` | Buttons, inputs, search |
| `--r-chip` | `7px` | Chips, tags, kbd keys |

Nested rule: inner radius ≈ outer radius − padding. Never put a 14px child in a 14px parent with padding.

### 4.2 Shadows (warm brown, layered, with a top light-edge)

```css
/* light */
--shadow-ctl:   0 1px 0 #fffc inset, 0 1px 2px #4a3a280d;
--shadow-card:  0 1px 0 #ffffffbf inset, 0 1px 2px #4a3a280a, 0 6px 14px -8px #4a3a281f;
--shadow-coral: 0 1px 0 #ffffff38 inset, 0 1px 2px #a03c2847, 0 4px 10px -4px #d45f4873;
--shadow-pop:   0 1px 0 #ffffffbf inset, 0 2px 4px #4a3a280f, 0 30px 60px -22px #4a3a2873;

/* dark */
--shadow-ctl:   0 1px 0 #ffffff0d inset, 0 1px 2px #0006;
--shadow-card:  0 1px 0 #ffffff09 inset, 0 10px 24px -14px #000000b3;
--shadow-coral: 0 1px 0 #ffffff2e inset, 0 1px 2px #00000080, 0 6px 16px -6px #e8694e80;
--shadow-pop:   0 1px 0 #ffffff0d inset, 0 0 0 1px #00000080, 0 30px 70px -20px #000000d9;
```

Secrets:
- Shadow colour is **brown** `#4a3a28`, not black. Warm paper casts warm shadows.
- Every shadow starts with a **1px inset white top edge** — a fake light source from above. This makes flat cards feel cut from card stock.
- The coral button has its **own coral glow** shadow.
- Big negative spread (`-22px`) keeps tall shadows soft and tight to the object.

### 4.3 Elevation ladder
| Level | Surface | Shadow |
|---|---|---|
| 0 | `--page` | none |
| 1 | `--paper-raised` + `1px --line` | `--shadow-card` |
| 2 | Buttons/inputs | `--shadow-ctl` |
| 3 | Search finder, menus, toasts | `--shadow-pop` over `--veil` |

Use **one** separation method per surface: border + soft shadow on cards; fill only on wells.

### 4.4 Spacing
The system uses a **tight 2px-step rhythm**, not a strict 8-grid: `2, 4, 6, 8, 9, 10, 11, 12, 13, 14` for gaps; card padding is optical, e.g. `15px 18px 16px 19px` (a hair more on the left and bottom to balance text).

Recommended tokens for your project:
```css
--s-1: 2px; --s-2: 4px; --s-3: 6px; --s-4: 8px; --s-5: 10px;
--s-6: 12px; --s-7: 14px; --s-8: 18px; --s-9: 24px; --s-10: 32px; --s-11: 48px;
```

---

## 5. Layout

### 5.1 The three-column "lab bench"
```css
.app {
  display: grid;
  grid-template-columns:
    clamp(262px, 14.2vw, 276px)   /* left rail: course contents */
    minmax(0, 1fr)                /* centre: the stage (diagram) */
    clamp(400px, 23.5vw, 440px);  /* right: lesson text + code + stats */
}
```

| Column | Content | Feel |
|---|---|---|
| Left rail | Chapters `01. Foundations 0/4`, lessons, progress `0 / 86` | Quiet, grey, thin scrollbar |
| Centre stage | Big isometric diagram on a gridded floor | The hero. Most space. |
| Right panel | Step list, step card, Back/Next, pseudocode, live stats | Reading desk |

### 5.2 Top bar
Left: menu toggle + logo. Centre: `Learn · Practice · Cheatsheets · Challenges · Progress`. Right: search (`Search topics, algorithms...` with ⌘K), language `EN`, theme toggle, credit link.

### 5.3 Breakpoints (measured)
| Width | Change |
|---|---|
| ≤ 1480px | Tighten paddings |
| ≤ 1340px | Narrow side columns |
| ≤ 1260px | Left rail becomes a drawer (`Course contents` button) |
| ≤ 900px | Stage + panel stack: `minmax(0,1fr) clamp(340px,37vw,430px)` then single column |
| ≤ 900px **and** height ≤ 520px | Landscape-phone special layout |
| ≤ 640px | Phone: one column, sticky step controls |
| ≤ 380px | Tiny phones: smaller type and chips |

Lesson learned: they design for **short-and-wide** screens too, not just narrow ones.

---

## 6. Components

### 6.1 Buttons
| Kind | Rest | Hover | Disabled |
|---|---|---|---|
| Primary (`Next: …`) | `--coral` fill, white text, `--shadow-coral`, `--r-ctl` | `--coral-deep` | `--paper-sunk` fill, `--line-strong` border, `--ink-4` text, no glow |
| Secondary (`Back`) | `--paper-raised`, `1px --line`, `--shadow-ctl` | `--hover` wash | `--ink-4` text |
| Ghost / icon | transparent | `--hover` | — |

Focus for all: `outline: 2px solid var(--coral); outline-offset: 2px;` (inside lists: offset `-2px`).
Primary label is **specific**: "Next: Double the input", "Next lesson: Memory & Pointers". Never just "Next".

### 6.2 Step card (the core lesson unit)
```
┌───────────────────────────────┐
│ STEP 1 / 7          CONCEPT   │  ← eyebrow row, 11px caps, +0.06em
│ Count steps, not seconds      │  ← 19px / 680
│                               │
│ Body paragraph, 15px, ink-2…  │
│                               │
│ ┃ NOTICE                      │  ← callout: coral-50 fill, coral bar
│ ┃ On small inputs almost…     │
│                               │
│ [ Back ]   [ Next: Double… → ]│
└───────────────────────────────┘
```
Callout kinds seen: `NOTICE`, `READ IT AS`, `RULE OF THUMB`. Each = eyebrow + one short sentence.
Step-kind eyebrows: `CONCEPT`, `GROW`, `CONSTANT`, `LOGARITHMIC`, `LINEAR`, `QUADRATIC` — the eyebrow names the *type* of idea.

### 6.3 Step list ("In this lesson")
Numbered 1–7. Done = ink, current = coral number + bold, future = `--ink-3`. Click jumps.

### 6.4 Pseudocode card
Dark `--code-bg` slab, line-number gutter (`--code-gutter`), keywords coral. The **active line(s) light up** as the step changes.

### 6.5 Live stats card ("Steps taken")
Rows: `O(1) constant — 1`, `O(log n) — 3`, `O(n) — 8`, `O(n²) — 64`. Footnote: "Steps for n = 8 items." Changed values animate with `tick-up` / `chip-in` (see Motion).

### 6.6 Chips / tags
| Kind | Fill | Text |
|---|---|---|
| Loud tag | `--ink` | `--paper` |
| Quiet tag | `--paper-sunk-strong` | `--ink-2` |
| Highlight | `--coral-100` | `--coral-ink` |

### 6.7 Search finder (⌘K)
Full-screen `--veil`, panel with `--shadow-pop`, enters with `finder-in` (fade + 8px drop + 0.985 scale).

### 6.8 Toast
Bottom-centre, `--shadow-pop`. If triggered again while visible, it **nudges** (`scale(1.045)` at 40%) instead of stacking.

### 6.9 Progress
Per-chapter `0/4` counters in the rail + global `0 / 86`. Stored in `localStorage` — no login needed.

---

## 7. The Isometric Diagram Language (the hero)

All diagrams are **SVG isometric blocks** on a gridded floor.

| Token | Light | Job |
|---|---|---|
| `--iso-top` | `#faf8f3` | Top face (lightest — light from above) |
| `--iso-left` | `#f2eee7` | Left face (mid) |
| `--iso-blush` | `#fbe2d8` | Highlighted block |
| `--iso-blush-soft` | `#fcebe3` | Gentle highlight |
| `--iso-blush-deep` | `#f8d2c5` | Strong highlight side |
| `--obj-ink` | `var(--ink)` | Outline stroke on all objects |
| `--out-*` | `#f3f0ea…#b7b1a8` | "Out of play" ghosted items |
| `--cast` | `#4f3d2a` @ `.24` | Floor shadow (dark: `#000` @ `.45`) |
| `--grid-line` | `#d2cabd` | Floor grid |

Rules:
1. Three faces per block: top lightest, left mid, right darkest. Light always from top-left.
2. Every object has a dark **ink outline** (1.15–1.8px). It looks hand-inked.
3. Active things turn **blush/coral**. Removed things turn **ghost grey** (`--out-*`) instead of vanishing — you see the history.
4. Colours change with `transition: fill .4s` — slow enough to *watch*.
5. Pointers are dashed lines that **run** (`ptr-run`: dash offset animates).
6. "Beads" (coral dots) mark the current item; they `bead-pop` when consumed.
7. A `spot` ripple (scale .78 → 1.38, fade) draws the eye to a change.
8. Labels sit on small tags: loud (`--tag-fill: ink`) or quiet.

---

## 8. Motion

### 8.1 Easing curves (measured)
| Name | Curve | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(.2,.7,.2,1)` | Default for everything (most used) |
| `--ease-out-soft` | `cubic-bezier(.2,.8,.2,1)` | Panels, pages |
| `--ease-pop` | `cubic-bezier(.2,.9,.3,1.2)` | Small overshoot: chips, badges |
| `--ease-in-out` | `cubic-bezier(.3,0,.6,1)` | Drawers opening/closing |
| `--ease-glide` | `cubic-bezier(.3,.7,.2,1)` | Long moves |

### 8.2 Durations
| Speed | Time | Use |
|---|---|---|
| Instant | `.15s` | Hover backgrounds |
| Quick | `.25s` | Opacity, toasts |
| Normal | `.26–.35s` | Drawers, theme swap (`.3s` bg + colour) |
| Watchable | `.4s` | Diagram fills/strokes — the learner must see it |

### 8.3 Keyframes library
```css
@keyframes fresh-in     { from { opacity:0; transform: translateY(8px) } }
@keyframes tick-up      { from { opacity:0; transform: translateY(5px) } }
@keyframes chip-in      { from { opacity:0; transform: translateY(5px) scale(.9) } }
@keyframes finder-in    { from { opacity:0; transform: translateY(-8px) scale(.985) } }
@keyframes toast-nudge  { 40% { transform: translate(-50%) scale(1.045) } }
@keyframes page-to-left { to   { opacity:0; transform: translateX(-30px) } }
@keyframes page-from-right { from { opacity:0; transform: translateX(30px) } }
@keyframes row-press    { from { transform: scale(.94) } }
@keyframes spot         { 0%{opacity:0;transform:scale(.78)} 18%{opacity:1} to{opacity:0;transform:scale(1.38)} }
@keyframes bead-pop     { 0%{opacity:.9;transform:scale(.8)} to{opacity:0;transform:scale(2.2)} }
@keyframes ptr-run      { to { stroke-dashoffset: -11.5px } }
```

### 8.4 Motion rules
1. Moves are **small**: 5–8px lifts, 30px page slides, scale 0.9–1.045. Never big swoops.
2. Step change direction matters: Next slides content **left**, Back slides it **right** (`page-to-left` / `page-from-right` and the reverse).
3. Only things that **changed** animate (`.is-changed`, `.is-fresh`, `.is-ticked`).
4. Lists fade at their scroll edges (`--fade-earlier / --fade-later: 30px` mask).
5. **Every** animation has a `@media (prefers-reduced-motion: reduce) { animation: none; transition: none }` twin. 8 such blocks exist in the source.

---

## 9. Voice & content

| Rule | Example from the site |
|---|---|
| Short sentences, plain words | "Seconds depend on the machine. So instead we count steps." |
| One idea per step | 7 steps for Big-O, each with one title |
| Titles are claims, not labels | "Count steps, not seconds" (not "Introduction") |
| Real numbers | "A million items take about 20 steps. A billion take about 30." |
| Pseudocode in English | `repeat: look at the middle, keep one half` |
| Button names the destination | "Next: O(n²): quadratic" |
| Callouts are one sentence | NOTICE / READ IT AS / RULE OF THUMB |

---

## 10. Accessibility & quality checklist (all present on the source)
- [ ] Coral 2px `:focus-visible` outline on every control
- [ ] Real `<button>` / `<a>` with `aria-label` ("Course contents", "Search topics and algorithms", "Switch to the light theme") and `aria-expanded`
- [ ] Theme set before paint — no flash
- [ ] `color-scheme: light dark` meta + `theme-color` meta updated per theme
- [ ] Reduced-motion fallbacks for every keyframe
- [ ] Native script fonts per language (`:lang()` + `--script-fonts`)
- [ ] Canonical URL, Open Graph 1200×630 image with `og:image:alt`, Twitter card
- [ ] Page title per route: `Big-O Notation · Algo Lab`
- [ ] Hash routes keep deep links simple: `#/big-o/1`
- [ ] Contrast: white on coral `#e2705a` is ~3.2:1 → only for **large/bold** button labels. For small text use `--coral-ink #7c2717` on `--coral-100` (≈ 8:1).

---

# PART B — YOUR UNIQUE LAYER (original additions)

The base above is borrowed. These signature moves are **new** and make your site its own. Pick 3–5; don't use all at once.

## B1. "Ink & Ember" — a second accent with a job
Add one secondary hue that is **only for success / done**: a muted sage.
```css
--sage: #6f9a7e;  --sage-100: #e3ece4;  --sage-ink: #24432f;      /* light */
--sage: #7fae8f;  --sage-100: #1b2a20;  --sage-ink: #bfe0c9;      /* dark */
```
Rule: coral = "now / attention", sage = "done / safe". Never use them side by side at equal size.

## B2. Margin Notes
Real paper has handwriting in the margin. Add a marginal annotation that sits outside the content column, joined by a thin hand-drawn curve.
```css
.margin-note {
  font-family: "Caveat", "Patrick Hand", cursive;   /* the ONLY place a script font appears */
  font-size: 17px; color: var(--coral-deep);
  transform: rotate(-2deg);
}
.margin-note__arrow { stroke: var(--coral); stroke-width: 1.4; fill: none;
  stroke-dasharray: 120; stroke-dashoffset: 120;
  animation: draw-in .6s var(--ease-out) .2s forwards; }
@keyframes draw-in { to { stroke-dashoffset: 0 } }
```
Use for: tips, "new!", pricing hints, "this is the part people miss". Max one per screen.

## B3. Stamp of Done
When a user finishes something (step, form, checkout), a round ink **stamp** lands on the card.
```css
.stamp {
  width: 64px; height: 64px; border-radius: 50%;
  border: 2px solid var(--sage); color: var(--sage);
  font: 750 10.5px/1 var(--font-sans); letter-spacing: .08em; text-transform: uppercase;
  display: grid; place-items: center;
  transform: rotate(-12deg);
  mask-image: url(#grain-mask);          /* rough ink edges */
  animation: stamp-in .32s var(--ease-pop) both;
}
@keyframes stamp-in { from { opacity: 0; transform: rotate(-12deg) scale(1.6) } }
```
Reduced motion: just appear.

## B4. Pencil Underline links
Links are not underlined by default lines. They get a slightly wobbly SVG pencil stroke that draws in on hover.
```css
a.pencil { background: url("data:image/svg+xml,...wobbly-path...") bottom left / 0% 6px no-repeat;
  transition: background-size .35s var(--ease-out); }
a.pencil:hover { background-size: 100% 6px; }
```

## B5. Desk Light (cursor-aware warmth)
A huge, very faint warm radial light follows the cursor on the page background — like a desk lamp over paper.
```css
body { background:
  radial-gradient(600px circle at var(--mx,50%) var(--my,30%), #fff6e8 0%, transparent 60%),
  var(--page); }
[data-theme=dark] body { background:
  radial-gradient(600px circle at var(--mx,50%) var(--my,30%), #2a1f17 0%, transparent 60%),
  var(--page); }
```
```js
addEventListener('pointermove', e => {
  document.body.style.setProperty('--mx', e.clientX + 'px');
  document.body.style.setProperty('--my', e.clientY + 'px');
}, { passive: true });
```
Off on touch devices and under reduced motion.

## B6. Isometric everything (beyond diagrams)
Use the iso block language for **non-teaching** sites too:
- Feature icons = tiny 3-face iso blocks (top `--iso-top`, left `--iso-left`, ink outline).
- Pricing tiers = stacked iso slabs (1, 2, 3 high).
- Empty states = a single iso box with its lid off.
- Hero = an iso "desk" scene of your product.
Keep: light from top-left, 1.5px ink outline, blush = active.

## B7. Chapter Tabs on cards
Big cards get a small paper **tab** sticking out of the top edge (like a folder), carrying the eyebrow (`01`, `CONCEPT`, `PRO`).
```css
.card--tabbed { position: relative; margin-top: 14px; }
.card--tabbed::before {
  content: attr(data-tab);
  position: absolute; top: -14px; left: 18px; height: 14px; padding: 0 10px;
  background: var(--paper-raised); border: 1px solid var(--line); border-bottom: 0;
  border-radius: 7px 7px 0 0;
  font: 650 10.5px/14px var(--font-sans); letter-spacing: .06em; color: var(--ink-3);
}
```

## B8. Night Ink mode (third theme)
Besides light/dark: **Blueprint** — deep navy paper `#14213a`, ink `#e8eefc`, grid lines `#2a3b5e`, accent stays coral. Diagrams become white outlines with no face fills. Great for "developer" or "docs" sections.

## B9. Sound of paper (optional, off by default)
Tiny, quiet sounds (≤ 80 ms, −24 dB): page turn on Next, soft stamp on Done. A speaker icon in the top bar toggles it. Never autoplay on.

## B10. Signature 404 / empty pages
An iso block falls over and lands as ghost grey (`--out-*` colours), with a margin note: "this page wandered off". Button: "Back to the desk".

---

# PART B+ — MORE UNIQUE TOUCHES (second batch)

More signatures. Same rule: pick a few, don't stack them all. These lean harder into the "paper desk" world and into motion that carries meaning.

## B11. Grid-paper background (engineering pad)
The page is not blank paper — it is faint graph paper, like a lab notebook. Lines are almost invisible; they give depth and a sense of "measured".
```css
body {
  background-image:
    linear-gradient(var(--grid-line) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
  background-size: 28px 28px;
  background-position: -1px -1px;
}
[data-theme=dark] body { background-size: 28px 28px; } /* grid-line token already dims in dark */
```
Keep opacity low (the `--grid-line` token is already a near-paper grey). Cards sit on top as solid paper, hiding the grid — so the grid only shows in the gutters.

## B12. Dog-ear corner (folded page)
Important cards get one folded corner, like a page someone turned down to find later. Pure CSS, no image.
```css
.card--dogear { position: relative; }
.card--dogear::after {
  content: ""; position: absolute; top: 0; right: 0;
  width: 22px; height: 22px;
  background: linear-gradient(225deg, var(--paper-sunk) 0 50%, transparent 50%);
  border-bottom-left-radius: 4px;
  box-shadow: -1px 1px 2px #4a3a2817;
}
```
Use for: the recommended pricing tier, a saved item, the current lesson.

## B13. Ink-draw section dividers
Section breaks are not a flat `<hr>`. They are a short hand-inked rule that **draws itself** when scrolled into view.
```css
.rule-ink { height: 2px; width: 72px; border: 0;
  background: var(--ink); border-radius: 2px;
  transform-origin: left; transform: scaleX(0);
  transition: transform .5s var(--ease-out); }
.rule-ink.in-view { transform: scaleX(1); }
```
Pair with an `IntersectionObserver` that adds `.in-view`. Reduced motion: start at `scaleX(1)`.

## B14. Tabular "ledger" numbers that roll
Any changing number (price, count, score, stats) uses a **rolling digit** reel, like an odometer, so value changes feel physical. Each digit column slides; only changed columns move.
```css
.reel { display: inline-flex; font-variant-numeric: tabular-nums; overflow: hidden; }
.reel__col { display: flex; flex-direction: column;
  transition: transform .45s var(--ease-out-soft); }
/* translateY(-digit * 1em) to show the right digit */
```
Rule: this is the paid cousin of the `tick-up` keyframe already in the base. Use it only on hero numbers, not everywhere.

## B15. "Pinned" notes with a real pushpin / tape
A note or alert looks pinned to the board. Two styles:
- **Tape**: a semi-opaque strip across the top corner, rotated 3°, with a soft shadow.
- **Pin**: a small coral circle with an inset highlight at the note's top-centre.
```css
.note--taped { transform: rotate(-.5deg); }
.note--taped::before { content: ""; position: absolute; top: -8px; left: 24px;
  width: 54px; height: 18px; transform: rotate(-4deg);
  background: #d9cdba66; box-shadow: 0 1px 2px #4a3a281a;
  backdrop-filter: saturate(.8); }
```
Use for: testimonials, changelog entries, a "note from the team".

## B16. Weight-shift hover (type gets bolder, not bigger)
Because the system uses a variable font, interactive text **gains weight** on hover instead of changing colour or size. Nav links go 560 → 680. It feels like the word leans toward you.
```css
.nav-link { font-weight: 560; transition: font-weight var(--t-instant) linear; }
.nav-link:hover { font-weight: 680; }
```
(If the browser can't animate weight smoothly, it still snaps cleanly — acceptable.)

## B17. Coral "trace" progress line
A reading-progress or step-progress indicator is drawn as a single coral stroke that **advances along a dashed track**, reusing the diagram's `ptr-run` language. The track is the full journey; the coral is how far you've come.
```css
.trace { stroke: var(--line-strong); stroke-width: 2; stroke-dasharray: 3 5; }
.trace__done { stroke: var(--coral); stroke-width: 2.4;
  stroke-dasharray: var(--len); stroke-dashoffset: calc(var(--len) * (1 - var(--p)));
  transition: stroke-dashoffset .4s var(--ease-out); }
```
Set `--p` (0–1) from scroll or step. Ties the whole site back to the isometric diagram feel.

## B18. Two-speed theme toggle (sun arcs, paper warms)
The light/dark switch is not a hard flip. On toggle: the background colour crossfades over `.3s`, but a tiny sun/moon glyph **arcs** across the toggle track over `.4s` with `--ease-out`. One control, two speeds, so the change feels intentional.
```css
.theme-toggle__orb { transition: transform .4s var(--ease-out), background .3s; }
/* light: translateX(0), warm fill; dark: translateX(18px), cool fill */
```
Reduced motion: no arc, just the colour crossfade (already in the base).

## B19. Reveal-on-approach cards (stagger, never all-at-once)
Lists of cards don't all fade in together. Each enters with the base `fresh-in` keyframe, delayed by its index — but capped so a long list doesn't make the last card wait forever.
```css
.stagger > * { animation: fresh-in .4s var(--ease-out) both;
  animation-delay: calc(min(var(--i), 6) * 45ms); }
```
Set `--i` per child. The `min(..., 6)` cap is the craft detail: after 6 items the delay stops growing.

## B20. "Erased" state instead of delete
When a user removes something, it doesn't pop out of existence. It turns ghost (`--out-*`), loses its outline, and shrinks slightly over `.4s` — like it was erased from the page. An "undo" margin note appears for a few seconds before it's gone for good.
```css
.is-erased { color: var(--out-text); border-color: transparent;
  transform: scale(.98); opacity: .5;
  transition: all .4s var(--ease-out); }
```
> Undo note: keep the row in the DOM during the erase window; only remove after undo expires.

## B21. Keyboard-first, and it shows
Every primary action shows its shortcut as a small `kbd` chip (reusing `--r-chip`, `--paper-sunk` fill, `--code-gutter` text). A `?` key opens a shortcuts sheet in the finder style. This signals "a tool for people who stay on the keyboard", matching the ⌘K search already in the base.
```css
kbd { font: 600 11px/1 var(--font-mono);
  background: var(--paper-sunk); color: var(--ink-3);
  border: 1px solid var(--line); border-bottom-width: 2px;
  border-radius: var(--r-chip); padding: 2px 6px; }
```

## B22. Seasonal / time-of-day warmth (quiet, optional)
The paper's warmth shifts very slightly with the user's local time: a touch warmer in the evening, a touch cooler at midday. One token, driven once on load — never animated, never loud.
```js
const h = new Date().getHours();
const warm = (h < 7 || h > 18) ? 1 : 0;        // evening = warmer
document.documentElement.style.setProperty('--page',
  warm ? '#f8f3ea' : '#f6f4ef');
```
Keep the shift under ~3 points of hex. It should be felt, not seen. Respect a user "fixed theme" preference and skip it then.

---

## 11. Ready-to-paste token file

```css
:root {
  color-scheme: light;
  --page:#f7f4ee; --paper:#f7f4ee; --paper-raised:#f9f7f2; --paper-sunk:#e9e3da; --paper-sunk-strong:#e1dbd2;
  --line-soft:#e7e3db; --line:#dfdbd2; --line-strong:#cfc9bf;
  --ink:#2a2b2f; --ink-2:#434247; --ink-3:#77746f; --ink-4:#a5a19a;
  --coral:#e2705a; --coral-deep:#d6624b; --coral-300:#f3bcae; --coral-200:#f7cec0; --coral-100:#fae0d6; --coral-50:#fcece5; --coral-ink:#7c2717; --on-coral:#fff;
  --sage:#6f9a7e; --sage-100:#e3ece4; --sage-ink:#24432f;
  --code-bg:#2d2e32; --code-fg:#e9e6e0; --code-dim:#a3a7b8; --code-gutter:#7c7e87; --code-kw:#f08a6d; --code-str:#e6c477; --code-type:#93cfc6;
  --hover:#2b2c300d; --veil:#e9e3da9e; --grid-line:#d2cabd;
  --iso-top:#faf8f3; --iso-left:#f2eee7; --iso-blush:#fbe2d8; --iso-blush-soft:#fcebe3; --iso-blush-deep:#f8d2c5; --cast:#4f3d2a; --cast-strength:.24;
  --font-sans:"Inter Variable","Inter",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;
  --font-mono:"JetBrains Mono Variable","JetBrains Mono",ui-monospace,"SF Mono",Menlo,Consolas,monospace;
  --font-note:"Caveat","Patrick Hand",cursive;
  --r-card:14px; --r-ctl:8px; --r-chip:7px;
  --shadow-ctl:0 1px 0 #fffc inset,0 1px 2px #4a3a280d;
  --shadow-card:0 1px 0 #ffffffbf inset,0 1px 2px #4a3a280a,0 6px 14px -8px #4a3a281f;
  --shadow-coral:0 1px 0 #ffffff38 inset,0 1px 2px #a03c2847,0 4px 10px -4px #d45f4873;
  --shadow-pop:0 1px 0 #ffffffbf inset,0 2px 4px #4a3a280f,0 30px 60px -22px #4a3a2873;
  --ease-out:cubic-bezier(.2,.7,.2,1); --ease-out-soft:cubic-bezier(.2,.8,.2,1); --ease-pop:cubic-bezier(.2,.9,.3,1.2); --ease-in-out:cubic-bezier(.3,0,.6,1);
  --t-instant:.15s; --t-quick:.25s; --t-normal:.3s; --t-watch:.4s;
  --grain:.55; --grain-blend:multiply;
}
[data-theme="dark"] {
  color-scheme: dark;
  --page:#0b0c0e; --paper:#141518; --paper-raised:#1a1b1f; --paper-sunk:#24262b; --paper-sunk-strong:#2e3036;
  --line-soft:#1f2125; --line:#26282d; --line-strong:#383b42;
  --ink:#f2f0eb; --ink-2:#c8c5bf; --ink-3:#908d87; --ink-4:#66645f;
  --coral:#e8694e; --coral-deep:#f07a5f; --coral-300:#94402e; --coral-200:#6e2f21; --coral-100:#4c2219; --coral-50:#271612; --coral-ink:#f6ab98;
  --sage:#7fae8f; --sage-100:#1b2a20; --sage-ink:#bfe0c9;
  --code-bg:#101114; --code-dim:#9da1b0; --code-gutter:#6c6e77;
  --hover:#ffffff0f; --veil:#060708a8; --grid-line:#212327;
  --cast:#000; --cast-strength:.45;
  --shadow-ctl:0 1px 0 #ffffff0d inset,0 1px 2px #0006;
  --shadow-card:0 1px 0 #ffffff09 inset,0 10px 24px -14px #000000b3;
  --shadow-coral:0 1px 0 #ffffff2e inset,0 1px 2px #00000080,0 6px 16px -6px #e8694e80;
  --shadow-pop:0 1px 0 #ffffff0d inset,0 0 0 1px #00000080,0 30px 70px -20px #000000d9;
  --grain:.22; --grain-blend:soft-light;
}
[data-theme="blueprint"] {
  color-scheme: dark;
  --page:#101a2e; --paper:#14213a; --paper-raised:#192844; --paper-sunk:#1f3050; --line:#2a3b5e; --line-strong:#3a4f78;
  --ink:#e8eefc; --ink-2:#c3cde6; --ink-3:#8b98b8; --ink-4:#5d6a8a; --grid-line:#2a3b5e;
  --grain:.15; --grain-blend:soft-light;
}
```

---

## 12. Do / Don't

| Do | Don't |
|---|---|
| Warm greys, brown shadows | Cool greys, black shadows |
| One coral thing per view | Coral headings + coral icons + coral borders |
| 650 / 680 / 750 weights | Only 400 and 700 |
| Specific button labels | "Click here", "Next" |
| Ghost removed items | Make them vanish |
| 0.4s on diagram changes | Instant swaps the eye can't follow |
| Reduced-motion twin for every animation | Motion with no off switch |
| Script font **only** in margin notes | Script font in headings |
| 3 radii (14 / 8 / 7) | A new radius per component |

---

## 13. Prompt to give your AI builder

> Build this site using DESIGN-BRAIN.md as the strict design contract. Use only the tokens in section 11. Default to the light warm-paper theme with a dark toggle set before first paint. Add the paper grain overlay (section 2). Use the three radii, warm layered shadows, and the motion curves exactly as given. Coral is the only loud colour; sage is only for "done". Include these signature moves: Margin Notes (B2), Stamp of Done (B3), Chapter Tabs (B7), Desk Light (B5). All animations need a prefers-reduced-motion fallback. Button labels must name where they go.

---

*Source analysed: Algo Lab by @DilumSanjaya — base tokens measured from its public CSS on 2026-11-27. Part B is original. Do not copy their logo, name, OG image or diagrams; use the system, not the brand.*
