#!/usr/bin/env python3
"""
Build an offline study site from the dropped learning paths.

Reads:  <root>/<Path>/lessons/<NN_Course>/<NN_Lesson>.md  (+ assets/)
Writes: <root>/site/content.js  ->  window.CONTENT = {...}

No markdown dependency: a focused renderer covers the constructs that
actually appear in this corpus (headings, lists, tables, code, images,
links, youtube embeds, bold/italic/code spans, hr, blockquotes).

Every value is taken from the files. Nothing is invented (the law, §0.5).
"""
import os, re, json, html, datetime, urllib.parse, sys, shutil

ROOT = os.path.dirname(os.path.abspath(__file__))
PATHS = [("Claude Architect", "claude-architect"),
         ("Claude Associate", "claude-associate")]

# --bundle: build a SELF-CONTAINED copy in deploy/ (images copied in, paths
# rewritten) so the whole thing is portable and runs with no server.
BUNDLE = "--bundle" in sys.argv
OUT_DIR = os.path.join(ROOT, "deploy" if BUNDLE else "site")

# ---------- helpers ----------

def slugify(stem):
    s = stem.lower()
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s or "x"

def pretty(name):
    # "01_AI_Capabilities_and_Limitations" -> "AI Capabilities and Limitations"
    n = re.sub(r"^\d+[_\-\s]*", "", name)
    n = n.replace("_", " ").replace("-", " ").strip()
    return n or name

def order_of(name):
    m = re.match(r"^(\d+)", name)
    return int(m.group(1)) if m else 999

def rel_asset_base(path_dir, course_dir):
    if BUNDLE:
        # self-contained: assets are copied under deploy/assets/<path>/<course>/
        p = "assets/" + slugify(path_dir) + "/" + slugify(course_dir)
    else:
        # path from <root>/site/ back to the lesson's own folder
        p = "../" + "/".join([path_dir, "lessons", course_dir])
    return "/".join(urllib.parse.quote(part) for part in p.split("/"))


def copy_bundle_files():
    """Copy the app and every referenced asset folder into deploy/."""
    site = os.path.join(ROOT, "site")
    copied_app = 0
    for name in os.listdir(site):
        src = os.path.join(site, name)
        if os.path.isfile(src) and os.path.splitext(name)[1] in (".html", ".css", ".js"):
            if name == "content.js":
                continue  # generated straight into OUT_DIR
            shutil.copy2(src, os.path.join(OUT_DIR, name))
            copied_app += 1
    vis_src = os.path.join(site, "visuals")
    vis_dst = os.path.join(OUT_DIR, "visuals")
    if os.path.isdir(vis_src):
        if os.path.isdir(vis_dst):
            shutil.rmtree(vis_dst)
        shutil.copytree(vis_src, vis_dst,
                        ignore=shutil.ignore_patterns("*.py", "*.md", "*.json"))
        copied_app += len([f for f in os.listdir(vis_dst) if f.endswith(".js")])

    n_assets = 0
    for disp, _ in PATHS:
        base = os.path.join(ROOT, disp, "lessons")
        if not os.path.isdir(base):
            continue
        for course_dir in os.listdir(base):
            a_src = os.path.join(base, course_dir, "assets")
            if not os.path.isdir(a_src):
                continue
            # markdown refers to images as "assets/<file>" RELATIVE TO the lesson
            # folder, so the copied tree must keep that inner assets/ level.
            a_dst = os.path.join(OUT_DIR, "assets", slugify(disp),
                                 slugify(course_dir), "assets")
            os.makedirs(a_dst, exist_ok=True)
            for f in os.listdir(a_src):
                fp = os.path.join(a_src, f)
                if os.path.isfile(fp):
                    shutil.copy2(fp, os.path.join(a_dst, f))
                    n_assets += 1

    # keep it out of search engines even if it ever sits behind a gate
    with open(os.path.join(OUT_DIR, "robots.txt"), "w", encoding="utf-8") as f:
        f.write("User-agent: *\nDisallow: /\n")
    return copied_app, n_assets

# ---------- inline rendering ----------

CODE_SPAN = re.compile(r"`([^`]+)`")
IMG = re.compile(r"!\[([^\]]*)\]\(([^)]+)\)")
LINK = re.compile(r"\[([^\]]+)\]\(([^)]+)\)")
BOLD = re.compile(r"\*\*([^*]+)\*\*")
ITAL = re.compile(r"(?<![\*\w])\*([^*\n]+)\*(?!\*)")
ITAL2 = re.compile(r"(?<![_\w])_([^_\n]+)_(?!\w)")
YT = re.compile(r"(?:youtube\.com/embed/|youtu\.be/|youtube\.com/watch\?v=)([A-Za-z0-9_\-]+)")

