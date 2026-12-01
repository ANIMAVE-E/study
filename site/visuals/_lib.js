/* Study Lab — shared visual engine (VZ). Agents build on these primitives so
   every live visual looks and behaves the same. Owned by the Creative Lead.
   The law (§0.5): every label/number a visual shows must come from the lesson. */
(function () {
  "use strict";
  window.VISUALS = window.VISUALS || {};
  var VZ = (window.VZ = {});

  VZ.el = function (tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  VZ.register = function (key, fn) { window.VISUALS[key] = fn; };
  VZ.reduced = function () { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); };
  VZ.onReveal = function (node, fn) {
    if (!("IntersectionObserver" in window) || VZ.reduced()) { fn(); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { fn(); io.disconnect(); } });
    }, { threshold: 0.2 });
    io.observe(node);
  };

  VZ.card = function (title, note) {
    var v = VZ.el("div", "viz");
    var c = VZ.el("div", "viz-card");
    if (title) c.appendChild(VZ.el("div", "viz__title", title));
    if (note) c.appendChild(VZ.el("p", "viz__note", note));
    v._card = c;
    v.appendChild(c);
    return v;
  };

  /* insert a viz into the prose after a heading, optionally hiding the flat
     block (icons + run-on label text) that follows that heading. */
  VZ.mountAfter = function (prose, headingRe, viz, opts) {
    opts = opts || {};
    if (!prose || prose.querySelector(".viz")) { /* allow multiple: continue */ }
    var heads = prose.querySelectorAll("h1,h2,h3,h4,h5,h6"), anchor = null;
    heads.forEach(function (h) { if (headingRe.test(h.textContent || "")) anchor = h; });
    if (!anchor && opts.fallbackTop) anchor = heads[0] || prose.firstElementChild;
    if (!anchor) { prose.insertBefore(viz, prose.firstChild); return; }
    if (opts.hideFlat) {
      var n = anchor.nextElementSibling;
      while (n && !/^H[1-6]$/.test(n.tagName)) { var nx = n.nextElementSibling; n.classList.add("viz-hidden"); n = nx; }
    }
    anchor.insertAdjacentElement("afterend", viz);
  };
  VZ.prepend = function (prose, viz) { if (prose) prose.insertBefore(viz, prose.firstChild); };

  /* SPECTRUM — rows each with a draggable marker from left(0) to right(100).
     opts: {title,note,left,right,rightTag,hint,rows:[{name,q,leftText,rightText,v}]} */
  VZ.spectrum = function (o) {
    var v = VZ.card(o.title, o.note);
    v._card.appendChild(VZ.el("div", "viz__legend",
      "<span>\u2190 " + (o.left || "Capability") + "</span><span>" + (o.right || "Limitation") + " \u2192</span>"));
    var rows = [];
    (o.rows || []).forEach(function (r) {
      var row = VZ.el("div", "spec-row");
      row.appendChild(VZ.el("div", "spec-head",
        '<span class="spec-name">' + r.name + "</span>" + (r.q ? '<span class="spec-q">' + r.q + "</span>" : "")));
      var track = VZ.el("div", "spec-track");
      track.setAttribute("role", "slider"); track.setAttribute("tabindex", "0");
      track.setAttribute("aria-label", r.name); track.setAttribute("aria-valuemin", "0"); track.setAttribute("aria-valuemax", "100");
      var fill = VZ.el("div", "spec-fill"), knob = VZ.el("div", "spec-knob"), tag = VZ.el("span", "spec-verify", o.rightTag || "");
      track.appendChild(fill); track.appendChild(knob); if (o.rightTag) track.appendChild(tag);
      row.appendChild(track);
      row.appendChild(VZ.el("div", "spec-ends",
        '<p class="spec-cap"><b>' + (o.left || "Capability") + "</b>" + (r.leftText || r.cap || "") + "</p>" +
        '<p class="spec-lim"><b>' + (o.right || "Limitation") + "</b>" + (r.rightText || r.lim || "") + "</p>"));
      var obj = { value: 0, target: r.v != null ? r.v : 40 };
      function set(val) {
        val = Math.max(0, Math.min(100, val));
        obj.value = val; fill.style.width = val + "%"; knob.style.left = val + "%";
        if (o.rightTag) tag.style.opacity = (0.12 + 0.88 * val / 100).toFixed(2);
        row.classList.toggle("lean-lim", val >= 50);
        track.setAttribute("aria-valuenow", Math.round(val));
        track.setAttribute("aria-valuetext", Math.round(val) + "% toward " + (o.right || "limitation"));
      }
      obj.set = set;
      function moveTo(x) { var rc = track.getBoundingClientRect(); set((x - rc.left) / rc.width * 100); }
      track.addEventListener("pointerdown", function (e) { track.setPointerCapture(e.pointerId); moveTo(e.clientX); e.preventDefault(); });
      track.addEventListener("pointermove", function (e) { if (e.buttons) moveTo(e.clientX); });
      track.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowUp") { set(obj.value + 5); e.preventDefault(); }
        else if (e.key === "ArrowLeft" || e.key === "ArrowDown") { set(obj.value - 5); e.preventDefault(); }
        else if (e.key === "Home") { set(0); e.preventDefault(); }
        else if (e.key === "End") { set(100); e.preventDefault(); }
      });
      set(0); rows.push(obj); v._card.appendChild(row);
    });
    if (o.hint) v._card.appendChild(VZ.el("div", "viz__hint", o.hint));
    VZ.onReveal(v, function () { rows.forEach(function (o2, i) { setTimeout(function () { o2.set(o2.target); }, 140 + i * 120); }); });
    return v;
  };

  /* STEPS — a process/sequence/phases walkthrough with a node track + Back/Next.
     opts: {title,note,steps:[{label,body}]} */
  VZ.steps = function (o) {
    var v = VZ.card(o.title, o.note);
    var steps = o.steps || [], idx = 0;
    var track = VZ.el("div", "vz-track");
    var nodes = steps.map(function (s, i) {
      var n = VZ.el("button", "vz-node" + (i === 0 ? " is-on" : ""),
        '<span class="vz-dot">' + (i + 1) + '</span><span class="vz-nlabel">' + (s.label || ("Step " + (i + 1))) + "</span>");
      n.onclick = function () { idx = i; render(); };
      track.appendChild(n);
      if (i < steps.length - 1) track.appendChild(VZ.el("span", "vz-conn"));
      return n;
    });
    v._card.appendChild(track);
    var body = VZ.el("div", "vz-body"); v._card.appendChild(body);
    var ctr = VZ.el("div", "vz-ctr");
    var back = VZ.el("button", "btn", "\u2190 Back"), next = VZ.el("button", "btn btn--primary", "Next \u2192");
    back.onclick = function () { if (idx > 0) { idx--; render(); } };
    next.onclick = function () { if (idx < steps.length - 1) { idx++; render(); } };
    ctr.appendChild(back); ctr.appendChild(next); v._card.appendChild(ctr);
    function render() {
      nodes.forEach(function (n, i) { n.classList.toggle("is-on", i === idx); n.classList.toggle("is-done", i < idx); });
      var s = steps[idx] || {};
      body.innerHTML = '<div class="vz-step-title">' + (s.label || "") + "</div>" + (s.body ? '<div class="vz-step-body">' + s.body + "</div>" : "");
      if (!VZ.reduced()) { body.classList.remove("vz-flash"); void body.offsetWidth; body.classList.add("vz-flash"); }
      back.disabled = idx === 0; next.disabled = idx === steps.length - 1;
    }
    render();
    return v;
  };

  /* NODES — a framework of labeled pills with optional expandable detail,
     revealed with a stagger. opts: {title,note,items:[{name,sub,body}]} */
  VZ.nodes = function (o) {
    var v = VZ.card(o.title, o.note);
    var wrap = VZ.el("div", "vz-nodes"); v._card.appendChild(wrap);
    var cards = (o.items || []).map(function (it) {
      var c = VZ.el("button", "vz-pill reveal",
        '<span class="vz-pill-name">' + it.name + "</span>" + (it.sub ? '<span class="vz-pill-sub">' + it.sub + "</span>" : ""));
      if (it.body) { c.appendChild(VZ.el("div", "vz-pill-body", it.body)); c.onclick = function () { c.classList.toggle("is-open"); }; }
      else { c.style.cursor = "default"; }
      wrap.appendChild(c); return c;
    });
    VZ.onReveal(v, function () { cards.forEach(function (c, i) { setTimeout(function () { c.classList.add("is-in"); }, 80 + i * 90); }); });
    return v;
  };
})();

