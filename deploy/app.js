/* Study Lab — SPA over window.CONTENT. Offline, no server. */
(function () {
  "use strict";
  var DATA = window.CONTENT || { paths: [] };
  var LS = {
    get: function (k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var done = new Set(LS.get("studylab:done", []));
  var collapsed = new Set(LS.get("studylab:collapsed", []));

  // ---- index for lookup + search ----
  var flat = []; // {pathSlug,courseSlug,lessonSlug,path,course,lesson,key,n}
  DATA.paths.forEach(function (p) {
    p.courses.forEach(function (c) {
      c.lessons.forEach(function (l) {
        flat.push({
          pathSlug: p.slug, courseSlug: c.slug, lessonSlug: l.slug,
          path: p, course: c, lesson: l,
          key: p.slug + "/" + c.slug + "/" + l.slug
        });
      });
    });
  });
  var byKey = {};
  flat.forEach(function (f, i) { f.n = i; byKey[f.key] = f; });

  function doneKey(f) { return f.key; }
  function saveDone() { LS.set("studylab:done", Array.from(done)); }
  function courseProgress(p, c) {
    var t = c.lessons.length, d = 0;
    c.lessons.forEach(function (l) { if (done.has(p.slug + "/" + c.slug + "/" + l.slug)) d++; });
    return { d: d, t: t };
  }
  function pathProgress(p) {
    var t = 0, d = 0;
    p.courses.forEach(function (c) { var pr = courseProgress(p, c); t += pr.t; d += pr.d; });
    return { d: d, t: t };
  }

  // ---- routing ----
  function parseHash() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    var parts = h.split("/").filter(Boolean).map(decodeURIComponent);
    return parts; // [pathSlug, courseSlug, lessonSlug]
  }
  function go(f, replace) {
    var url = "#/" + f.pathSlug + "/" + f.courseSlug + "/" + f.lessonSlug;
    if (replace) history.replaceState(null, "", url); else location.hash = url;
  }
  function current() {
    var parts = parseHash();
    if (parts.length >= 3 && byKey[parts.join("/")]) return byKey[parts.join("/")];
    if (parts.length === 1) {
      var p = DATA.paths.filter(function (x) { return x.slug === parts[0]; })[0];
      if (p) return firstOf(p);
    }
    var last = LS.get("studylab:last", null);
    if (last && byKey[last]) return byKey[last];
    return flat[0];
  }
  function firstOf(p) {
    return byKey[p.slug + "/" + p.courses[0].slug + "/" + p.courses[0].lessons[0].slug];
  }

  // ---- render: paths tabs ----
  var elPaths = document.getElementById("paths");
  function renderPaths(activePathSlug) {
    elPaths.innerHTML = "";
    DATA.paths.forEach(function (p) {
      var b = document.createElement("button");
      b.className = "path-tab";
      b.setAttribute("aria-selected", p.slug === activePathSlug ? "true" : "false");
      b.textContent = p.title;
      b.onclick = function () { go(firstOf(p)); };
      elPaths.appendChild(b);
    });
  }

  // ---- render: rail ----
  var elRail = document.getElementById("rail");
  function renderRail(f) {
    var p = f.path;
    var pr = pathProgress(p);
    elRail.innerHTML = "";
    var head = document.createElement("div");
    head.className = "rail__progress";
    head.innerHTML = "<span>" + esc(p.title) + "</span><span><b>" + pr.d + "</b> / " + pr.t + "</span>";
    elRail.appendChild(head);

    p.courses.forEach(function (c) {
      var cp = courseProgress(p, c);
      var cid = p.slug + "/" + c.slug;
      var isOpen = !collapsed.has(cid) || c.slug === f.courseSlug;
      var wrap = document.createElement("div");
      wrap.className = "course";
      wrap.setAttribute("aria-expanded", isOpen ? "true" : "false");

      var hd = document.createElement("button");
      hd.className = "course__head";
      hd.innerHTML =
        '<span class="course__caret" aria-hidden="true">▾</span>' +
        '<span class="course__num">' + String(c.order).padStart(2, "0") + "</span>" +
        '<span class="course__title">' + esc(c.title) + "</span>" +
        '<span class="course__count">' + cp.d + "/" + cp.t + "</span>";
      hd.onclick = function () {
        if (collapsed.has(cid)) collapsed.delete(cid); else collapsed.add(cid);
        LS.set("studylab:collapsed", Array.from(collapsed));
        renderRail(current());
      };
      wrap.appendChild(hd);

      var ul = document.createElement("ul");
      ul.className = "lessons";
      c.lessons.forEach(function (l) {
        var key = p.slug + "/" + c.slug + "/" + l.slug;
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.className = "lesson-link" + (key === f.key ? " is-current" : "") + (done.has(key) ? " is-done" : "");
        a.href = "#/" + key;
        a.innerHTML = '<span class="dot" aria-hidden="true"></span><span class="t">' + esc(l.title) + "</span>";
        li.appendChild(a);
        ul.appendChild(li);
      });
      wrap.appendChild(ul);
      elRail.appendChild(wrap);
    });
  }

  // ---- render: reader ----
  var elInner = document.getElementById("readerInner");
  var elFoot = document.getElementById("readerFoot");
  var elReader = document.getElementById("reader");
  function renderReader(f) {
    var l = f.lesson;
    var meta = "";
    if (l.minutes) meta += '<span class="chip">⏱ ' + l.minutes + " min</span>";
    meta += '<span class="chip">Lesson ' + String(l.order).padStart(2, "0") + "</span>";
    elInner.innerHTML =
      '<div class="crumbs">' + esc(f.path.title) + ' <span>/</span> ' + esc(f.course.title) + "</div>" +
      '<h1 class="lesson-title">' + esc(l.title) + "</h1>" +
      '<div class="lesson-meta">' + meta + "</div>" +
      '<div class="prose">' + l.html + "</div>";

    mountVisuals(f);

    // footer: done toggle + prev/next + source
    var prev = f.n > 0 ? flat[f.n - 1] : null;
    var next = f.n < flat.length - 1 ? flat[f.n + 1] : null;
    var isDone = done.has(f.key);
    var foot = "";
    foot += '<div class="foot-actions">';
    foot += '<button class="btn btn--done' + (isDone ? " is-on" : "") + '" id="doneBtn">' + (isDone ? "✓ Completed" : "Mark complete") + "</button>";
    foot += "</div>";
    foot += '<div class="nav-pair">';
    if (prev) foot += '<a class="btn btn--prev" href="#/' + prev.key + '"><span><span class="sub">← Back</span><br><span class="label">' + esc(prev.lesson.title) + "</span></span></a>";
    else foot += "<span></span>";
    if (next) foot += '<a class="btn btn--primary btn--next" href="#/' + next.key + '"><span><span class="sub">Next →</span><br><span class="label">' + esc(next.lesson.title) + "</span></span></a>";
    foot += "</div>";
    if (l.source) foot += '<div class="src">Source: <a href="' + esc(l.source) + '" target="_blank" rel="noopener noreferrer">view original</a></div>';
    elFoot.innerHTML = foot;

    var db = document.getElementById("doneBtn");
    db.onclick = function () {
      if (done.has(f.key)) done.delete(f.key); else done.add(f.key);
      saveDone();
      renderReader(f); renderRail(f);
    };
    elReader.scrollTop = 0;
    applyReveal();
  }

  // mount any registered live visual for this lesson (Part 16)
  function mountVisuals(f) {
    var prose = elInner.querySelector(".prose");
    var fn = (window.VISUALS || {})[f.key];
    if (prose && typeof fn === "function") {
      try { fn(prose, f); } catch (e) { console.warn("visual error", e); }
    }
  }

  // reveal diagrams/images as they enter the reader viewport
  var _io = null;
  function applyReveal() {
    if (_io) _io.disconnect();
    var targets = elInner.querySelectorAll(".prose img, .viz");
    if (!targets.length) return;
    targets.forEach(function (el) { el.classList.add("reveal"); });
    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    _io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); _io.unobserve(en.target); }
      });
    }, { root: elReader, threshold: 0.08 });
    targets.forEach(function (el) { _io.observe(el); });
  }

  // ---- finder (search) ----
  var finder = document.getElementById("finder");
  var finderInput = document.getElementById("finderInput");
  var finderResults = document.getElementById("finderResults");
  var fActive = 0, fMatches = [];
  function openFinder() { finder.classList.add("is-open"); finderInput.value = ""; runSearch(""); finderInput.focus(); }
  function closeFinder() { finder.classList.remove("is-open"); }
  function runSearch(q) {
    q = q.trim().toLowerCase();
    fMatches = flat.filter(function (f) {
      return !q || f.lesson.title.toLowerCase().indexOf(q) >= 0 || f.course.title.toLowerCase().indexOf(q) >= 0;
    }).slice(0, 60);
    fActive = 0;
    if (!fMatches.length) { finderResults.innerHTML = '<div class="finder__empty">No lessons match.</div>'; return; }
    finderResults.innerHTML = fMatches.map(function (f, i) {
      return '<div class="finder__item' + (i === 0 ? " is-active" : "") + '" data-i="' + i + '">' +
        '<span class="ft">' + esc(f.lesson.title) + "</span>" +
        '<span class="fc">' + esc(f.path.title) + " · " + esc(f.course.title) + "</span></div>";
    }).join("");
    Array.prototype.forEach.call(finderResults.children, function (el) {
      el.onclick = function () { go(fMatches[+el.dataset.i]); closeFinder(); };
    });
  }
  function moveActive(d) {
    var items = finderResults.querySelectorAll(".finder__item");
    if (!items.length) return;
    items[fActive] && items[fActive].classList.remove("is-active");
    fActive = (fActive + d + items.length) % items.length;
    items[fActive].classList.add("is-active");
    items[fActive].scrollIntoView({ block: "nearest" });
  }

  // ---- events ----
  document.getElementById("themeBtn").onclick = function () {
    var cur = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = cur;
    document.querySelector('meta[name=theme-color]').content = cur === "dark" ? "#211e1a" : "#f4ebe0";
    try { localStorage.setItem("studylab:theme", cur); } catch (e) {} // plain string: matches the pre-paint reader in index.html
  };
  document.getElementById("searchBtn").onclick = openFinder;
  document.getElementById("finderVeil").onclick = closeFinder;
  finderInput.oninput = function () { runSearch(finderInput.value); };
  finderInput.onkeydown = function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); moveActive(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); moveActive(-1); }
    else if (e.key === "Enter") { if (fMatches[fActive]) { go(fMatches[fActive]); closeFinder(); } }
    else if (e.key === "Escape") closeFinder();
  };
  document.getElementById("menuBtn").onclick = function () { document.body.classList.toggle("rail-open"); };
  document.getElementById("railScrim").onclick = function () { document.body.classList.remove("rail-open"); };
  document.getElementById("brandHome").onclick = function (e) { e.preventDefault(); go(flat[0]); };
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openFinder(); }
    else if (e.key === "Escape") closeFinder();
    else if (!finder.classList.contains("is-open") && e.target.tagName !== "INPUT" &&
             !(e.target.closest && e.target.closest(".viz"))) {
      var f = current();
      if (e.key === "ArrowRight" && f.n < flat.length - 1) go(flat[f.n + 1]);
      else if (e.key === "ArrowLeft" && f.n > 0) go(flat[f.n - 1]);
    }
  });
  // close rail drawer on lesson click (mobile)
  elRail.addEventListener("click", function (e) {
    if (e.target.closest(".lesson-link")) document.body.classList.remove("rail-open");
  });

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function route() {
    var f = current();
    LS.set("studylab:last", f.key);
    document.title = f.lesson.title + " · Study Lab";
    renderPaths(f.pathSlug);
    renderRail(f);
    renderReader(f);
  }
  window.addEventListener("hashchange", route);

  if (!flat.length) {
    elInner.innerHTML = '<div class="finder__empty">No content found. Run build.py to generate content.js.</div>';
  } else {
    // normalise bare / single-segment hashes to a full lesson URL
    var start = current();
    if (parseHash().length < 3) go(start, true);
    route();
  }
})();