def render_inline(text, asset_base):
    text = html.escape(text, quote=False)
    # protect code spans
    spans = []
    def stash(m):
        spans.append(m.group(1))
        return f"\x00{len(spans)-1}\x00"
    text = CODE_SPAN.sub(stash, text)

    def img_sub(m):
        alt = m.group(1)
        src = m.group(2).strip()
        if not re.match(r"^https?://", src):
            src = asset_base + "/" + "/".join(urllib.parse.quote(p) for p in src.split("/"))
        return f'<img loading="lazy" src="{src}" alt="{html.escape(alt, quote=True)}">'
    text = IMG.sub(img_sub, text)

    def link_sub(m):
        label = m.group(1)
        href = m.group(2).strip()
        yt = YT.search(href)
        if yt:
            vid = yt.group(1)
            return (f'<span class="embed"><iframe loading="lazy" '
                    f'src="https://www.youtube.com/embed/{vid}" '
                    f'title="{html.escape(label, quote=True)}" frameborder="0" '
                    f'allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" '
                    f'allowfullscreen></iframe></span>')
        ext = ' target="_blank" rel="noopener noreferrer"' if re.match(r"^https?://", href) else ""
        return f'<a href="{html.escape(href, quote=True)}"{ext}>{label}</a>'
    text = LINK.sub(link_sub, text)

    text = BOLD.sub(r"<strong>\1</strong>", text)
    text = ITAL.sub(r"<em>\1</em>", text)
    text = ITAL2.sub(r"<em>\1</em>", text)

    # restore code spans
    def unstash(m):
        return "<code>" + html.escape(spans[int(m.group(1))], quote=False) + "</code>"
    text = re.sub(r"\x00(\d+)\x00", unstash, text)
    return text

# ---------- block rendering ----------

def render_blocks(md, asset_base):
    lines = md.split("\n")
    out = []
    i, n = 0, len(lines)
    fence = "`" * 3

    def is_list(l):
        return re.match(r"^(\s*)([-*]|\d+\.)\s+\S", l)

    while i < n:
        line = lines[i]

        # blank
        if line.strip() == "":
            i += 1
            continue

        # fenced code
        if line.lstrip().startswith(fence):
            lang = line.lstrip()[3:].strip()
            i += 1
            buf = []
            while i < n and not lines[i].lstrip().startswith(fence):
                buf.append(lines[i])
                i += 1
            i += 1  # skip closing fence
            code = html.escape("\n".join(buf), quote=False)
            cls = f' class="lang-{slugify(lang)}"' if lang else ""
            out.append(f"<pre><code{cls}>{code}</code></pre>")
            continue

        # heading
        m = re.match(r"^(#{1,6})\s+(.*)$", line)
        if m:
            lvl = len(m.group(1))
            out.append(f"<h{lvl}>{render_inline(m.group(2).strip(), asset_base)}</h{lvl}>")
            i += 1
            continue

        # hr
        if re.match(r"^(\-{3,}|\*{3,}|_{3,})\s*$", line):
            out.append("<hr>")
            i += 1
            continue

        # table: header row then separator row
        if "|" in line and i + 1 < n and re.match(r"^\s*\|?[\s:\-|]+\|?\s*$", lines[i+1]) and "-" in lines[i+1]:
            def cells(l):
                l = l.strip()
                if l.startswith("|"): l = l[1:]
                if l.endswith("|"): l = l[:-1]
                return [c.strip() for c in l.split("|")]
            header = cells(line)
            aligns = []
            for c in cells(lines[i+1]):
                a = ""
                if c.startswith(":") and c.endswith(":"): a = "center"
                elif c.endswith(":"): a = "right"
                elif c.startswith(":"): a = "left"
                aligns.append(a)
            i += 2
            rows = []
            while i < n and "|" in lines[i] and lines[i].strip() != "":
                rows.append(cells(lines[i]))
                i += 1
            def align_attr(k):
                a = aligns[k] if k < len(aligns) else ""
                return f' style="text-align:{a}"' if a else ""
            thead = "".join(f"<th{align_attr(k)}>{render_inline(h, asset_base)}</th>" for k, h in enumerate(header))
            body = ""
            for r in rows:
                tds = "".join(f"<td{align_attr(k)}>{render_inline(r[k] if k < len(r) else '', asset_base)}</td>" for k in range(len(header)))
                body += f"<tr>{tds}</tr>"
            out.append(f'<div class="table-wrap"><table><thead><tr>{thead}</tr></thead><tbody>{body}</tbody></table></div>')
            continue

        # blockquote
        if re.match(r"^>\s?", line):
            buf = []
            while i < n and re.match(r"^>\s?", lines[i]):
                buf.append(re.sub(r"^>\s?", "", lines[i]))
                i += 1
            out.append(f"<blockquote>{render_blocks(chr(10).join(buf), asset_base)}</blockquote>")
            continue

        # list (supports nesting by indentation)
        if is_list(line):
            stack = []  # list of (indent, tag)
            html_parts = []
            def close_to(indent):
                while stack and stack[-1][0] > indent:
                    html_parts.append(f"</li></{stack.pop()[1]}>")
            while i < n and (is_list(lines[i]) or (lines[i].strip() == "" and i+1 < n and is_list(lines[i+1]))):
                if lines[i].strip() == "":
                    i += 1
                    continue
                mm = re.match(r"^(\s*)([-*]|\d+\.)\s+(.*)$", lines[i])
                indent = len(mm.group(1))
                ordered = bool(re.match(r"\d+\.", mm.group(2)))
                tag = "ol" if ordered else "ul"
                content = render_inline(mm.group(3).strip(), asset_base)
                if not stack or indent > stack[-1][0]:
                    stack.append((indent, tag))
                    html_parts.append(f"<{tag}><li>{content}")
                elif indent == stack[-1][0]:
                    html_parts.append(f"</li><li>{content}")
                else:
                    close_to(indent)
                    html_parts.append(f"</li><li>{content}")
                i += 1
            while stack:
                html_parts.append(f"</li></{stack.pop()[1]}>")
            out.append("".join(html_parts))
            continue

        # paragraph: gather until blank or block starter
        buf = [line]
        i += 1
        while i < n and lines[i].strip() != "" and not re.match(r"^(#{1,6}\s|>\s?|```|\-{3,}\s*$)", lines[i].lstrip()) and not is_list(lines[i]):
            buf.append(lines[i])
            i += 1
        para = " ".join(x.strip() for x in buf)
        out.append(f"<p>{render_inline(para, asset_base)}</p>")

    return "\n".join(out)

