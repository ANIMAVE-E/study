#!/usr/bin/env python3
"""Emit keys.json (lesson keys + md paths, grouped by path/course) and create
placeholder agent files so index.html has no 404s. Safe to re-run."""
import os, re, json, glob

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
VIS = os.path.join(ROOT, "site", "visuals")
PATHS = [("Claude Architect", "claude-architect"), ("Claude Associate", "claude-associate")]

def slug(stem):
    s = re.sub(r"[^a-z0-9]+", "-", stem.lower()).strip("-")
    return s or "x"

def pretty(name):
    n = re.sub(r"^\d+[_\-\s]*", "", name).replace("_", " ").replace("-", " ").strip()
    return n or name

def order(name):
    m = re.match(r"^(\d+)", name)
    return int(m.group(1)) if m else 999

def first_h1(fp):
    try:
        for line in open(fp, encoding="utf-8", errors="replace"):
            m = re.match(r"^#\s+(.*)", line.strip())
            if m: return m.group(1).strip()
    except Exception:
        pass
    return None

out = {}
for disp, pslug in PATHS:
    base = os.path.join(ROOT, disp, "lessons")
    if not os.path.isdir(base): continue
    out[pslug] = {"title": disp, "courses": []}
    for cdir in sorted(os.listdir(base), key=order):
        cpath = os.path.join(base, cdir)
        if not os.path.isdir(cpath): continue
        cslug = slug(cdir)
        lessons = []
        for lf in sorted([f for f in os.listdir(cpath) if f.endswith(".md")], key=order):
            fp = os.path.join(cpath, lf)
            lslug = slug(lf[:-3])
            lessons.append({
                "key": pslug + "/" + cslug + "/" + lslug,
                "title": first_h1(fp) or pretty(lf[:-3]),
                "md": os.path.relpath(fp, ROOT).replace("\\", "/"),
            })
        out[pslug]["courses"].append({"order": order(cdir), "slug": cslug, "title": pretty(cdir), "folder": cdir, "lessons": lessons})

with open(os.path.join(VIS, "keys.json"), "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)

for name in ["arch-a.js", "arch-b.js", "arch-c.js", "assoc-a.js", "assoc-b.js"]:
    p = os.path.join(VIS, name)
    if not os.path.exists(p):
        open(p, "w", encoding="utf-8").write('/* reserved for agent-built visuals in this slice */\n')

# print course lists so the Lead can assign ranges
for pslug, pv in out.items():
    print(pslug + ":")
    for c in pv["courses"]:
        print("  %02d %-45s %d lessons  (%s)" % (c["order"], c["title"], len(c["lessons"]), c["slug"]))
