# Study Lab — private

An offline, interactive reader for two Claude learning paths, with step-through
visuals built from the lesson text.

> **This repository must stay private.** The lesson files under
> `Claude Architect/` and `Claude Associate/` are third-party course material
> (Anthropic partner academy; 26 lessons carry a CC BY-NC-SA 4.0 notice, the
> rest carry no licence). This is a personal study copy. Do not make the
> repository public, and do not serve it on a public URL — put it behind
> Cloudflare Access or equivalent so only you can open it.

## What's here

| Path | What it is |
|---|---|
| `site/` | the app, reading images from the course folders next to it |
| `deploy/` | self-contained build: images copied in, paths rewritten, runs with no server |
| `build.py` | generates `content.js` from the lesson markdown |
| `Claude Architect/`, `Claude Associate/` | the lesson source (markdown + assets) |
| `DESIGN-BRAIN.md` | the design system (tokens, type, colour, motion) |
| `VISUAL-LEARNING-METHOD.md` | how a concept becomes an interactive visual |
| `PLAN-v2.md` | the redesign plan and what was measured from the references |

## Contents

239 lessons across 21 courses. 120 lessons carry a visual; 61 of those are full
step-throughs (a stage that changes per step, a metaphor, a worked example, a
predict beat, and a live model panel).

## Build

```bash
python build.py            # writes site/content.js   (reads images in place)
python build.py --bundle   # writes deploy/           (self-contained, portable)
```

Open `deploy/index.html` directly — no server needed.

## Hosting it privately (Cloudflare Pages)

Set the gate up **before** the content goes live, or there is a window where it
is public.

1. Pages → create a project from this private repo. Build command: none.
   Output directory: `deploy`.
2. Zero Trust → Access → Applications → add the project's hostname.
3. Policy: Allow, Include → Emails → your address only.
4. Open it in a private window. You must see a login screen. If you see the
   site, stop and fix the policy.
5. Optional: map a subdomain, then add that hostname to the same Access app.

The NeoTech admin console links to it via `VITE_STUDY_LAB_URL`
(`src/components/admin/StudyLabPanel.tsx` in that repo). A React role check
cannot protect static files, so the gate has to be at the edge.