# ---------- walk + build ----------

def parse_lesson(fp, asset_base):
    raw = open(fp, encoding="utf-8", errors="replace").read()
    title = None
    source = None
    minutes = None
    m = re.search(r"Estimated time:\s*(\d+)\s*minute", raw)
    if m: minutes = int(m.group(1))
    ms = re.search(r"(?m)^Source:\s*(\S+)", raw)
    if ms: source = ms.group(1).strip()
    # strip the Source: line from body
    raw = re.sub(r"(?m)^Source:\s*\S+\s*$", "", raw, count=1)
    # first H1 is the title; remove it from body
    mt = re.search(r"(?m)^#\s+(.*)$", raw)
    if mt:
        title = mt.group(1).strip()
        raw = raw[:mt.start()] + raw[mt.end():]
    body = render_blocks(raw.strip(), asset_base)
    return title, source, minutes, body

def build():
    paths = []
    for disp, pslug in PATHS:
        base = os.path.join(ROOT, disp, "lessons")
        if not os.path.isdir(base):
            continue
        courses = []
        for course_dir in sorted(os.listdir(base), key=order_of):
            cpath = os.path.join(base, course_dir)
            if not os.path.isdir(cpath):
                continue
            asset_base = rel_asset_base(disp, course_dir)
            lessons = []
            md_files = [f for f in os.listdir(cpath) if f.endswith(".md")]
            for lf in sorted(md_files, key=order_of):
                fp = os.path.join(cpath, lf)
                stem = lf[:-3]
                title, source, minutes, bodyhtml = parse_lesson(fp, asset_base)
                lessons.append({
                    "slug": slugify(stem),
                    "title": title or pretty(stem),
                    "order": order_of(stem),
                    "minutes": minutes,
                    "source": source,
                    "html": bodyhtml,
                })
            if lessons:
                courses.append({
                    "slug": slugify(course_dir),
                    "title": pretty(course_dir),
                    "order": order_of(course_dir),
                    "lessons": lessons,
                })
        paths.append({"slug": pslug, "title": disp, "courses": courses})

    os.makedirs(OUT_DIR, exist_ok=True)
    data = {"generated": datetime.datetime.now().isoformat(timespec="seconds"), "paths": paths}
    js = "window.CONTENT = " + json.dumps(data, ensure_ascii=False) + ";\n"
    with open(os.path.join(OUT_DIR, "content.js"), "w", encoding="utf-8") as f:
        f.write(js)

    nl = sum(len(c["lessons"]) for p in paths for c in p["courses"])
    nc = sum(len(p["courses"]) for p in paths)
    print(f"paths={len(paths)} courses={nc} lessons={nl}")
    print("wrote", os.path.join(OUT_DIR, "content.js"))

    if BUNDLE:
        app, assets = copy_bundle_files()
        print(f"bundled: {app} app files, {assets} assets -> {OUT_DIR}")

if __name__ == "__main__":
    build()
