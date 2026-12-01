/* Course 01 · lesson "What We Mean by AI" — the reference live visual.
   Built on the VZ engine (visuals/_lib.js). A worked example for the agents. */
(function () {
  "use strict";
  VZ.register("claude-architect/01-ai-capabilities-and-limitations/02-what-we-mean-by-ai", function (prose) {
    var viz = VZ.spectrum({
      title: "AI Capabilities & Limitations",
      note: "Four properties. Each is one spectrum: capability on the left, limitation on the right. The further right your task sits, the more you should verify and compensate.",
      left: "Capability", right: "Limitation", rightTag: "verify & compensate",
      hint: "Drag a marker, or focus it and use \u2190 \u2192. Same mechanism, both ends: that is the point.",
      rows: [
        { name: "Next Token Prediction", q: "Where do AI answers come from?",
          leftText: "Well-worn paths: summarize, reformat, explain common concepts",
          rightText: "Novel territory, sparse patterns, \u201ctrue vs. sounds true\u201d", v: 30 },
        { name: "Knowledge", q: "What does AI actually know?",
          leftText: "Frequent, recent-in-training, consistent: mainstream topics, popular languages",
          rightText: "Rare, post-cutoff, niche, local, or contested topics", v: 42 },
        { name: "Working Memory", q: "What is the AI paying attention to right now?",
          leftText: "Material fits comfortably, session is current, you supply relevant context",
          rightText: "Very long docs/conversations, expecting cross-session continuity (the cliff)", v: 52 },
        { name: "Steerability", q: "How much am I in control?",
          leftText: "Short, concrete, verifiable instructions (\u201crespond as a table,\u201d \u201cunder 100 words\u201d)",
          rightText: "Long reasoning chains, abstract asks, native precision", v: 46 }
      ]
    });
    VZ.mountAfter(prose, /building a mental model/i, viz, { hideFlat: true, fallbackTop: true });
  });
})();
