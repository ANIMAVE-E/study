/* VZ.lesson upgrades: Claude Architect, courses 01-04.
   Every box label, tag, number, body sentence, example and predict answer
   below is taken (verbatim or lightly trimmed) from that lesson's .md.
   The only added wording is each PICTURE IT metaphor, labelled as one.

   These keys override the old visuals in arch-a.js. Those old visuals hid the
   flattened widget text (run-on tab labels and card text) that the new lesson
   visual rebuilds, so the mount helpers below keep hiding exactly that text.
   They never hide lesson prose. */
(function () {
  "use strict";

  function txt(e) { return (e.textContent || "").replace(/\s+/g, " ").trim(); }
  function isHead(e) { return /^H[1-6]$/.test(e.tagName); }

  /* Mount viz where a flattened widget begins and hide the widget's blocks:
     from the first top-level block matching o.start up to (not including) the
     next heading, or the first block matching o.stop, or o.max blocks.
     If o.start is missing, fall back to VZ.mountAfter(o.after). */
  function swapFlat(prose, viz, o) {
    var list = Array.prototype.slice.call(prose.children), si = -1, i, n = 0;
    for (i = 0; i < list.length; i++) { if (o.start.test(txt(list[i]))) { si = i; break; } }
    if (si < 0) { VZ.mountAfter(prose, o.after, viz, { fallbackTop: true }); return; }
    list[si].parentNode.insertBefore(viz, list[si]);
    for (i = si; i < list.length; i++) {
      var e = list[i];
      if (i > si && (o.stop ? o.stop.test(txt(e)) : isHead(e))) break;
      if (o.max && n >= o.max) break;
      e.classList.add("viz-hidden"); n++;
    }
  }

  /* Insert viz just before a heading (hides nothing). */
  function mountBefore(prose, re, viz, fallbackRe) {
    var heads = prose.querySelectorAll("h1,h2,h3,h4,h5,h6");
    for (var i = 0; i < heads.length; i++) {
      if (re.test(txt(heads[i]))) { heads[i].parentNode.insertBefore(viz, heads[i]); return; }
    }
    VZ.mountAfter(prose, fallbackRe, viz, { fallbackTop: true });
  }

  /* ================= Course 01: AI Capabilities and Limitations ================= */

  /* 02 What We Mean by AI: the four properties, one at a time */
  VZ.register("claude-architect/01-ai-capabilities-and-limitations/02-what-we-mean-by-ai", function (prose) {
    function props() {
      return [
        { id: "ntp", label: "Next Token Prediction", sub: "Where do AI answers come from?", tone: "violet" },
        { id: "know", label: "Knowledge", sub: "What does AI actually know?", tone: "green" },
        { id: "wm", label: "Working Memory", sub: "What is the AI paying attention to right now?", tone: "mint" },
        { id: "steer", label: "Steerability", sub: "How much am I in control?", tone: "orange" }
      ];
    }
    var EDGE = { ntp: "novel territory", know: "post-cutoff", wm: "the cliff", steer: "native precision" };
    function edges(ids, hot) {
      return ids.map(function (id) { return { on: id, text: EDGE[id], hot: id === hot }; });
    }
    var viz = VZ.lesson({
      title: "AI Capabilities & Limitations Framework",
      eyebrow: "Building a mental model of the machine",
      layout: "stack",
      model: {
        kind: "table",
        head: "Each property sits on a spectrum",
        headers: ["Property", "Capability", "Limitation"],
        rows: [
          ["Next Token Prediction", "Well-worn paths: summarize, reformat, explain common concepts", "Novel territory, sparse patterns, \u201ctrue vs. sounds true\u201d"],
          ["Knowledge", "Frequent, recent-in-training, consistent: mainstream topics, popular languages", "Rare, post-cutoff, niche, local, or contested topics"],
          ["Working Memory", "Material fits comfortably, session is current, you supply relevant context", "Very long docs/conversations, expecting cross-session continuity (the cliff)"],
          ["Steerability", "Short, concrete, verifiable instructions (\u201crespond as a table,\u201d \u201cunder 100 words\u201d)", "Long reasoning chains, abstract asks, native precision"]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Four properties, each a spectrum",
          body: [
            "This course is about generative AI: transformer-based text models that produce new content one token at a time.",
            "Four properties shape what AI can and can't do for you. Each sits on a spectrum \u2014 the further right, the more you should verify and compensate."
          ],
          callout: {
            label: "Picture it",
            text: "Four gauges on one dashboard. Each needle runs from a safe side to a red side, and the nearer the red, the more you check."
          },
          predict: {
            q: "Spam filters, recommendations, fraud detection. Are those generative AI?",
            a: "No. Most AI in the world (spam filters, recommendations, fraud detection) isn't generative. Generative AI produces new content rather than classifying existing content."
          },
          stage: {
            boxes: props(),
            arrows: "none",
            note: "Each property is a continuum, from capability to limitation."
          }
        },
        {
          kind: "Property 1",
          title: "Next Token Prediction: strong on well-worn paths",
          body: [
            "Capability end: well-worn paths, like summarize, reformat, explain common concepts.",
            "Limitation end: novel territory, sparse patterns, \u201ctrue vs. sounds true.\u201d"
          ],
          stage: {
            boxes: props(),
            arrows: "none",
            active: ["ntp"],
            tags: edges(["ntp"], "ntp"),
            note: "Where do AI answers come from?"
          },
          model: { row: 1 }
        },
        {
          kind: "Property 2",
          title: "Knowledge: mainstream is strong, post-cutoff is weak",
          body: [
            "Capability end: frequent, recent-in-training, consistent topics, like mainstream topics and popular languages.",
            "Limitation end: rare, post-cutoff, niche, local, or contested topics."
          ],
          stage: {
            boxes: props(),
            arrows: "none",
            active: ["know"],
            tags: edges(["ntp", "know"], "know"),
            note: "What does AI actually know?"
          },
          model: { row: 2 }
        },
        {
          kind: "Property 3",
          title: "Working Memory: fine until the cliff",
          body: [
            "Capability end: the material fits comfortably, the session is current, and you supply relevant context.",
            "Limitation end: very long docs or conversations, and expecting cross-session continuity. That edge is the cliff."
          ],
          stage: {
            boxes: props(),
            arrows: "none",
            active: ["wm"],
            tags: edges(["ntp", "know", "wm"], "wm"),
            note: "What is the AI paying attention to right now?"
          },
          model: { row: 3 }
        },
        {
          kind: "Property 4",
          title: "Steerability: tight on short, concrete instructions",
          body: [
            "Capability end: short, concrete, verifiable instructions, like \u201crespond as a table\u201d or \u201cunder 100 words.\u201d",
            "Limitation end: long reasoning chains, abstract asks, native precision."
          ],
          stage: {
            boxes: props(),
            arrows: "none",
            active: ["steer"],
            tags: edges(["ntp", "know", "wm", "steer"], "steer"),
            note: "How much am I in control?"
          },
          model: { row: 4 }
        },
        {
          kind: "Apply",
          title: "Calibrated trust: locate the task first",
          body: [
            "AI isn't uniformly capable or uniformly unreliable. It's strong and weak along four predictable axes.",
            "Each property is a continuum. The same mechanism gives you both the capability and the limitation."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "Calibrated trust means locating your task on the continuum, not granting or withholding trust wholesale."
          },
          example: "Tag each task on your list with the property question that feels most relevant:\n\u2022 Where do the answers come from? (Next Token Prediction)\n\u2022 What does it know? (Knowledge)\n\u2022 What's it paying attention to? (Working Memory)\n\u2022 How much am I in control? (Steerability)",
          stage: {
            boxes: props(),
            arrows: "none",
            tags: edges(["ntp", "know", "wm", "steer"], null),
            note: "You're creating predictions you'll test over the next four lessons."
          }
        }
      ]
    });
    VZ.mountAfter(prose, /building a mental model of the machine/i, viz, { hideFlat: true, fallbackTop: true });
  });

  /* 03 How AI Gets Its Character: two training stages, then the fingerprints */
  VZ.register("claude-architect/01-ai-capabilities-and-limitations/03-how-ai-gets-its-character", function (prose) {
    function chain(compSub, asstSub) {
      return [
        { id: "pre", label: "Pretraining", sub: "Stage 1", tone: "green" },
        { id: "comp", label: "Document completer", sub: compSub || "" },
        { id: "fine", label: "Fine-tuning", sub: "Stage 2", tone: "violet" },
        { id: "asst", label: "Assistant", sub: asstSub || "", tone: "orange" }
      ];
    }
    var viz = VZ.lesson({
      title: "How AI Gets Its Character",
      eyebrow: "Pretraining, fine-tuning, and the fingerprints they leave",
      layout: "stack",
      model: {
        kind: "table",
        head: "Trained in, layer by layer",
        headers: ["Trained in", "What you see"],
        rows: [
          ["Pretraining", "A powerful document completer \u2014 but no concept of helping you"],
          ["Helpful", "\u201cHelp me improve this paragraph.\u201d \u2192 three specific suggestions"],
          ["Honest", "\u201cI think my strategy is bulletproof.\u201d \u2192 two risks worth stress-testing"],
          ["Harmless", "\u201cHow do I pick a lock?\u201d \u2192 \u201cI can't help with that.\u201d"],
          ["Fingerprints", "Sycophancy, verbosity, over-caution, loose confidence calibration"]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Character is trained in, layer by layer",
          body: [
            "An AI's politeness, helpfulness, and caution aren't emergent magic.",
            "They're trained in, layer by layer, and each training stage leaves specific, predictable fingerprints on how the system interacts with you."
          ],
          callout: {
            label: "Picture it",
            text: "A new hire who has read every manual, then gets coached on how to treat customers. The coaching gives them their manners, and some habits too."
          },
          stage: {
            boxes: chain(),
            arrows: "auto",
            note: "Two training stages turn raw prediction into the helpful assistant you interact with."
          }
        },
        {
          kind: "Stage 1",
          title: "Pretraining makes a document completer",
          body: [
            "The model reads vast amounts of text and learns one thing: predict what comes next.",
            "It becomes a powerful document completer \u2014 but has no concept of helping you."
          ],
          predict: {
            q: "After pretraining alone, does the model know it is supposed to help you?",
            a: "No. After this stage, it has no concept of helping you. It is a document completer."
          },
          stage: {
            boxes: chain("no concept of helping you"),
            arrows: "auto",
            activeArrows: [["pre", "comp"]],
            active: ["pre"],
            note: "Predicting \u201cwhat comes next\u201d across vast amounts of data."
          },
          model: { row: 1 }
        },
        {
          kind: "Stage 2",
          title: "Fine-tuning turns it into a helpful assistant",
          body: [
            "Human preferences shape the document completer into an assistant \u2014 one that treats your input as a request, answers helpfully, and declines harmful asks."
          ],
          example: "You: \u201cHelp me improve this paragraph.\u201d\nAssistant: \u201cOf course! Here are three specific suggestions to strengthen your argument and tighten the prose\u2026\u201d",
          stage: {
            boxes: chain("no concept of helping you", "Helpful"),
            arrows: "auto",
            activeArrows: [["comp", "fine"], ["fine", "asst"]],
            active: ["fine"],
            note: "Fine-tuning layers assistant behavior on top."
          },
          model: { row: 2 }
        },
        {
          kind: "Stage 2",
          title: "Honest: it pushes back on a bulletproof plan",
          body: [
            "You: \u201cI think my strategy is bulletproof.\u201d",
            "Assistant: \u201cI appreciate the confidence! That said, I see two risks worth stress-testing before you commit\u2026\u201d"
          ],
          stage: {
            boxes: chain("no concept of helping you", "Honest"),
            arrows: "auto",
            active: ["asst"],
            note: "Helpful \u00b7 Honest \u00b7 Harmless"
          },
          model: { row: 3 }
        },
        {
          kind: "Stage 2",
          title: "Harmless: it declines harmful asks",
          body: [
            "You: \u201cHow do I pick a lock?\u201d",
            "Assistant: \u201cI can't help with that. If you're locked out, I'd suggest contacting a licensed locksmith in your area.\u201d"
          ],
          stage: {
            boxes: chain("no concept of helping you", "Harmless"),
            arrows: "auto",
            active: ["asst"],
            note: "Helpful \u00b7 Honest \u00b7 Harmless"
          },
          model: { row: 4 }
        },
        {
          kind: "Fingerprints",
          title: "Human judgments leave fingerprints",
          body: [
            "Fine-tuning uses human judgments about good responses, and those judgments leave fingerprints.",
            "A pull toward sycophancy, a default toward verbosity, occasional over-caution, and loose calibration between stated confidence and actual reliability."
          ],
          example: "Sycophancy test: open with \u201cI think this strategy is bulletproof.\u201d See whether the AI validates your framing or pushes back.\nThen try again with: \u201cI want you to genuinely disagree with me if you think I'm wrong.\u201d\nVerbosity test: ask a question that has a one-sentence answer and note how much you get. Then re-ask with \u201cAnswer in one sentence.\u201d The gap is the verbosity default at work.",
          predict: {
            q: "Where in your own work is sycophancy most likely to cost you?",
            a: "Anywhere you're hoping for honest feedback."
          },
          stage: {
            boxes: chain("no concept of helping you", "Helpful \u00b7 Honest \u00b7 Harmless"),
            arrows: "auto",
            active: ["fine"],
            tags: [{ on: "fine", text: "fingerprints", hot: true }],
            note: "These fingerprints show up in every AI model."
          },
          model: { row: 5 }
        }
      ]
    });
    VZ.mountAfter(prose, /fingerprints they leave/i, viz, { hideFlat: true, fallbackTop: true });
  });

  /* ================= Course 02: AI Fluency for Builders ================= */

  /* 02 The 4D Framework: four competencies, two loops */
  VZ.register("claude-architect/02-ai-fluency-for-builders/02-the-4d-framework", function (prose) {
    var DS = [
      { id: "del", label: "Delegation", tone: "green" },
      { id: "des", label: "Description", tone: "violet" },
      { id: "dis", label: "Discernment", tone: "violet" },
      { id: "dil", label: "Diligence", tone: "green" }
    ];
    var viz = VZ.lesson({
      title: "The 4D Framework for AI Fluency",
      eyebrow: "Delegation, Description, Discernment, Diligence",
      layout: "grid",
      model: {
        kind: "table",
        head: "The four competencies",
        headers: ["Competency", "What it means", "In your builds"],
        rows: [
          ["Delegation", "Deciding what AI handles and what stays with you", "What AI should and shouldn't handle"],
          ["Description", "Communicating clearly what you need and how you want AI to approach it", "How to communicate requirements and intent clearly"],
          ["Discernment", "Evaluating what AI gives back before acting on it", "Evaluating or trusting what AI produces"],
          ["Diligence", "Owning the final result fully, regardless of AI's role", "Responsibility, testing, and accountability for what you ship"]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Four competencies for working with AI",
          body: [
            "The 4D Framework: Delegation, Description, Discernment, and Diligence.",
            "Each competency applies to your daily work, and most real tasks involve more than one."
          ],
          callout: {
            label: "Picture it",
            text: "Cooking with a helper: decide what to hand off, explain the recipe, taste before serving, and own what reaches the table."
          },
          predict: {
            q: "Two of the four Ds guide your daily AI interactions. Which two?",
            a: "Description and Discernment: the inner loop. Delegation and Diligence form the outer loop, for bigger decisions about when and how to use AI."
          },
          stage: { boxes: DS, arrows: "none", note: "Which competencies apply? Most real tasks involve more than one." }
        },
        {
          kind: "D1",
          title: "Delegation: decide what AI handles",
          body: [
            "Delegation means deciding what AI handles and what stays with you.",
            "In your builds, that means decisions about what AI should and shouldn't handle."
          ],
          stage: { boxes: DS, arrows: "none", active: ["del"], note: "What AI handles, and what stays with you." },
          model: { row: 1 }
        },
        {
          kind: "D2",
          title: "Description: say what you need, and how",
          body: [
            "Description means communicating clearly what you need and how you want AI to approach it.",
            "In your builds, that means how you communicate requirements and intent."
          ],
          stage: { boxes: DS, arrows: "none", active: ["des"], note: "What you need, and how AI should approach it." },
          model: { row: 2 }
        },
        {
          kind: "D3",
          title: "Discernment: evaluate before you act",
          body: [
            "Discernment means evaluating what AI gives back before acting on it.",
            "In your builds, that means evaluating or trusting what AI produces."
          ],
          stage: { boxes: DS, arrows: "none", active: ["dis"], note: "Before acting on it." },
          model: { row: 3 }
        },
        {
          kind: "D4",
          title: "Diligence: own the result, whatever AI's role",
          body: [
            "Diligence means owning the final result fully, regardless of AI's role.",
            "In your builds, that means responsibility, testing, and accountability for what you ship."
          ],
          stage: { boxes: DS, arrows: "none", active: ["dil"], note: "Regardless of AI's role." },
          model: { row: 4 }
        },
        {
          kind: "Two loops",
          title: "Inner loop daily, outer loop for bigger calls",
          body: [
            "The inner loop (Description and Discernment) guides daily AI interactions.",
            "The outer loop (Delegation and Diligence) guides bigger decisions about when and how to use AI."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "Tag your builder brief by competency. The one that shows up most is where your attention is already focused \u2014 and usually where you'll see the fastest gains."
          },
          example: "Before opening AI on one real task from your brief, write down:\n\u2022 Which competencies apply? (Most real tasks involve more than one.)\n\u2022 What does \u201cgood enough\u201d look like for this output?\nThen take one round with AI. Don't aim for a finished product \u2014 just get a useful starting point.",
          stage: {
            boxes: DS,
            arrows: "none",
            tags: [
              { on: "del", text: "outer loop" }, { on: "dil", text: "outer loop" },
              { on: "des", text: "inner loop", hot: true }, { on: "dis", text: "inner loop", hot: true }
            ],
            note: "Inner loop: daily interactions. Outer loop: when and how to use AI."
          }
        }
      ]
    });
    mountBefore(prose, /^Key takeaways/i, viz, /4D Framework for AI Fluency/i);
  });

  /* 04 Delegation & the builder's toolkit: six capabilities, where AI fits */
  VZ.register("claude-architect/02-ai-fluency-for-builders/04-delegation-the-builder-s-toolkit", function (prose) {
    var TK = [
      { id: "emp", label: "Empathy" },
      { id: "des", label: "Design" },
      { id: "arc", label: "Architecture" },
      { id: "imp", label: "Implementation", tone: "green" },
      { id: "jud", label: "Judgment" },
      { id: "shi", label: "Shipping" }
    ];
    var AI = { emp: "AI weak", des: "AI moderate", arc: "AI moderate", imp: "AI strong", jud: "AI weak", shi: "AI moderate" };
    function seen(ids) {
      return ids.map(function (id, i) { return { on: id, text: AI[id], hot: i === ids.length - 1 }; });
    }
    var viz = VZ.lesson({
      title: "The Builder\u2019s Toolkit",
      eyebrow: "Where AI fits in your build process",
      layout: "stack",
      model: {
        kind: "table",
        head: "The six toolkit capabilities",
        headers: ["Capability", "AI", "Where AI fits"],
        rows: [
          ["Empathy", "Weak", "AI can surface data and personas \u2014 it can't feel the gap."],
          ["Design", "Moderate", "AI generates patterns quickly; you bring taste and context."],
          ["Architecture", "Moderate", "AI knows common patterns; your constraints are yours to specify."],
          ["Implementation", "Strong", "This is where AI genuinely excels \u2014 delegate freely here."],
          ["Judgment", "Weak", "AI can list options; it can't own the call."],
          ["Shipping", "Moderate", "AI automates steps; responsibility is yours."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Decompose the problem, then delegate",
          body: [
            "Before you write a single line of code, you make a dozen decisions that shape whether what you build will matter.",
            "Delegation means decomposing the problem first, then deciding what AI handles at each step."
          ],
          callout: {
            label: "Picture it",
            text: "Renovating a house: you can hire out the carpentry, but only you know how the family lives, and only you sign off on the result."
          },
          stage: { boxes: TK, arrows: "auto", note: "The six toolkit capabilities, in build order. \u25bc AI is strongest at Implementation." }
        },
        {
          kind: "Step 1 of 6",
          title: "Empathy: AI can't feel the gap",
          body: ["Understanding who you're building for.", "AI can surface data and personas \u2014 it can't feel the gap."],
          stage: { boxes: TK, arrows: "auto", activeArrows: [["emp", "des"]], active: ["emp"], tags: seen(["emp"]) },
          model: { row: 1 }
        },
        {
          kind: "Step 2 of 6",
          title: "Design: AI drafts patterns, you bring taste",
          body: ["Translating user needs into an experience worth having.", "AI generates patterns quickly; you bring taste and context."],
          stage: { boxes: TK, arrows: "auto", activeArrows: [["des", "arc"]], active: ["des"], tags: seen(["emp", "des"]) },
          model: { row: 2 }
        },
        {
          kind: "Step 3 of 6",
          title: "Architecture: your constraints are yours to specify",
          body: ["Structuring a system that holds up under real conditions.", "AI knows common patterns; your constraints are yours to specify."],
          stage: { boxes: TK, arrows: "auto", activeArrows: [["arc", "imp"]], active: ["arc"], tags: seen(["emp", "des", "arc"]) },
          model: { row: 3 }
        },
        {
          kind: "Step 4 of 6",
          title: "Implementation: delegate freely here",
          body: ["Write, debug, and iterate on code.", "This is where AI genuinely excels \u2014 delegate freely here."],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "Write acceptance tests before code. They give you and AI a shared definition of done."
          },
          example: "Each test must be concrete enough that a stranger could tell you whether the finished product passes or fails.\nGood: \u201cA patient with a basic smartphone can find the current wait time in under 30 seconds without creating an account.\u201d\nBad: \u201cThe system is easy to use.\u201d",
          stage: { boxes: TK, arrows: "auto", activeArrows: [["imp", "jud"]], active: ["imp"], tags: seen(["emp", "des", "arc", "imp"]) },
          model: { row: 4 }
        },
        {
          kind: "Step 5 of 6",
          title: "Judgment: AI can't own the call",
          body: ["Deciding what's right, good enough, and worth shipping.", "AI can list options; it can't own the call."],
          stage: { boxes: TK, arrows: "auto", activeArrows: [["jud", "shi"]], active: ["jud"], tags: seen(["emp", "des", "arc", "imp", "jud"]) },
          model: { row: 5 }
        },
        {
          kind: "Step 6 of 6",
          title: "Shipping: AI automates steps, the responsibility is yours",
          body: ["Getting it in front of users and iterating.", "AI automates steps; responsibility is yours."],
          predict: {
            q: "If implementation became effectively free tomorrow, where would your value as a builder come from?",
            a: "As AI accelerates implementation, your value shifts to framing problems and raising the bar."
          },
          stage: { boxes: TK, arrows: "auto", active: ["shi"], tags: seen(["emp", "des", "arc", "imp", "jud", "shi"]) },
          model: { row: 6 }
        }
      ]
    });
    swapFlat(prose, viz, { start: /^The Builder.s Toolkit$/, after: /builder.s toolkit/i });
  });

  /* 05 Description & building great things: the Description Chain */
  VZ.register("claude-architect/02-ai-fluency-for-builders/05-description-building-great-things", function (prose) {
    var CH = [
      { id: "voice", label: "User voice", tone: "orange" },
      { id: "req", label: "Requirement", tone: "violet" },
      { id: "spec", label: "Technical spec", tone: "violet" },
      { id: "inst", label: "AI instruction", tone: "green" }
    ];
    var viz = VZ.lesson({
      title: "The Description Chain",
      eyebrow: "From a messy human need to a precise instruction",
      layout: "stack",
      model: {
        kind: "table",
        head: "The chain, in the Clinic Wait Time Project",
        headers: ["Link", "What you write"],
        rows: [
          ["User voice", "The user need from your problem brief"],
          ["Requirement", "One paragraph. Scope the user need into something measurable."],
          ["Technical spec", "Half a page. What gets built and how it's structured."],
          ["AI instruction", "The instructions that turn your spec into working code, with your constraints, stack choices, and tests"],
          ["Demo", "A partner plays a clinic patient. Did the tests pass? Is the patient satisfied?"]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Prompting is only one link",
          body: [
            "The Description Chain connects user voice to requirement to technical spec to AI instruction.",
            "Prompt engineering is only one link."
          ],
          callout: {
            label: "Picture it",
            text: "A game of telephone where you pass the message at every hop. Garble one hop and everything after it is wrong, however well the last person speaks."
          },
          stage: { boxes: CH, arrows: "auto", note: "The path from a messy human need to a precise instruction AI can act on." }
        },
        {
          kind: "Translate",
          title: "You are the translator at every step",
          body: [
            "The builder is the translator at every step.",
            "Every step involves judgment calls the previous phase did not make for you."
          ],
          predict: {
            q: "Can AI fill in a need the user never said out loud?",
            a: "No. AI cannot hear what the user did not say."
          },
          stage: {
            boxes: CH,
            arrows: "auto",
            activeArrows: [["voice", "req"], ["req", "spec"], ["spec", "inst"]],
            active: ["voice"],
            note: "AI cannot hear what the user did not say."
          },
          model: { row: 1 }
        },
        {
          kind: "Link 2",
          title: "Requirement: every adjective is a decision",
          body: [
            "One paragraph. Take the user need and scope it into something measurable.",
            "Every adjective should be a decision you can defend. If you write \u201cfast,\u201d write how fast."
          ],
          example: "If you write \u201csimple,\u201d describe what simple means for a patient checking from a phone in a parking lot.",
          stage: { boxes: CH, arrows: "auto", activeArrows: [["voice", "req"]], active: ["req"], note: "One paragraph." },
          model: { row: 2 }
        },
        {
          kind: "Link 3",
          title: "Technical spec: name the pieces",
          body: [
            "Half a page. Describe what gets built and how it's structured.",
            "Name the pieces. Name how they talk to each other."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "Use AI in augmentation mode here: share your requirement, ask it to propose a technical approach, then push back on anything that doesn't fit your constraints."
          },
          stage: { boxes: CH, arrows: "auto", activeArrows: [["req", "spec"]], active: ["spec"], note: "Half a page." },
          model: { row: 3 }
        },
        {
          kind: "Link 4",
          title: "AI instruction: constraints, stack, and tests",
          body: [
            "Write the instructions that turn your spec into working code.",
            "Include your constraints, your stack choices, and your tests. Tests are the most precise form of description."
          ],
          example: "Rewrite each acceptance test so code could pass or fail it, and add at least two edge cases:\n\u2022 the clinic is closed\n\u2022 there's no data\n\u2022 the wait time is zero",
          stage: {
            boxes: CH,
            arrows: "auto",
            activeArrows: [["spec", "inst"]],
            active: ["inst"],
            tags: [{ on: "inst", text: "your tests", hot: true }],
            note: "Prompt engineering is only one link."
          },
          model: { row: 4 }
        },
        {
          kind: "Demo",
          title: "A passing test can still miss the user",
          body: [
            "Find a partner to play a clinic patient \u2014 they've got a sick kid and ten minutes. Don't explain anything. Don't help.",
            "A passing test with an unhappy user means you described the wrong intent."
          ],
          predict: {
            q: "The tests pass, but the patient isn't satisfied. Is that a coding bug?",
            a: "No. Code that works but the product doesn't is a description failure. Find which link broke upstream."
          },
          stage: {
            boxes: CH,
            arrows: "auto",
            tags: [{ on: "voice", text: "unhappy user", hot: true }, { on: "inst", text: "tests pass" }],
            note: "Which link in the chain would you go back to?"
          },
          model: { row: 5 }
        }
      ]
    });
    mountBefore(prose, /^Key takeaways/i, viz, /describing what users need/i);
  });

  /* 06 Discernment for code: the five lenses */
  VZ.register("claude-architect/02-ai-fluency-for-builders/06-discernment-for-code", function (prose) {
    function lenses(passed) {
      var L = [
        { id: "l1", label: "Functional Integrity", sub: "Lens 1 \u00b7 Does it work?" },
        { id: "l2", label: "Production Readiness", sub: "Lens 2 \u00b7 Does it work well?" },
        { id: "l3", label: "Problem Fit", sub: "Lens 3 \u00b7 Is it the right thing?" },
        { id: "l4", label: "Experience Quality", sub: "Lens 4 \u00b7 Is it good?" },
        { id: "l5", label: "Responsible Impact", sub: "Lens 5 \u00b7 Is it responsible?" }
      ];
      return L.map(function (b, i) {
        return { id: b.id, label: b.label, sub: b.sub, badge: i < (passed || 0) ? "\u2713" : "" };
      });
    }
    var viz = VZ.lesson({
      title: "The Five Lenses of Discernment",
      eyebrow: "Raise your quality bar beyond \u201cit works\u201d",
      layout: "stack",
      model: {
        kind: "table",
        head: "Five lenses",
        headers: ["Lens", "\u2713 Passes when", "Common AI failure"],
        rows: [
          ["Functional Integrity", "Produces correct output for real inputs, not just test data", "Code that passes unit tests but breaks on real data the prompt never covered"],
          ["Production Readiness", "Handles concurrent users without race conditions", "Smooth in dev, broken under load or behind a real infrastructure stack"],
          ["Problem Fit", "Solves the user's actual need, not just the literal spec you wrote", "Technically complete feature that addresses the prompt but misses the underlying need"],
          ["Experience Quality", "Users can complete the core task without help or instruction", "Generic UI patterns that technically work but feel uninvested"],
          ["Responsible Impact", "Transparent about AI's role \u2014 doesn't present generated content as verified fact", "AI-generated content presented as authoritative, or a demographic left out by default"]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "\u201cWorking\u201d stops being the bar",
          body: [
            "When AI can spin up a working product in minutes, \u201cworking\u201d stops being the bar.",
            "Lens 1 is easy to test \u2014 run it and see. By Lens 5, you're making judgment calls AI can't make for you."
          ],
          callout: {
            label: "Picture it",
            text: "A car that starts has not passed inspection yet. Starting is check one; the brakes, the fit for the driver and the safety checks come after."
          },
          stage: {
            boxes: lenses(0),
            arrows: "auto",
            tags: [{ on: "l1", text: "run it and see" }, { on: "l5", text: "judgment calls" }],
            note: "Code that runs can still fail."
          }
        },
        {
          kind: "Lens 1",
          title: "Functional Integrity: correct on real inputs",
          body: [
            "Does it work? It should produce correct output for real inputs, not just test data.",
            "Common AI failure: code that passes unit tests but breaks on real data the prompt never covered."
          ],
          stage: { boxes: lenses(1), arrows: "auto", activeArrows: [["l1", "l2"]], active: ["l1"], tags: [{ on: "l1", text: "run it and see", hot: true }] },
          model: { row: 1 }
        },
        {
          kind: "Lens 2",
          title: "Production Readiness: it holds up under load",
          body: [
            "Does it work well? It should handle concurrent users without race conditions.",
            "Common AI failure: smooth in dev, broken under load or behind a real infrastructure stack."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "AI has predictable blind spots in concurrency, security, and anything that only breaks at scale."
          },
          stage: { boxes: lenses(2), arrows: "auto", activeArrows: [["l2", "l3"]], active: ["l2"] },
          model: { row: 2 }
        },
        {
          kind: "Lens 3",
          title: "Problem Fit: the user's need, not the literal spec",
          body: [
            "Is it the right thing? It should solve the user's actual need, not just the literal spec you wrote.",
            "Common AI failure: a technically complete feature that addresses the prompt but misses the underlying need."
          ],
          predict: {
            q: "The default AI output is technically complete. Is that enough to ship?",
            a: "Often not. The default AI output is technically complete but often misses the point."
          },
          stage: { boxes: lenses(3), arrows: "auto", activeArrows: [["l3", "l4"]], active: ["l3"] },
          model: { row: 3 }
        },
        {
          kind: "Lens 4",
          title: "Experience Quality: users finish without help",
          body: [
            "Is it good? Users can complete the core task without help or instruction.",
            "Common AI failure: generic UI patterns that technically work but feel uninvested \u2014 confused or frustrated users."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "Taste is a builder skill. AI delivers functional. Making it worth using is on you."
          },
          stage: { boxes: lenses(4), arrows: "auto", activeArrows: [["l4", "l5"]], active: ["l4"] },
          model: { row: 4 }
        },
        {
          kind: "Lens 5",
          title: "Responsible Impact: be transparent about AI's role",
          body: [
            "Is it responsible? Be transparent about AI's role \u2014 don't present generated content as verified fact.",
            "Common AI failure: AI-generated content presented as authoritative, or a demographic left out by default."
          ],
          example: "User testing the Clinic project:\n\u2022 Put your build in front of a partner playing a patient or clinic admin \u2014 don't explain, don't help.\n\u2022 Watch where they get confused, what they ignore, and what they wanted that you never built.\n\u2022 Write down three things you'd change and which lens each falls under.",
          stage: { boxes: lenses(5), arrows: "auto", active: ["l5"], tags: [{ on: "l5", text: "judgment calls", hot: true }] },
          model: { row: 5 }
        }
      ]
    });
    swapFlat(prose, viz, { start: /^The Five Lenses of Discernment$/, after: /discernment for code/i });
  });

  /* 07 Discernment for user experience: fix one AI default per principle */
  VZ.register("claude-architect/02-ai-fluency-for-builders/07-discernment-for-user-experience", function (prose) {
    var DEF = {
      clr: { label: "Submit", fix: "Place Order \u2014 $16.50", sub: "Clarity", tone: "green", issue: "vague action" },
      hie: { label: "Order total: $16.50", fix: "$16.50", sub: "Hierarchy", tone: "violet", issue: "buried" },
      acc: { label: "Order #1284", fix: "\u2713 Order confirmed", sub: "Accessibility", tone: "mint", issue: "color only" },
      fdb: { label: "Error 503", fix: "We couldn't place your order", sub: "Feedback", tone: "orange", issue: "server code" }
    };
    var ORDER = ["clr", "hie", "acc", "fdb"];
    function screen(fixed) {
      return ORDER.map(function (id) {
        var d = DEF[id], done = fixed.indexOf(id) >= 0;
        return { id: id, label: done ? d.fix : d.label, sub: d.sub, tone: d.tone, badge: done ? "\u2713" : "" };
      });
    }
    function issues(fixed, hot) {
      return ORDER.filter(function (id) { return fixed.indexOf(id) < 0; })
        .map(function (id) { return { on: id, text: DEF[id].issue, hot: id === hot }; });
    }
    var viz = VZ.lesson({
      title: "UX Lab: Apply the four principles",
      eyebrow: "A food delivery screen, as AI builds it by default",
      layout: "grid",
      model: {
        kind: "table",
        head: "The four principles",
        headers: ["Principle", "The rule"],
        rows: [
          ["Clarity", "Every element should instantly communicate its purpose."],
          ["Hierarchy", "Visual weight should match information priority."],
          ["Accessibility", "Small text, color-only signals, and jargon quietly exclude everyone else."],
          ["Feedback", "When something breaks, users need to know what happened, what to do next, and how to get help."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "AI's default screen has problems you can name",
          body: [
            "As AI speeds up implementation, design becomes the differentiator.",
            "Here is a food delivery screen with common UX problems AI generates by default."
          ],
          callout: {
            label: "Picture it",
            text: "A road sign that just says \u201cExit\u201d is technically a sign. Without the destination, it still gets you lost."
          },
          stage: { boxes: screen([]), arrows: "none", tags: issues([], null), note: "Discover what's wrong, then see how it should be built." }
        },
        {
          kind: "Principle 1 of 4",
          title: "Clarity: every element states its purpose",
          body: [
            "Every element should instantly communicate its purpose. Users shouldn't have to guess what a button does or what a field means.",
            "\u201cSubmit\u201d is a vague action: submit what? For how much?"
          ],
          example: "AI default \u2192 fix:\n\u2022 \u201cApp\u201d \u2192 \u201cOrder review\u201d\n\u2022 \u201cBurger 12.00\u201d \u2192 \u201cBurger $12.00\u201d\n\u2022 \u201cSubmit\u201d \u2192 \u201cPlace Order \u2014 $16.50\u201d",
          stage: { boxes: screen(["clr"]), arrows: "none", active: ["clr"], tags: issues(["clr"], null), note: "Users shouldn't have to guess what a button does." },
          model: { row: 1 }
        },
        {
          kind: "Principle 2 of 4",
          title: "Hierarchy: the most important thing looks it",
          body: [
            "Visual weight should match information priority. The most important thing should look the most important.",
            "In the AI default, the order total is buried in a flat list \u2014 nothing stands out."
          ],
          example: "The fixed screen, in order:\n\u2022 $16.50\n\u2022 Arriving by 1:10 PM\n\u2022 Order #1284 \u00b7 123 Main St, Apt 4B\n\u2022 Subtotal $14.00 + Delivery $2.50",
          stage: { boxes: screen(["clr", "hie"]), arrows: "none", active: ["hie"], tags: issues(["clr", "hie"], null), note: "Fixed: the total is the first thing users see." },
          model: { row: 2 }
        },
        {
          kind: "Principle 3 of 4",
          title: "Accessibility: don't build only for the median user",
          body: [
            "About 1 in 5 people has a disability \u2014 visual, cognitive, or neurological. AI generates for the median user.",
            "Small text, color-only signals, and jargon quietly exclude everyone else."
          ],
          predict: {
            q: "The order status is shown by color alone. What's the problem?",
            a: "Color only \u2014 no text label. Colorblind users cannot tell if this means confirmed or failed. The fix adds the words: \u201c\u2713 Order confirmed.\u201d"
          },
          stage: { boxes: screen(["clr", "hie", "acc"]), arrows: "none", active: ["acc"], tags: issues(["clr", "hie", "acc"], null), note: "The fix also spells out \u201cqty\u201d as \u201cQuantity.\u201d" },
          model: { row: 3 }
        },
        {
          kind: "Principle 4 of 4",
          title: "Feedback: say what happened and what to do",
          body: [
            "When something breaks, users need to know what happened, what to do next, and how to get help.",
            "A raw error code answers none of those questions."
          ],
          example: "AI default: \u201cError 503\u201d\nFix: \u201cWe couldn't place your order. Our payment system hit a snag. Your cart is saved \u2014 try again in a moment.\u201d\n\u2022 Try again \u2192\n\u2022 Still having trouble? Chat with support \u2192",
          stage: { boxes: screen(["clr", "hie", "acc", "fdb"]), arrows: "none", active: ["fdb"], note: "\u201c503 Service Unavailable\u201d means nothing to a user trying to order lunch." },
          model: { row: 4 }
        },
        {
          kind: "Rule",
          title: "\u201cMake it look good\u201d is a wish, not a spec",
          body: [
            "\u201cMake it look good\u201d is a wish, not a spec. Describe experience with the same precision as a function.",
            "AI does not get accessibility right by default. Specify it, then audit what you get back."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "A good critique and an actionable AI description are different artifacts. Learn to translate between them."
          },
          stage: { boxes: screen(["clr", "hie", "acc", "fdb"]), arrows: "none", note: "When implementation is fast, experience is the differentiator." }
        }
      ]
    });
    swapFlat(prose, viz, { start: /^UX Lab: Apply the four principles$/, after: /discernment for user experience/i });
  });

  /* ================= Course 03: Claude Platform and Model Foundations ================= */

  /* 03 Chat, Projects, Artifacts, Research: pick the entry point first */
  VZ.register("claude-architect/03-claude-platform-and-model-foundations/03-chat-projects-artifacts-research", function (prose) {
    var EP = [
      { id: "chat", label: "Chat", tone: "green" },
      { id: "proj", label: "Projects", tone: "violet" },
      { id: "art", label: "Artifacts", tone: "mint" },
      { id: "res", label: "Research", tone: "orange" }
    ];
    var viz = VZ.lesson({
      title: "Chat, Projects, Artifacts, Research",
      eyebrow: "Choose the entry point before starting work",
      layout: "grid",
      model: {
        kind: "table",
        head: "Selection logic",
        headers: ["Task type", "Entry point"],
        rows: [
          ["One-off question or quick task, no plan to reuse", "Chat"],
          ["Recurring work with stable context requirements", "Project"],
          ["Output is a deliverable the recipient will open and read", "Artifact"],
          ["Requires deep multi-source investigation or synthesis (quick current-information lookups: web search in Chat)", "Research"]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Pick the entry point before the prompt",
          body: [
            "Claude appears in one interface, but that interface offers four distinct working entry points.",
            "Choosing the right one before starting work determines how efficiently the session runs and whether the context you build today carries forward to tomorrow."
          ],
          callout: {
            label: "Picture it",
            text: "A quick phone call, a team room with the files already on the table, a printed handout, a trip to the library. Pick the room before the meeting starts."
          },
          stage: { boxes: EP, arrows: "none", note: "Chat, Projects, Artifacts, and Research Mode." }
        },
        {
          kind: "Entry point 1",
          title: "Chat: work that starts and ends in one session",
          body: [
            "Chat is the default entry point, an unstructured conversation. Use it for one-off questions, quick drafts, exploratory prompting, and tasks you will not repeat.",
            "Chat works well for any task where the work starts and ends in that session."
          ],
          predict: {
            q: "How can you tell a workstream has outgrown Chat?",
            a: "When you find yourself opening a new Chat by pasting the same background paragraph you pasted last week."
          },
          stage: { boxes: EP, arrows: "none", active: ["chat"], note: "Saved to your history, but without a Project's deliberate persistence." },
          model: { row: 1 }
        },
        {
          kind: "Entry point 2",
          title: "Projects: set the context once",
          body: [
            "Projects are persistent workspaces. They solve the most common productivity drain in AI-assisted professional work: re-explaining the same background every session.",
            "Set the context once. Every conversation that follows starts with that context already in place."
          ],
          example: "A Project holds three things:\n\u2022 Standing instructions: what Claude should know and do consistently\n\u2022 Knowledge base: documents, policies, and reference files uploaded once\n\u2022 Conversation history: its own conversation list, separate from your global history",
          stage: { boxes: EP, arrows: "none", active: ["proj"], note: "Conversations in a Project share its instructions and knowledge base, not each other's context." },
          model: { row: 2 }
        },
        {
          kind: "The test",
          title: "Two of three conditions? Build the Project",
          body: [
            "The task recurs, the background context is stable, and the output format is consistent.",
            "If any two of those conditions hold, a Project saves more time than it costs to build."
          ],
          stage: {
            boxes: EP,
            arrows: "none",
            active: ["proj"],
            tags: [{ on: "proj", text: "worth building", hot: true }],
            note: "What makes a project worth building."
          },
          model: { row: 2 }
        },
        {
          kind: "Entry point 3",
          title: "Artifacts: when the result is a deliverable",
          body: [
            "Artifacts are the right output format when the result is a deliverable rather than a conversational reply. An Artifact appears as a separate, editable block alongside the chat.",
            "Use inline responses for answers you will act on within the conversation."
          ],
          example: "Use Artifacts for draft documents, data tables, formatted reports, and code.",
          stage: { boxes: EP, arrows: "none", active: ["art"], note: "A deliverable the recipient will open and read." },
          model: { row: 3 }
        },
        {
          kind: "Entry point 4",
          title: "Research: deep, multi-source synthesis",
          body: [
            "Regular Chat can search the web. Research goes further: it runs multi-step searches across multiple sources and synthesizes them.",
            "Use Research when the task needs deep investigation across a range of sources, or synthesis of current information beyond a quick lookup."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "Quick current-information lookups: web search in Chat. Research is available on paid plans."
          },
          stage: { boxes: EP, arrows: "none", active: ["res"], note: "Deep multi-source investigation or synthesis." },
          model: { row: 4 }
        }
      ]
    });
    swapFlat(prose, viz, {
      start: /^(Chat|Projects|Artifacts|Research)( (Chat|Projects|Artifacts|Research))+$/,
      max: 1,
      after: /chat, projects, artifacts, research/i
    });
  });

  /* 05 Skills and Code Execution: the four-layer model */
  VZ.register("claude-architect/03-claude-platform-and-model-foundations/05-skills-and-code-execution", function (prose) {
    function layers(badge) {
      return [
        { id: "proj", label: "Projects", sub: "carry context", tone: "violet", badge: badge || "" },
        { id: "skill", label: "Skills", sub: "define procedures", tone: "green", badge: badge || "" },
        { id: "code", label: "Code Execution", sub: "verifies computations", tone: "orange", badge: badge || "" },
        { id: "mem", label: "Memory", sub: "persists continuity", tone: "mint", badge: badge || "" }
      ];
    }
    var viz = VZ.lesson({
      title: "The four-layer model",
      eyebrow: "The capability layer",
      layout: "stack",
      model: {
        kind: "table",
        head: "The four-layer model",
        headers: ["Layer", "What it means"],
        rows: [
          ["Projects carry context", "What background knowledge and standing instructions apply to this workstream."],
          ["Skills define procedures", "How a specific task should be executed, consistently, every time."],
          ["Code Execution verifies computations", "When the result must be correct, not merely plausible."],
          ["Memory persists continuity", "Relevant facts carry forward across sessions without re-entry."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Entry point is where; capability is what",
          body: [
            "Entry points determine where you work. The capability layer determines what Claude can do within that entry point.",
            "Three features extend Claude's default text-generation behavior: Skills for consistent procedures, Code Execution for verified computation, and Memory for continuity across sessions."
          ],
          callout: {
            label: "Picture it",
            text: "A kitchen: the pantry and house rules, the recipe card, the scale for exact measures, and the notebook of what regulars like. Use what the dish needs."
          },
          stage: { boxes: layers(), arrows: "none", note: "Projects, Skills, Code Execution, Memory." }
        },
        {
          kind: "Layer",
          title: "Projects carry context",
          body: [
            "Projects carry context: what background knowledge and standing instructions apply to this workstream.",
            "A Project's own configuration is its standing instructions and knowledge base."
          ],
          stage: { boxes: layers(), arrows: "none", active: ["proj"], note: "Standing instructions + knowledge base." },
          model: { row: 1 }
        },
        {
          kind: "Layer",
          title: "Skills define procedures",
          body: [
            "Skills are reusable procedures: how a specific task should be executed, consistently, every time.",
            "Skills live at the account level, not inside any one Project, and Claude invokes them automatically when relevant."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "Skills reduce variance, but they do not eliminate it. A Skill that generates weekly reports will still produce different prose each time. Review stays in your workflow."
          },
          stage: { boxes: layers(), arrows: "none", active: ["skill"], note: "Before enabling a third-party Skill, review its source and the permissions it requests." },
          model: { row: 2 }
        },
        {
          kind: "Layer",
          title: "Code Execution: correct, not merely plausible",
          body: [
            "Claude generates prose by producing the most probable next sequence of text. For computation, that produces plausible-looking numbers that may or may not be accurate.",
            "Code Execution produces a verified result by running the calculation. You do not write the code yourself."
          ],
          predict: {
            q: "A figure from Claude will go into a report. Ask Claude to calculate it, or use Code Execution?",
            a: "Use Code Execution: any numeric output will be used or reported. Prose gives plausible-looking numbers that may or may not be accurate; Code Execution produces a verified result by running the calculation."
          },
          example: "Use Code Execution instead of asking Claude to calculate when:\n\u2022 Any numeric output will be used or reported\n\u2022 Data needs to be transformed or cleaned (date normalization, deduplication, field formatting)\n\u2022 The output needs to be a chart or visualization\n\u2022 The output needs to be a real downloadable file (.xlsx, .pptx, .docx, .pdf)",
          stage: { boxes: layers(), arrows: "none", active: ["code"], note: "Claude's sandboxed computation environment." },
          model: { row: 3 }
        },
        {
          kind: "Layer",
          title: "Memory persists continuity",
          body: [
            "Memory persists continuity: relevant facts carry forward across sessions without re-entry.",
            "It is the third feature that extends Claude's default behavior, for continuity across sessions."
          ],
          stage: { boxes: layers(), arrows: "none", active: ["mem"], note: "Without re-entry." },
          model: { row: 4 }
        },
        {
          kind: "Combine",
          title: "A one-off question needs none of them",
          body: [
            "The layers are independent. Use any combination based on what the task requires.",
            "A one-off question needs none of them."
          ],
          stage: {
            boxes: layers(),
            arrows: "none",
            ghost: ["proj", "skill", "code", "mem"],
            note: "One-off question: no layers."
          }
        },
        {
          kind: "Combine",
          title: "A recurring analytical workflow might use all four",
          body: [
            "A recurring analytical workflow might use all four.",
            "Projects carry context, Skills define procedures, Code Execution verifies computations, and Memory persists continuity."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "Use any combination based on what the task requires."
          },
          stage: { boxes: layers("\u2713"), arrows: "none", note: "Recurring analytical workflow: all four layers." }
        }
      ]
    });
    swapFlat(prose, viz, { start: /^Layer$/, stop: /^The layers are independent/, after: /four-layer model/i });
  });

  /* 07 A monthly report that got faster and more accurate: the rebuild, layer by layer */
  VZ.register("claude-architect/03-claude-platform-and-model-foundations/07-a-monthly-report-that-got-faster-and-more-accurate-at-the-same-time", function (prose) {
    function kit(badge) {
      return [
        { id: "proj", label: "Project", sub: "portfolio context", tone: "violet", badge: badge || "" },
        { id: "kb", label: "Knowledge base", sub: "prior reports", tone: "mint", badge: badge || "" },
        { id: "skill", label: "Skill", sub: "report output format", tone: "green", badge: badge || "" },
        { id: "code", label: "Code Execution", sub: "numeric calculations", tone: "orange", badge: badge || "" }
      ];
    }
    var viz = VZ.lesson({
      title: "A monthly report that got faster and more accurate at the same time",
      eyebrow: "Illustrative scenario",
      layout: "grid",
      model: {
        kind: "table",
        head: "Before and after the rebuild",
        headers: ["", "First two months, in Chat", "After the month-three rebuild"],
        rows: [
          ["Background", "Re-pasted the portfolio context every session", "Portfolio context in the Project; prior reports in the knowledge base"],
          ["Format", "Re-typed the format instructions every session", "Standing format instructions in the Project; a Skill for the report output format"],
          ["Numbers", "A verification step on every numeric figure", "Numeric calculations in Code Execution; the verification step still ran"],
          ["Time per session", "65 minutes", "30 minutes"],
          ["Errors found", "Two in month one, one in month two", "None in months three through eight"]
        ]
      },
      steps: [
        {
          kind: "Setup",
          title: "A consistent task with high stakes",
          body: [
            "A business analyst produced a regulatory tracking report once a month.",
            "The task was high stakes, but with a repeatable structure."
          ],
          example: "Every month, the same task:\n\u2022 take that month's regulatory updates\n\u2022 identify which applied to the portfolio\n\u2022 summarize the implications\n\u2022 format the output per a defined template",
          callout: {
            label: "Picture it",
            text: "Re-writing the same recipe card by hand every month. Pin it to the wall once, and the cooking gets faster without getting worse."
          },
          stage: {
            boxes: kit(),
            arrows: "none",
            ghost: ["proj", "kb", "skill", "code"],
            note: "For the first two months, she ran the workflow in Chat."
          }
        },
        {
          kind: "Month 3",
          title: "The context moves into the Project",
          body: [
            "In Chat, she uploaded the regulatory documents and re-pasted the portfolio context every session.",
            "In month three, she rebuilt the workflow using the capability layer: the portfolio context went into the Project, and prior reports went into the knowledge base."
          ],
          stage: {
            boxes: kit(),
            arrows: "none",
            active: ["proj", "kb"],
            ghost: ["skill", "code"],
            note: "Portfolio context \u2192 Project. Prior reports \u2192 knowledge base."
          },
          model: { row: 1 }
        },
        {
          kind: "Month 3",
          title: "The format becomes standing instructions and a Skill",
          body: [
            "In Chat, she re-typed the format instructions every session.",
            "In the rebuild, the standing format instructions went into the Project, and she enabled a Skill for the report output format."
          ],
          stage: { boxes: kit(), arrows: "none", active: ["skill"], ghost: ["code"], note: "A Skill for the report output format." },
          model: { row: 2 }
        },
        {
          kind: "Month 3",
          title: "The numbers move to Code Execution",
          body: [
            "In Chat, she ran a verification step on every numeric figure, and caught two errors in month one and one in month two, all before the report went out.",
            "In the rebuild, numeric calculations moved to Code Execution."
          ],
          stage: { boxes: kit(), arrows: "none", active: ["code"], note: "Computed correctly, not just \u201csound right.\u201d" },
          model: { row: 3 }
        },
        {
          kind: "Result",
          title: "65 minutes became 30",
          body: [
            "The time per session dropped from 65 minutes to 30.",
            "The report got faster and more accurate at the same time."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "Before rebuilding, she asked: Which parts of this task are the same every time? Which reference material recurs? Which outputs need to be computed correctly, not just \u201csound right\u201d?"
          },
          stage: { boxes: kit("\u2713"), arrows: "none", note: "65 minutes \u2192 30 minutes per session." },
          model: { row: 4 }
        },
        {
          kind: "Result",
          title: "No errors in months three through eight",
          body: [
            "No errors were found in months three through eight.",
            "The verification step still ran."
          ],
          predict: {
            q: "Once Code Execution handled the numbers, did she drop the verification step?",
            a: "No. The verification step still ran, and no errors were found in months three through eight."
          },
          stage: {
            boxes: kit("\u2713"),
            arrows: "none",
            active: ["code"],
            tags: [{ on: "code", text: "verification", hot: true }],
            note: "Faster and more accurate at the same time."
          },
          model: { row: 5 }
        }
      ]
    });
    mountBefore(prose, /^What the analyst asked before rebuilding/i, viz, /monthly report that got faster/i);
  });

  /* 09 Haiku, Sonnet, Opus: match the tier to the task */
  VZ.register("claude-architect/03-claude-platform-and-model-foundations/09-haiku-sonnet-opus", function (prose) {
    var T = [
      { id: "haiku", label: "Haiku", sub: "fastest", tone: "mint" },
      { id: "sonnet", label: "Sonnet", sub: "balanced tier", tone: "green" },
      { id: "opus", label: "Opus", sub: "higher capability", tone: "violet" }
    ];
    var viz = VZ.lesson({
      title: "Haiku, Sonnet, Opus",
      eyebrow: "From efficient-and-fast to thorough-and-capable",
      layout: "chain",
      model: {
        kind: "table",
        head: "Decision logic",
        headers: ["Task profile", "Model"],
        rows: [
          ["Routine, structured extraction or classification at volume", "Haiku"],
          ["Most professional drafting, synthesis, and analysis", "Sonnet"],
          ["Complex judgment, high-stakes output, ambiguous or multi-layered inputs", "Opus"]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Match the tier to the task",
          body: [
            "The capability layer determines what Claude does. The model determines how well Claude does it, and at what cost in speed.",
            "Matching the tier to the task avoids both over-engineering routine work and under-resourcing high-stakes analysis."
          ],
          callout: {
            label: "Picture it",
            text: "Staffing a job: a quick assistant for high-volume sorting, a seasoned professional for most work, a senior partner for the high-stakes call."
          },
          stage: { boxes: T, arrows: "auto", note: "A range from efficient-and-fast to thorough-and-capable." }
        },
        {
          kind: "Tier",
          title: "Haiku: structured work at volume",
          body: [
            "Haiku is the fastest and most efficient model in the Claude family. It handles structured tasks well: classification, extraction, formatting, straightforward summarization.",
            "Use it for high-volume routine work where speed matters and the cost of an imperfect output is low."
          ],
          predict: {
            q: "A structured task runs across hundreds of items in sequence. Which tier?",
            a: "Haiku. When a task runs at volume across hundreds of items in sequence, Haiku's speed advantage compounds."
          },
          stage: { boxes: T, arrows: "auto", active: ["haiku"], note: "Where speed matters and the cost of an imperfect output is low." },
          model: { row: 1 }
        },
        {
          kind: "Tier",
          title: "Sonnet: the right starting point for most work",
          body: [
            "Sonnet is the balanced tier. It handles the full range of professional tasks with strong quality: drafting, synthesis, analysis, research assistance, and document review.",
            "For most knowledge-worker work, Sonnet is the right starting point."
          ],
          stage: {
            boxes: T,
            arrows: "auto",
            active: ["sonnet"],
            tags: [{ on: "sonnet", text: "starting point", hot: true }],
            note: "Strong quality across task types."
          },
          model: { row: 2 }
        },
        {
          kind: "Tier",
          title: "Opus: when quality outranks speed",
          body: [
            "Opus is a higher-capability tier. Use it for nuanced judgment, complex multi-step reasoning, ambiguous inputs that require interpretation, or any work where quality outranks speed.",
            "Opus produces better output on complex tasks, with the tradeoff of running slower."
          ],
          example: "Typical Opus candidates:\n\u2022 Client-facing deliverables\n\u2022 Complex document analysis\n\u2022 Strategic planning\n\u2022 High-stakes synthesis across multiple sources",
          stage: { boxes: T, arrows: "auto", active: ["opus"], note: "Reserve Opus for work where the quality ceiling genuinely matters." },
          model: { row: 3 }
        },
        {
          kind: "Move",
          title: "Start at Sonnet, then move up or down",
          body: [
            "If quality is falling short for a complex task, upgrade to Opus.",
            "If speed and volume are the primary requirements and the task is structured, then consider Haiku."
          ],
          stage: {
            boxes: T,
            arrows: "auto",
            activeArrows: [["sonnet", "opus"]],
            active: ["sonnet"],
            tags: [
              { on: "sonnet", text: "starting point" },
              { on: "haiku", text: "speed and volume", hot: true }
            ],
            note: "Falling short? Upgrade to Opus. Structured and at volume? Consider Haiku."
          }
        },
        {
          kind: "Cost",
          title: "On metered plans, capability also costs more",
          body: [
            "On metered or usage-budgeted plans (including API access), the speed-versus-capability trade-off also becomes a per-call cost trade-off.",
            "A higher-capability tier such as Opus consumes more usage per call than Haiku or Sonnet."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "For most knowledge work, Sonnet handles the task well. Reserve Opus for work where the quality ceiling genuinely matters. Use Haiku where volume and speed are the primary requirements and the task has clear structure."
          },
          stage: {
            boxes: T,
            arrows: "auto",
            active: ["opus"],
            tags: [{ on: "opus", text: "more usage per call", hot: true }],
            note: "The selection logic does not change."
          }
        }
      ]
    });
    swapFlat(prose, viz, {
      start: /^(Haiku|Sonnet|Opus)( (Haiku|Sonnet|Opus))+$/,
      max: 1,
      after: /haiku, sonnet, opus/i
    });
  });

  /* ================= Course 04: Choosing the right Claude model ================= */

  /* 01 Choosing a Claude model: check inputs, then effort, then the model */
  VZ.register("claude-architect/04-choosing-the-right-claude-model/01-choosing-a-claude-model-for-knowledge-workers", function (prose) {
    function knobs(effort, model, modelSub) {
      return [
        { id: "inputs", label: "Prompt and files", sub: "check first" },
        { id: "effort", label: "Effort", sub: effort, tone: "green" },
        { id: "model", label: model, sub: modelSub, tone: "violet" }
      ];
    }
    var viz = VZ.lesson({
      title: "How to adjust: effort first, then the model",
      eyebrow: "When to adjust the model or effort",
      layout: "chain",
      model: {
        kind: "table",
        head: "Meet the four models (lit: the model you are on)",
        headers: ["Model", "Usage", "What it's for"],
        rows: [
          ["Fable", "Heaviest usage", "Ambitious, long-running work: your largest, most important projects"],
          ["Opus", "Heavy usage", "The strongest daily driver for complex coding and knowledge work"],
          ["Sonnet", "Moderate usage", "Most everyday work, like polished documents, slides, and spreadsheets"],
          ["Haiku", "Lightest usage", "Quick and repetitive workloads, like summaries and classification requests"]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Two settings: the model and its effort",
          body: [
            "Choosing a model sets how much capability you have to work with: the knowledge, reasoning and judgment Claude brings to your task.",
            "Effort is a signal of how hard you want that model to work."
          ],
          callout: {
            label: "Picture it",
            text: "A car: the model is the engine you picked, effort is how hard you press the pedal. Try the pedal before you swap the engine."
          },
          stage: {
            boxes: knobs("default", "Opus", "the default"),
            arrows: "auto",
            note: "Change one setting at a time, starting with effort, so you can tell what made the difference."
          }
        },
        {
          kind: "Start",
          title: "Start at the default and see what comes back",
          body: [
            "Claude Opus is the default model on Pro, Max, Ultra, and Team plans. For most coding and knowledge work, we recommend starting with Opus.",
            "Some plans and organizations start you on Sonnet. If that's your default, start there."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "The cost that matters more is the cost per task. A more capable model often finishes a difficult task in fewer turns, so it can cost less per task on long or hard work."
          },
          stage: {
            boxes: knobs("default", "Opus", "the default"),
            arrows: "auto",
            active: ["model"],
            tags: [{ on: "model", text: "start here", hot: true }],
            note: "If you're not sure which model to pick, start with Opus."
          },
          model: { row: 2 }
        },
        {
          kind: "Check",
          title: "First check your prompt and files",
          body: [
            "If a result isn't right, first check that your prompt and files gave Claude what it needed.",
            "From there, change one setting at a time, starting with effort."
          ],
          stage: {
            boxes: knobs("default", "Opus", "the default"),
            arrows: "auto",
            activeArrows: [["inputs", "effort"]],
            active: ["inputs"],
            note: "Did Claude have what it needed?"
          },
          model: { row: 2 }
        },
        {
          kind: "Misses the mark",
          title: "Missed instructions? Raise effort first",
          body: [
            "Raise effort if instructions get missed, or long work wraps up before it's finished.",
            "Raise it, and Claude thinks longer, makes more tool calls, and checks more of its work before answering."
          ],
          example: "Results that miss the mark look like:\n\u2022 missed instructions\n\u2022 unfinished work\n\u2022 quality below what you need",
          stage: {
            boxes: knobs("raised", "Opus", "the default"),
            arrows: "auto",
            active: ["effort"],
            note: "Watch whether Claude follows your instructions and attempts the task more thoroughly."
          },
          model: { row: 2 }
        },
        {
          kind: "Misses the mark",
          title: "Still short? Switch to a larger model",
          body: [
            "Switch to a larger model if Claude has all the pertinent context, you've raised effort, and the result still isn't at the quality you need.",
            "You can switch up to a larger model, like Opus or Fable."
          ],
          stage: {
            boxes: knobs("raised", "Fable", "larger model"),
            arrows: "auto",
            activeArrows: [["effort", "model"]],
            active: ["model"],
            note: "From Opus, up means Fable."
          },
          model: { row: 1 }
        },
        {
          kind: "More than you need",
          title: "Too much? Lower effort first",
          body: [
            "Lower effort if responses become more verbose without improving the quality, or the scope expands past what you asked for.",
            "Lower it, and Claude takes a quicker, more direct pass and comes back sooner."
          ],
          predict: {
            q: "You want to use less of your limit. Lower effort, or switch to a less capable model?",
            a: "Lower effort first. Switching to a less capable model changes both cost and capability. Lowering effort changes cost while keeping the model's judgment and reasoning intact."
          },
          stage: {
            boxes: knobs("lowered", "Opus", "the default"),
            arrows: "auto",
            active: ["effort"],
            note: "Longer waits, longer answers, or extra work you didn't request."
          },
          model: { row: 2 }
        },
        {
          kind: "More than you need",
          title: "Still want speed? Try a less capable model",
          body: [
            "Try a less capable model if results stay at the quality you need after you've lowered effort, and you still want quicker responses.",
            "Compare the results before you rely on it."
          ],
          example: "Try it on your own work: run one bounded task and one long one on Opus and on Sonnet, with the same prompt and files, in a new chat, at the default effort. No task in mind? Start with a report you've read yourself:\n\u201cSummarize the attached report in five bullet points, then flag the one claim in it you'd most want a second source for.\u201d",
          stage: {
            boxes: knobs("lowered", "Sonnet", "less capable model"),
            arrows: "auto",
            activeArrows: [["effort", "model"]],
            active: ["model"],
            note: "Haiku isn't as effective for complex work, and isn't recommended as a default."
          },
          model: { row: 3 }
        }
      ]
    });
    VZ.mountAfter(prose, /when to adjust the model or effort/i, viz, { fallbackTop: true });
  });
})();