/* ===================================================================
   VZ.lesson — the step-through teaching visual.
   One declarative call: a stage that MUTATES, a step list, a step card
   (claim title + body + metaphor callout + worked example + predict beat)
   and an optional persistent model with its active part lit.

   A single render(i) drives every part from one state, so the words and
   the picture can never disagree. CSS transitions animate the change.

   VZ.lesson({
     title, eyebrow, layout: 'chain'|'stack'|'grid',
     model: { head, kind:'code'|'table'|'stats', lines:[], headers:[], rows:[[]] },
     steps: [{
       kind:'CONCEPT', title:'A claim, not a label', body:'...'|['p','p'],
       callout:{ label:'PICTURE IT', text:'...', tone:'picture'|'rule'|'notice' },
       example:'concrete worked case with real values',
       predict:{ q:'guess first...', a:'...the answer' },
       stage:{ boxes:[{id,label,sub,tone,badge}], arrows:'auto'|'none',
               activeArrows:[[fromId,toId]], tags:[{on,text,hot}],
               active:[ids], ghost:[ids], note:'one line under the picture' },
       model:{ highlight:[1,2], row:2, stats:[{k,v}] }
     }]
   })
   =================================================================== */
(function () {
  "use strict";
  var CHEV = '<svg width="17" height="11" viewBox="0 0 17 11" fill="none" aria-hidden="true">' +
    '<path d="M1 5.5h12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>' +
    '<path d="M10.5 1.6 14.8 5.5l-4.3 3.9" stroke="currentColor" stroke-width="1.6" ' +
    'stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function arr(x) { return Array.isArray(x) ? x : (x == null ? [] : [x]); }

  VZ.lesson = function (o) {
    var steps = (o.steps || []).filter(Boolean);
    if (!steps.length) return VZ.el("div", "viz");

    var root = VZ.el("div", "viz vz-lesson");
    var lsn = VZ.el("div", "lsn");
    root.appendChild(lsn);

    /* ---- head ---- */
    var head = VZ.el("div", "lsn__head");
    head.appendChild(VZ.el("div", "lsn__title", esc(o.title || "")));
    head.appendChild(VZ.el("div", "lsn__count", steps.length + " steps"));
    lsn.appendChild(head);

    /* ---- top: stage + step list ---- */
    var top = VZ.el("div", "lsn__top");
    var stageWrap = VZ.el("div", "lsn__stagewrap");
    if (o.eyebrow) stageWrap.appendChild(VZ.el("div", "lsn__eyebrow", esc(o.eyebrow)));
    var stage = VZ.el("div", "lsn__stage");
    var layout = o.layout === "stack" ? "stack" : o.layout === "grid" ? "grid" : "chain";
    var row = VZ.el("div", "lsn-row" + (layout === "stack" ? " lsn-row--stack" : layout === "grid" ? " lsn-row--grid" : ""));
    stage.appendChild(row);
    stageWrap.appendChild(stage);
    var noteEl = VZ.el("div", "lsn-note");
    stage.appendChild(noteEl);
    top.appendChild(stageWrap);

    /* ---- build the union of boxes once, so transitions can animate ---- */
    var order = [], meta = {};
    steps.forEach(function (s) {
      ((s.stage || {}).boxes || []).forEach(function (b) {
        if (!b || !b.id) return;
        if (!meta[b.id]) { meta[b.id] = b; order.push(b.id); }
      });
    });
    /* every tag text that ever lands on a given box */
    var tagsFor = {};
    steps.forEach(function (s) {
      ((s.stage || {}).tags || []).forEach(function (t) {
        if (!t || !t.on || !t.text) return;
        (tagsFor[t.on] = tagsFor[t.on] || {})[t.text] = true;
      });
    });

    var slots = {}, boxes = {}, tagEls = {}, arrowEls = [];
    order.forEach(function (id, i) {
      if (i && layout !== "grid") {
        var a = VZ.el("div", "lsn-arrow", CHEV);
        a._from = order[i - 1]; a._to = id;
        row.appendChild(a); arrowEls.push(a);
      }
      var slot = VZ.el("div", "lsn-slot");
      var tagrow = VZ.el("div", "lsn-tagrow");
      Object.keys(tagsFor[id] || {}).forEach(function (txt) {
        var t = VZ.el("span", "lsn-tag", esc(txt));
        tagrow.appendChild(t);
        (tagEls[id] = tagEls[id] || {})[txt] = t;
      });
      slot.appendChild(tagrow);
      var b = meta[id];
      var box = VZ.el("div", "lsn-box" + (b.tone ? " lsn-box--" + b.tone : ""));
      /* always build the sub slot: a box may gain a sub on a LATER step */
      box.innerHTML = '<span class="lsn-box__label"></span><span class="lsn-box__sub"></span>';
      slot.appendChild(box);
      row.appendChild(slot);
      slots[id] = slot; boxes[id] = box;
      if (!VZ.reduced()) { box.style.opacity = "0"; box.style.transform = "translateY(8px)"; }
    });

    /* ---- step list ---- */
    var list = VZ.el("div", "lsn__list");
    list.appendChild(VZ.el("div", "lsn__listhead", "In this lesson"));
    var stepBtns = steps.map(function (s, i) {
      var b = VZ.el("button", "lsn__step",
        '<span class="n">' + (i + 1) + "</span><span>" + esc(s.title || "") + "</span>");
      b.type = "button";
      b.onclick = function () { goTo(i); };
      list.appendChild(b);
      return b;
    });
    top.appendChild(list);
    lsn.appendChild(top);

    /* ---- step card ---- */
    var card = VZ.el("div", "lsn__card");
    var kicker = VZ.el("div", "lsn__kicker");
    var numEl = VZ.el("span", "lsn__num"), kindEl = VZ.el("span", "lsn__kind");
    kicker.appendChild(numEl); kicker.appendChild(kindEl);
    var hEl = VZ.el("h4", "lsn__h"), bodyEl = VZ.el("div", "lsn__body"), extraEl = VZ.el("div", "lsn__extra");
    card.appendChild(kicker); card.appendChild(hEl); card.appendChild(bodyEl); card.appendChild(extraEl);

    var ctr = VZ.el("div", "lsn__ctr");
    var back = VZ.el("button", "lsn-btn lsn-btn--back",
      '<span class="lsn-btn__d">Back</span><span class="lsn-btn__l"></span>');
    var next = VZ.el("button", "lsn-btn lsn-btn--next",
      '<span class="lsn-btn__d">Next</span><span class="lsn-btn__l"></span>');
    back.type = next.type = "button";
    back.onclick = function () { goTo(idx - 1); };
    next.onclick = function () { goTo(idx + 1); };
    ctr.appendChild(back); ctr.appendChild(next);
    card.appendChild(ctr);
    lsn.appendChild(card);

    /* ---- persistent model ---- */
    var codeLines = [], tableRows = [], statEls = {}, statWrap = null;
    var m = o.model;
    if (m && (m.kind === "code" || m.lines)) {
      var mw = VZ.el("div", "lsn__model");
      mw.appendChild(VZ.el("div", "lsn__modelhead", esc(m.head || "Pseudocode")));
      var codeBox = VZ.el("div", "lsn-code");
      (m.lines || []).forEach(function (ln, i) {
        var l = VZ.el("div", "lsn-code__l",
          '<span class="g">' + (i + 1) + '</span><span class="c">' + esc(ln) + "</span>");
        codeBox.appendChild(l); codeLines.push(l);
      });
      mw.appendChild(codeBox); lsn.appendChild(mw);
    } else if (m && m.kind === "table") {
      var mw2 = VZ.el("div", "lsn__model");
      mw2.appendChild(VZ.el("div", "lsn__modelhead", esc(m.head || "In memory")));
      var tw = VZ.el("div", "lsn-tablewrap");
      var t = VZ.el("table", "lsn-table");
      t.innerHTML = "<thead><tr>" + (m.headers || []).map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead>";
      var tb = document.createElement("tbody");
      (m.rows || []).forEach(function (r) {
        var tr = document.createElement("tr");
        tr.innerHTML = arr(r).map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("");
        tb.appendChild(tr); tableRows.push(tr);
      });
      t.appendChild(tb); tw.appendChild(t); mw2.appendChild(tw); lsn.appendChild(mw2);
    } else if (m && m.kind === "stats") {
      var mw3 = VZ.el("div", "lsn__model");
      mw3.appendChild(VZ.el("div", "lsn__modelhead", esc(m.head || "Readout")));
      statWrap = VZ.el("div", "lsn-stats");
      var keys = [];
      steps.forEach(function (s) {
        (((s.model || {}).stats) || []).forEach(function (st) { if (keys.indexOf(st.k) < 0) keys.push(st.k); });
      });
      keys.forEach(function (k) {
        var c = VZ.el("div", "lsn-stat",
          '<span class="lsn-stat__k">' + esc(k) + '</span><span class="lsn-stat__v"></span>');
        statWrap.appendChild(c); statEls[k] = c;
      });
      mw3.appendChild(statWrap); lsn.appendChild(mw3);
    }

    /* ---- one render for everything ---- */
    var idx = 0, lastStats = {};
    function goTo(i) {
      if (i < 0 || i >= steps.length || i === idx) return;
      idx = i; render();
    }
    function render() {
      var s = steps[idx], st = s.stage || {}, sm = s.model || {};
      var shown = {}, activeIds = {}, ghostIds = {};
      (st.boxes || []).forEach(function (b) { if (b && b.id) shown[b.id] = b; });
      arr(st.active).forEach(function (id) { activeIds[id] = 1; });
      arr(st.ghost).forEach(function (id) { ghostIds[id] = 1; });

      order.forEach(function (id) {
        var slot = slots[id], box = boxes[id], b = shown[id];
        slot.hidden = !b;
        if (!b) return;
        var lab = box.querySelector(".lsn-box__label"), sub = box.querySelector(".lsn-box__sub");
        if (lab) lab.textContent = b.label == null ? "" : b.label;
        if (sub) {
          sub.textContent = b.sub == null ? "" : b.sub;
          sub.hidden = (b.sub == null || b.sub === "");
        }
        /* tone may CHANGE between steps, so re-apply it rather than trusting
           the class baked on from the box's first appearance */
        var keep = box.className.split(/\s+/).filter(function (c) {
          return c && c.indexOf("lsn-box--") !== 0;
        });
        if (b.tone) keep.push("lsn-box--" + b.tone);
        box.className = keep.join(" ");
        box.classList.toggle("is-active", !!activeIds[id]);
        box.classList.toggle("is-ghost", !!ghostIds[id]);
        var old = box.querySelector(".lsn-box__badge");
        if (old) old.remove();
        if (b.badge != null && b.badge !== "") {
          box.appendChild(VZ.el("span", "lsn-box__badge", esc(b.badge)));
        }
        Object.keys(tagEls[id] || {}).forEach(function (txt) {
          tagEls[id][txt].classList.remove("is-on", "is-hot");
        });
      });
      (st.tags || []).forEach(function (t) {
        var e = (tagEls[t.on] || {})[t.text];
        if (!e) return;
        e.classList.add("is-on");
        if (t.hot) e.classList.add("is-hot");
      });

      var noArrows = st.arrows === "none";
      var act = {};
      arr(st.activeArrows).forEach(function (p) { if (p && p.length === 2) act[p[0] + ">" + p[1]] = 1; });
      arrowEls.forEach(function (a) {
        a.hidden = noArrows || !shown[a._from] || !shown[a._to];
        a.classList.toggle("is-active", !!act[a._from + ">" + a._to]);
      });
      noteEl.textContent = st.note || "";
      noteEl.hidden = !st.note;

      /* a chain can be wider than the column: keep the active box in view */
      var firstActive = arr(st.active)[0];
      if (firstActive && boxes[firstActive] && stage.scrollWidth > stage.clientWidth + 2) {
        var bx = boxes[firstActive];
        var br = bx.getBoundingClientRect(), sr = stage.getBoundingClientRect();
        var to = stage.scrollLeft + (br.left - sr.left) - (sr.width - br.width) / 2;
        if (stage.scrollTo) stage.scrollTo({ left: to, behavior: VZ.reduced() ? "auto" : "smooth" });
        else stage.scrollLeft = to;
      }

      numEl.textContent = "Step " + (idx + 1) + " / " + steps.length;
      kindEl.textContent = s.kind || "Concept";
      kindEl.hidden = !s.kind;
      hEl.textContent = s.title || "";
      bodyEl.innerHTML = arr(s.body).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");

      extraEl.innerHTML = "";
      if (s.callout && s.callout.text) {
        var tone = s.callout.tone === "rule" ? " lsn-callout--rule"
          : s.callout.tone === "notice" ? " lsn-callout--notice" : "";
        extraEl.appendChild(VZ.el("div", "lsn-callout" + tone,
          '<span class="lsn-callout__l">' + esc(s.callout.label || "Picture it") + "</span>" +
          '<span class="lsn-callout__t">' + esc(s.callout.text) + "</span>"));
      }
      if (s.example) {
        extraEl.appendChild(VZ.el("div", "lsn-example",
          '<span class="lsn-example__l">Example</span>' +
          '<span class="lsn-example__t">' + esc(s.example) + "</span>"));
      }
      if (s.predict && s.predict.q) {
        var p = VZ.el("div", "lsn-predict",
          '<div class="lsn-predict__q">' + esc(s.predict.q) + "</div>" +
          '<div class="lsn-predict__a">' + esc(s.predict.a || "") + "</div>");
        var pb = VZ.el("button", "lsn-predict__b", "Show me");
        pb.type = "button";
        pb.onclick = function () { p.classList.add("is-open"); };
        p.appendChild(pb);
        extraEl.appendChild(p);
      }

      stepBtns.forEach(function (b, i) {
        b.classList.toggle("is-on", i === idx);
        b.classList.toggle("is-done", i < idx);
      });
      back.disabled = idx === 0;
      next.disabled = idx === steps.length - 1;
      back.querySelector(".lsn-btn__l").textContent = idx > 0 ? (steps[idx - 1].title || "") : "\u2014";
      next.querySelector(".lsn-btn__l").textContent = idx < steps.length - 1 ? (steps[idx + 1].title || "") : "Done";

      var hi = {};
      arr(sm.highlight).forEach(function (n) { hi[n] = 1; });
      codeLines.forEach(function (l, i) { l.classList.toggle("is-on", !!hi[i + 1]); });
      tableRows.forEach(function (r, i) { r.classList.toggle("is-on", sm.row === i + 1); });
      if (statWrap) {
        var vals = {};
        arr(sm.stats).forEach(function (x) { vals[x.k] = x.v; });
        Object.keys(statEls).forEach(function (k) {
          var c = statEls[k], v = c.querySelector(".lsn-stat__v");
          var nv = vals[k] == null ? "\u2014" : String(vals[k]);
          c.hidden = vals[k] == null && lastStats[k] == null;
          if (v.textContent !== nv) {
            v.textContent = nv;
            if (!VZ.reduced()) {
              c.classList.remove("is-changed"); void c.offsetWidth; c.classList.add("is-changed");
            }
          }
        });
        lastStats = vals;
      }
    }

    /* arrows inside the viz, without stealing the page's lesson nav */
    lsn.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { goTo(idx + 1); e.stopPropagation(); e.preventDefault(); }
      else if (e.key === "ArrowLeft") { goTo(idx - 1); e.stopPropagation(); e.preventDefault(); }
    });

    render();
    VZ.onReveal(root, function () {
      order.forEach(function (id, i) {
        setTimeout(function () {
          boxes[id].style.opacity = ""; boxes[id].style.transform = "";
        }, 60 + i * 70);
      });
    });
    return root;
  };
})();
