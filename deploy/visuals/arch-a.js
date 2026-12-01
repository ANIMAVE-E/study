/* Claude Architect, courses 01-04: live visuals built on the VZ engine (visuals/_lib.js).
   Every label and sentence below is taken from the lesson markdown. */
(function () {
  "use strict";

  /* ---------- small DOM helpers (this file only) ---------- */
  function kids(prose) { return Array.prototype.slice.call(prose.children); }
  function txt(e) { return (e.textContent || "").replace(/\s+/g, " ").trim(); }
  function isHead(e) { return /^H[1-6]$/.test(e.tagName); }
  function hide(e) { e.classList.add("viz-hidden"); }

  /* Find a start block among the prose's top-level children, optionally hide
     it and the flat blocks after it, and mount the viz. Returns false if the
     start block was not found (caller falls back).
     o: { start:RegExp, heading:bool, last:bool, keepStart:bool,
          stop:RegExp, stopHeading:bool, whileRe:RegExp, max:number } */
  function replaceBlock(prose, viz, o) {
    var list = kids(prose), si = -1, i, e;
    for (i = 0; i < list.length; i++) {
      e = list[i];
      if (o.heading && !isHead(e)) continue;
      if (o.start.test(txt(e))) { si = i; if (!o.last) break; }
    }
    if (si < 0) return false;
    var from = o.keepStart ? si + 1 : si, n = 0;
    for (i = from; i < list.length; i++) {
      e = list[i];
      if (i > si && o.stop && o.stop.test(txt(e)) && (!o.stopHeading || isHead(e))) break;
      if (o.whileRe && !o.whileRe.test(txt(e))) break;
      if (o.max && n >= o.max) break;
      hide(e); n++;
    }
    if (o.keepStart) list[si].insertAdjacentElement("afterend", viz);
    else list[si].parentNode.insertBefore(viz, list[si]);
    return true;
  }

  /* Insert the viz just before a heading (hides nothing). */
  function beforeHeading(prose, re, viz, fallbackRe) {
    var heads = prose.querySelectorAll("h1,h2,h3,h4,h5,h6"), anchor = null;
    for (var i = 0; i < heads.length; i++) if (re.test(txt(heads[i]))) anchor = heads[i];
    if (anchor) { anchor.parentNode.insertBefore(viz, anchor); return; }
    VZ.mountAfter(prose, fallbackRe || /./, viz, { fallbackTop: true });
  }

  function bullets(arr) { return arr.map(function (s) { return "\u2022 " + s; }).join("<br>"); }

  /* ================= Course 01: AI Capabilities and Limitations ================= */

  /* 03 How AI Gets Its Character: two training stages */
  VZ.register("claude-architect/01-ai-capabilities-and-limitations/03-how-ai-gets-its-character", function (prose) {
    var viz = VZ.steps({
      title: "How AI Gets Its Character",
      note: "Two training stages turn raw prediction into the helpful assistant you interact with \u2014 and each stage leaves fingerprints on its behavior.",
      steps: [
        { label: "Pretraining", body: "<strong>Stage 1.</strong> The model reads vast amounts of text and learns one thing: predict what comes next. It becomes a powerful document completer \u2014 but has no concept of helping you." },
        { label: "Fine-tuning", body: "<strong>Stage 2.</strong> Human preferences shape the document completer into an assistant \u2014 one that treats your input as a request, answers helpfully, and declines harmful asks.<br><br>" +
          "<strong>Fine-tuning uses human judgments</strong> about good responses, and those judgments leave fingerprints: a pull toward sycophancy, a default toward verbosity, occasional over-caution, and loose calibration between stated confidence and actual reliability." }
      ]
    });
    VZ.mountAfter(prose, /fingerprints they leave/i, viz, { hideFlat: true, fallbackTop: true });
  });

  /* Shared builder for the four property lessons: capability/limitation ends + enables / fails / features */
  function propertyViz(o) {
    return VZ.nodes({
      title: o.title,
      note: o.q + " <strong>Capability:</strong> " + o.cap + " <strong>Limitation:</strong> " + o.lim +
        "<br>How closely do you need to check the result? Trust it \u2192 Spot-check \u2192 Check details \u2192 Verify carefully \u2192 High risk",
      items: [
        { name: "What this enables", sub: "Capability", body: bullets(o.enables) },
        { name: "Where it characteristically fails", sub: "Limitation", body: bullets(o.fails) },
        { name: "Product features that push the edge out", sub: "Mitigation", body: bullets(o.features) }
      ]
    });
  }

  VZ.register("claude-architect/01-ai-capabilities-and-limitations/04-next-token-prediction", function (prose) {
    var viz = propertyViz({
      title: "Next Token Prediction", q: "Where do AI answers come from?",
      cap: "Well-worn paths: summarize, reformat, explain common concepts.",
      lim: "Novel territory, sparse patterns, \u201ctrue vs. sounds true\u201d.",
      enables: [
        "Fluent, natural-sounding text in virtually any style or format",
        "Rapid synthesis of ideas across distant fields",
        "Strong performance on tasks resembling what the model has seen before",
        "Coherent continuation of any thread (a story, an argument, a block of code)"],
      fails: [
        "<strong>Hallucination</strong>: the plausible continuation isn\u2019t always the true one",
        "<strong>Confabulation</strong>: fills gaps with plausible material rather than flagging them",
        "<strong>Inconsistency</strong>: sampling means the same prompt can yield different outputs",
        "<strong>Misplaced confidence</strong>: smooth prose can wrap a guess"],
      features: [
        "<strong>Citations &amp; source grounding</strong>: trace what\u2019s backed vs. generated",
        "<strong>Uncertainty signaling</strong>: the model flags its own shakiness",
        "<strong>Constrained generation / skills</strong>: narrow the space where fabrication sneaks in"]
    });
    if (!replaceBlock(prose, viz, { start: /^Autocomplete at scale/i, heading: true, keepStart: true, stop: /^Key takeaways/i, stopHeading: true }))
      VZ.mountAfter(prose, /autocomplete at scale/i, viz, { fallbackTop: true });
  });

  VZ.register("claude-architect/01-ai-capabilities-and-limitations/06-knowledge", function (prose) {
    var viz = propertyViz({
      title: "Knowledge", q: "What does AI actually know?",
      cap: "Frequent, recent-in-training, consistent: mainstream topics, popular languages.",
      lim: "Rare, post-cutoff, niche, local, or contested topics.",
      enables: [
        "Extraordinarily broad general knowledge",
        "Deep competence in well-represented domains",
        "Connections across fields (embeddings: related concepts cluster together)"],
      fails: [
        "<strong>Knowledge cutoff</strong>: nothing after training ended is there",
        "<strong>Staleness</strong>: true-at-training-time isn\u2019t true-now",
        "<strong>Uneven coverage</strong>: niche domains and local knowledge suffer",
        "<strong>Inherited bias</strong>: defaults reflect the training data\u2019s blind spots",
        "<strong>Source amnesia</strong>: \u201cI read this somewhere\u201d isn\u2019t a citation"],
      features: [
        "<strong>Web search</strong>: works around the cutoff for time-sensitive questions",
        "<strong>Retrieval (RAG) / MCPs</strong>: draw on material never trained on",
        "<strong>Tool use</strong>: call out to real calculators, databases, APIs",
        "<strong>Explicit cutoff disclosure</strong>: you know what to double-check"]
    });
    if (!replaceBlock(prose, viz, { start: /^What the model read/i, heading: true, keepStart: true, stop: /^Key takeaways/i, stopHeading: true }))
      VZ.mountAfter(prose, /what the model read/i, viz, { fallbackTop: true });
  });

  VZ.register("claude-architect/01-ai-capabilities-and-limitations/08-working-memory", function (prose) {
    var viz = propertyViz({
      title: "Working Memory", q: "What is the AI paying attention to right now?",
      cap: "Material fits comfortably, session is current, you supply relevant context.",
      lim: "Very long docs/conversations, expecting cross-session continuity (the cliff).",
      enables: [
        "Rapid in-session adaptation (style guides, samples apply immediately)",
        "Works with <em>your</em> material: your docs, your constraints",
        "Precision through specificity. Context is leverage."],
      fails: [
        "<strong>Hard length limits</strong>: silent truncation when exceeded",
        "<strong>Lost in the middle</strong>: attention isn\u2019t uniform across the window",
        "<strong>No persistent memory by default</strong>: each session starts from zero",
        "<strong>No learning from you</strong>: corrections don\u2019t change the model, only the context"],
      features: [
        "<strong>Memory</strong>: persists facts across sessions",
        "<strong>Compaction / summarization</strong>: condenses old turns to free room",
        "<strong>Projects / workspaces</strong>: standing docs reliably in context",
        "<strong>Skills</strong>: minimize context use until needed",
        "<strong>Larger context windows</strong>: push the cliff further out"]
    });
    if (!replaceBlock(prose, viz, { start: /^The context window/i, heading: true, keepStart: true, stop: /^Key takeaways/i, stopHeading: true }))
      VZ.mountAfter(prose, /the context window/i, viz, { fallbackTop: true });
  });

  VZ.register("claude-architect/01-ai-capabilities-and-limitations/10-steerability", function (prose) {
    var viz = propertyViz({
      title: "Steerability", q: "How much am I in control?",
      cap: "Short, concrete, verifiable instructions (\u201crespond as a table,\u201d \u201cunder 100 words\u201d).",
      lim: "Long reasoning chains, abstract asks, native precision.",
      enables: [
        "Precise control over format, style, length, and tone",
        "Role-setting: adopt a persona or expertise framing and hold it",
        "Multi-step task execution following a clear process",
        "Iterative refinement (\u201cmake it shorter,\u201d \u201cmore specific here\u201d)"],
      fails: [
        "<strong>Reasoning drift</strong>: small errors compound over long chains",
        "<strong>Letter over spirit</strong>: instruction satisfied literally, intent missed",
        "<strong>Prompt injection</strong>: unwanted/unsafe instructions in documents can be followed too"],
      features: [
        "<strong>System prompts / custom instructions</strong>: standing directions that don\u2019t dilute",
        "<strong>Code execution</strong>: offload math to an actual interpreter",
        "<strong>Visible reasoning</strong>: catch drift at step two, not the final answer",
        "<strong>Structured output modes</strong>: cut down on letter-over-spirit wandering"]
    });
    if (!replaceBlock(prose, viz, { start: /^How much are you actually in control/i, heading: true, keepStart: true, stop: /^Key takeaways/i, stopHeading: true }))
      VZ.mountAfter(prose, /how much are you actually in control/i, viz, { fallbackTop: true });
  });

  /* 12 When Properties Collide: four properties, diagnostic pairs */
  VZ.register("claude-architect/01-ai-capabilities-and-limitations/12-when-properties-collide", function (prose) {
    var pairA = "<strong>Diagnostic pair:</strong> Next Token Prediction + Knowledge (hallucinated specifics)",
        pairB = "<strong>Diagnostic pair:</strong> Working Memory + Steerability (long-conversation drift)";
    var viz = VZ.nodes({
      title: "When Properties Collide",
      note: "Most real-world AI failures are two properties meeting at the same time. Naming the properties at play points you straight to the fix: verify specifics, re-supply context, offload to code execution, or invite pushback.",
      items: [
        { name: "Next Token Prediction", sub: "Generates what sounds right", body: pairA },
        { name: "Knowledge", sub: "Knows what it was trained on", body: pairA },
        { name: "Working Memory", sub: "Attends to what\u2019s nearby", body: pairB },
        { name: "Steerability", sub: "Follows the loudest instruction", body: pairB }
      ]
    });
    if (!replaceBlock(prose, viz, { start: /^Two properties meeting/i, heading: true, keepStart: true, stop: /^Key takeaways/i, stopHeading: true }))
      VZ.mountAfter(prose, /two properties meeting/i, viz, { fallbackTop: true });
  });

  /* 13 Next Steps: the four-property framework recapped */
  VZ.register("claude-architect/01-ai-capabilities-and-limitations/13-next-steps", function (prose) {
    var viz = VZ.spectrum({
      title: "AI Capabilities & Limitations Framework",
      note: "Four properties that shape what AI can and can\u2019t do for you. Each sits on a spectrum \u2014 the further right, the more you should verify and compensate.",
      left: "Capability", right: "Limitation", rightTag: "verify & compensate",
      hint: "Drag a marker, or focus it and use \u2190 \u2192.",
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
    if (!replaceBlock(prose, viz, { start: /^A small model of the machine/i, heading: true, keepStart: true, stop: /^Key takeaways/i, stopHeading: true }))
      VZ.mountAfter(prose, /small model of the machine/i, viz, { hideFlat: true, fallbackTop: true });
  });

  /* ================= Course 02: AI Fluency for Builders ================= */

  /* 02 The 4D Framework: four competencies in two loops */
  VZ.register("claude-architect/02-ai-fluency-for-builders/02-the-4d-framework", function (prose) {
    var outer = "<br><br><em>The outer loop (Delegation and Diligence) guides bigger decisions about when and how to use AI.</em>",
        inner = "<br><br><em>The inner loop (Description and Discernment) guides daily AI interactions.</em>";
    var viz = VZ.nodes({
      title: "The 4D Framework for AI Fluency",
      note: "Delegation, Description, Discernment, and Diligence \u2014 and how each competency applies to your daily work.",
      items: [
        { name: "Delegation", sub: "Outer loop", body: "Delegation means deciding what AI handles and what stays with you." + outer },
        { name: "Description", sub: "Inner loop", body: "Description means communicating clearly what you need and how you want AI to approach it." + inner },
        { name: "Discernment", sub: "Inner loop", body: "Discernment means evaluating what AI gives back before acting on it." + inner },
        { name: "Diligence", sub: "Outer loop", body: "Diligence means owning the final result fully, regardless of AI\u2019s role." + outer }
      ]
    });
    beforeHeading(prose, /^Key takeaways/i, viz, /4D Framework/i);
  });

  /* 04 Delegation & the builder's toolkit: six capabilities, where AI fits */
  VZ.register("claude-architect/02-ai-fluency-for-builders/04-delegation-the-builder-s-toolkit", function (prose) {
    var viz = VZ.steps({
      title: "The Builder\u2019s Toolkit",
      note: "Click any capability to see where AI fits in your build process.",
      steps: [
        { label: "Empathy", body: "<strong>AI weak.</strong> Understanding who you\u2019re building for. AI can surface data and personas \u2014 it can\u2019t feel the gap." },
        { label: "Design", body: "<strong>AI moderate.</strong> Translating user needs into an experience worth having. AI generates patterns quickly; you bring taste and context." },
        { label: "Architecture", body: "<strong>AI moderate.</strong> Structuring a system that holds up under real conditions. AI knows common patterns; your constraints are yours to specify." },
        { label: "Implementation", body: "<strong>AI strong.</strong> Write, debug, and iterate on code. This is where AI genuinely excels \u2014 delegate freely here." },
        { label: "Judgment", body: "<strong>AI weak.</strong> Deciding what\u2019s right, good enough, and worth shipping. AI can list options; it can\u2019t own the call." },
        { label: "Shipping", body: "<strong>AI moderate.</strong> Getting it in front of users and iterating. AI automates steps; responsibility is yours." }
      ]
    });
    if (!replaceBlock(prose, viz, { start: /^The Builder.{0,3}s Toolkit/i, stop: /^Key takeaways/i, stopHeading: true }))
      VZ.mountAfter(prose, /toolkit/i, viz, { fallbackTop: true });
  });

  /* 05 Description Chain */
  VZ.register("claude-architect/02-ai-fluency-for-builders/05-description-building-great-things", function (prose) {
    var viz = VZ.steps({
      title: "The Description Chain",
      note: "The path from a messy human need to a precise instruction AI can act on, with the builder as the translator at every step. Every step involves judgment calls the previous phase did not make for you.",
      steps: [
        { label: "User voice", body: "The Description Chain connects user voice to requirement to technical spec to AI instruction.<br><br><strong>The builder is the translator at every step.</strong> AI cannot hear what the user did not say." },
        { label: "Requirement", body: "One paragraph. Take the user need from your problem brief and scope it into something measurable. Every adjective should be a decision you can defend." },
        { label: "Technical spec", body: "Half a page. Describe what gets built and how it\u2019s structured. Name the pieces. Name how they talk to each other." },
        { label: "AI instruction", body: "Write the instructions that turn your spec into working code. Include your constraints, your stack choices, and your tests.<br><br>Prompt engineering is only one link." },
        { label: "Tests", body: "<strong>Tests are the most precise form of description.</strong> A passing test with an unhappy user means you described the wrong intent.<br><br>Code that works but the product doesn\u2019t is a description failure. Find which link broke upstream." }
      ]
    });
    beforeHeading(prose, /^Key takeaways/i, viz, /Describing what users need/i);
  });

  /* 06 Five lenses of discernment */
  VZ.register("claude-architect/02-ai-fluency-for-builders/06-discernment-for-code", function (prose) {
    function lens(n, name, q, ok, fail) {
      return { label: name, body: "<strong>Lens " + n + ": " + q + "</strong><br>" + ok + "<br><br><strong>Common AI failure</strong><br>" + fail };
    }
    var viz = VZ.steps({
      title: "The Five Lenses of Discernment",
      note: "Lens 1 is easy to test \u2014 run it and see. By Lens 5, you\u2019re making judgment calls AI can\u2019t make for you.",
      steps: [
        lens(1, "Functional Integrity", "Does it work?", "Produces correct output for real inputs, not just test data", "Code that passes unit tests but breaks on real data the prompt never covered"),
        lens(2, "Production Readiness", "Does it work well?", "Handles concurrent users without race conditions", "Smooth in dev, broken under load or behind a real infrastructure stack"),
        lens(3, "Problem Fit", "Is it the right thing?", "Solves the user\u2019s actual need, not just the literal spec you wrote", "Technically complete feature that addresses the prompt but misses the underlying need"),
        lens(4, "Experience Quality", "Is it good?", "Users can complete the core task without help or instruction", "Generic UI patterns that technically work but feel uninvested \u2014 confused or frustrated users"),
        lens(5, "Responsible Impact", "Is it responsible?", "Transparent about AI\u2019s role \u2014 doesn\u2019t present generated content as verified fact", "AI-generated content presented as authoritative, or a demographic left out by default")
      ]
    });
    if (!replaceBlock(prose, viz, { start: /^The Five Lenses of Discernment/i, stop: /^Key takeaways/i, stopHeading: true }))
      VZ.mountAfter(prose, /discernment for code/i, viz, { fallbackTop: true });
  });

  /* 07 Four UX principles */
  VZ.register("claude-architect/02-ai-fluency-for-builders/07-discernment-for-user-experience", function (prose) {
    var viz = VZ.nodes({
      title: "UX Lab: Apply the four principles",
      note: "Common UX problems AI generates by default, one set per principle.",
      items: [
        { name: "Clarity", sub: "Principle 1 of 4",
          body: "Every element should instantly communicate its purpose. Users shouldn\u2019t have to guess what a button does or what a field means.<br><br>" + bullets([
            "No destination label \u2014 users can\u2019t tell where \u201cback\u201d goes",
            "Generic title \u2014 what screen is this?",
            "Unexplained icon \u2014 what does this open?",
            "No currency symbol \u2014 is this dollars?",
            "Vague action \u2014 submit what? For how much?"]) },
        { name: "Hierarchy", sub: "Principle 2 of 4",
          body: "Visual weight should match information priority. The most important thing should look the most important.<br><br>" + bullets([
            "Most critical info buried in a flat list \u2014 nothing stands out",
            "Same size as the order number \u2014 hard to find fast"]) },
        { name: "Accessibility", sub: "Principle 3 of 4",
          body: "About 1 in 5 people has a disability \u2014 visual, cognitive, or neurological. AI generates for the median user. Small text, color-only signals, and jargon quietly exclude everyone else.<br><br>" + bullets([
            "Color only \u2014 no text label. Colorblind users cannot tell if this means confirmed or failed.",
            "9px header text \u2014 unreadable for low vision users without screen magnification."]) },
        { name: "Feedback", sub: "Principle 4 of 4",
          body: "When something breaks, users need to know what happened, what to do next, and how to get help. A raw error code answers none of those questions.<br><br>" + bullets([
            "No explanation \u2014 users don\u2019t know if their order went through, failed, or is still pending.",
            "\u201c503 Service Unavailable\u201d is a server code. It means nothing to a user trying to order lunch."]) }
      ]
    });
    if (!replaceBlock(prose, viz, { start: /^UX Lab/i, stop: /^Key takeaways/i, stopHeading: true }))
      VZ.mountAfter(prose, /discernment for user experience/i, viz, { fallbackTop: true });
  });

  /* ================= Course 03: Claude Platform and Model Foundations ================= */

  /* 01 Overview: four decisions */
  VZ.register("claude-architect/03-claude-platform-and-model-foundations/01-overview", function (prose) {
    var viz = VZ.nodes({
      title: "What this module covers",
      note: "Four decisions determine the quality ceiling for every Claude session: entry point, capability layer, model, and context management. These four decisions determine whether sessions build on prior work or require constant re-setup.",
      items: [
        { name: "Entry point", sub: "Decision 1", body: "Select the appropriate Claude entry point and feature set for a given professional task." },
        { name: "Capability layer", sub: "Decision 2", body: "Which capability features to activate." },
        { name: "Model", sub: "Decision 3", body: "Differentiate Haiku, Sonnet, and Opus by capability characteristics and task fit. Match model selection to task requirements, including quality, speed, and volume trade-offs." },
        { name: "Context management", sub: "Decision 4", body: "Manage context limitations and use memory features to maintain continuity across sessions." }
      ]
    });
    if (!replaceBlock(prose, viz, { start: /^What this module covers/i, stop: /^Disclaimer/i, max: 2 }))
      VZ.mountAfter(prose, /by the end of this module/i, viz, { fallbackTop: true });
  });

  /* 02 Five behavioral properties */
  VZ.register("claude-architect/03-claude-platform-and-model-foundations/02-what-to-expect-from-generative-ai", function (prose) {
    var viz = VZ.nodes({
      title: "Five behavioral properties",
      note: "Five behavioral properties apply to Claude regardless of which feature you use. Click each to read the property.",
      items: [
        { name: "Responses vary", sub: "Property 1",
          body: "Ask Claude the same question twice and you will get two different answers. Both may be useful, but neither should be viewed as the \u201cone correct response.\u201d This is how generative AI works: outputs are produced using probability, as opposed to retrieved from a fixed database. Plan for variation in any workflow that depends on consistent outputs and build review into the process." },
        { name: "Confident tone is not a signal of accuracy", sub: "Property 2",
          body: "Claude writes with consistent fluency regardless of whether the answer is actually correct. A fabricated statistic reads with the same assurance as a verified one. Module 3 builds verification habits; without them, fluency signals nothing about accuracy." },
        { name: "Context is a budget", sub: "Property 3",
          body: "Every Claude conversation holds a working-memory limit. As a conversation approaches its limit, claude.ai automatically summarizes earlier messages so the session can continue (on paid plans with Code Execution enabled). Summaries compress detail, which is why instructions followed at the start of a two-hour session can lose force by the end. Lesson 6 covers the strategies for managing this: when to restart, when to summarize, when to persist." },
        { name: "Knowledge has a training boundary", sub: "Property 4",
          body: "Claude\u2019s training data has a cutoff date. Information after that date is outside Claude\u2019s reliable knowledge unless you connect a current source, turn on web search in chat, or use Research. This affects recent events, current regulations, and up-to-date market data. When relevance matters, verify or connect a source." },
        { name: "Configured procedures still produce varied outputs", sub: "Property 5",
          body: "A Skill set up to run the same procedure every time reduces output variance but does not eliminate it. Even a well-configured workflow produces different outputs each time it\u2019s run. Review stays in your workflow regardless of how carefully a Skill is built. Although configuration reduces variation, it does not remove the need to check the output." }
      ]
    });
    if (!replaceBlock(prose, viz, { start: /^Flip each card/i, stop: /^(Sources|Disclaimer)/i }))
      VZ.mountAfter(prose, /what to expect from generative ai/i, viz, { fallbackTop: true });
  });

  /* 03 Entry points */
  VZ.register("claude-architect/03-claude-platform-and-model-foundations/03-chat-projects-artifacts-research", function (prose) {
    var viz = VZ.nodes({
      title: "Chat, Projects, Artifacts, Research",
      note: "Four distinct working entry points. Choosing the right one before starting work determines how efficiently the session runs and whether the context you build today carries forward to tomorrow.",
      items: [
        { name: "Chat", sub: "One-off question or quick task, no plan to reuse",
          body: "Chat is the default entry point, an unstructured conversation. Use Chat for one-off questions, quick drafts, exploratory prompting, and tasks you will not repeat." },
        { name: "Projects", sub: "Recurring work with stable context requirements",
          body: "Projects are persistent workspaces. A Project holds three things:<br>" + bullets([
            "<strong>Standing instructions</strong>",
            "<strong>Knowledge base</strong>",
            "<strong>Conversation history</strong>"]) + "<br><br>The task recurs, the background context is stable, and the output format is consistent. If any two of those conditions hold, a Project saves more time than it costs to build." },
        { name: "Artifacts", sub: "Output is a deliverable the recipient will open and read",
          body: "Artifacts are the right output format when the result is a deliverable rather than a conversational reply. Use Artifacts for draft documents, data tables, formatted reports, and code." },
        { name: "Research", sub: "Requires deep multi-source investigation or synthesis",
          body: "Research enables deep multi-source synthesis (available on paid plans). Use Research when the task needs deep investigation across a range of sources, or synthesis of current information beyond a quick lookup." }
      ]
    });
    var tabs = /^(Chat|Projects|Artifacts|Research)(\s+(Chat|Projects|Artifacts|Research))*$/;
    if (!replaceBlock(prose, viz, { start: tabs, whileRe: tabs }))
      VZ.mountAfter(prose, /chat, projects, artifacts, research/i, viz, { fallbackTop: true });
  });

  /* 04 Worked comparison */
  VZ.register("claude-architect/03-claude-platform-and-model-foundations/04-a-worked-comparison", function (prose) {
    var viz = VZ.nodes({
      title: "A worked comparison",
      note: "The report quality is the same, but the entry-point decision eliminated the weekly setup tax.",
      items: [
        { name: "Wrong entry point", sub: "the same setup, every week",
          body: "A project coordinator drafts weekly team status reports. Every Monday she opens a new Chat and types the same opener: the project name, the team structure, the stakeholder list, the report format requirements, and the previous week\u2019s open items. Claude produces a good report, but the session takes 40 minutes, about 12 of which are context-loading." },
        { name: "Right entry point", sub: "set up once, benefit every session",
          body: "She builds a Project. The project background, team structure, and stakeholder list go into the knowledge base. The report format and standing instructions about escalation thresholds go into the Project instructions. On Monday, she opens the Project and pastes the week\u2019s updates. The context is already there, so the session takes 25 minutes." }
      ]
    });
    if (!replaceBlock(prose, viz, { start: /^Wrong entry point/i, stop: /^The test for whether/i, stopHeading: true }))
      VZ.prepend(prose, viz);
  });

  /* 05 Four-layer model */
  VZ.register("claude-architect/03-claude-platform-and-model-foundations/05-skills-and-code-execution", function (prose) {
    var viz = VZ.nodes({
      title: "The four-layer model",
      note: "Entry points determine where you work. The capability layer determines what Claude can do within that entry point.",
      items: [
        { name: "Projects carry context", sub: "Layer", body: "What background knowledge and standing instructions apply to this workstream." },
        { name: "Skills define procedures", sub: "Layer", body: "How a specific task should be executed, consistently, every time." },
        { name: "Code Execution verifies computations", sub: "Layer", body: "When the result must be correct, not merely plausible." },
        { name: "Memory persists continuity", sub: "Layer", body: "Relevant facts carry forward across sessions without re-entry." }
      ]
    });
    if (!replaceBlock(prose, viz, { start: /^Layer/i, stop: /^The layers are independent/i }))
      VZ.mountAfter(prose, /four-layer model/i, viz, { fallbackTop: true });
  });

  /* 09 Haiku, Sonnet, Opus */
  VZ.register("claude-architect/03-claude-platform-and-model-foundations/09-haiku-sonnet-opus", function (prose) {
    var viz = VZ.nodes({
      title: "Haiku, Sonnet, Opus",
      note: "Different model tiers in the Claude family span a range from efficient-and-fast to thorough-and-capable. Matching the tier to the task avoids both over-engineering routine work and under-resourcing high-stakes analysis.",
      items: [
        { name: "Haiku", sub: "Routine, structured extraction or classification at volume",
          body: "The fastest and most efficient model in the Claude family. It handles structured tasks well: classification, extraction, formatting, straightforward summarization, and high-volume routine work where speed matters and the cost of an imperfect output is low." },
        { name: "Sonnet", sub: "Most professional drafting, synthesis, and analysis",
          body: "The balanced tier. It handles the full range of professional tasks with strong quality across task types: drafting, synthesis, analysis, research assistance, and document review. For most knowledge-worker work, Sonnet is the right starting point." },
        { name: "Opus", sub: "Complex judgment, high-stakes output, ambiguous or multi-layered inputs",
          body: "Use it for tasks that require nuanced judgment, complex multi-step reasoning, ambiguous inputs that require interpretation, or any work where quality outranks speed. Client-facing deliverables, complex document analysis, strategic planning, and high-stakes synthesis across multiple sources are typical Opus candidates." }
      ]
    });
    var tabs = /^(Haiku|Sonnet|Opus)(\s+(Haiku|Sonnet|Opus))*$/;
    if (!replaceBlock(prose, viz, { start: tabs, whileRe: tabs }))
      VZ.mountAfter(prose, /haiku, sonnet, opus/i, viz, { fallbackTop: true });
  });

  /* 10 Three responses when context degrades */
  VZ.register("claude-architect/03-claude-platform-and-model-foundations/10-context-limits-conversation-hygiene-memory-management", function (prose) {
    var viz = VZ.steps({
      title: "Three responses when context degrades",
      note: "Signs a conversation needs intervention: Claude stops following instructions it followed correctly earlier in the same session; responses address only the most recent exchange without reference to earlier decisions or context.",
      steps: [
        { label: "Restart", body: "Start a new conversation. The Project\u2019s standing instructions and knowledge base carry forward automatically. The conversation thread does not. Restarting is the right call when the current session has drifted beyond recovery, or when you are beginning a genuinely new task within the same workstream." },
        { label: "Summarize", body: "Before starting a new conversation, ask Claude to produce a summary of the current state: decisions made, work in progress, and open questions. Paste that summary at the start of the new conversation as context. This preserves thread continuity without carrying a degraded context window into the next session." },
        { label: "Persist", body: "For information that should be available across all future sessions, save it to Memory or update the Project knowledge base. Saving the right information at the right moment is more efficient than re-entering it repeatedly. A well-maintained Project with current knowledge base entries reduces the impact of individual session context limits." }
      ]
    });
    if (!replaceBlock(prose, viz, { start: /^Three responses when context degrades/i, heading: true, max: 1 }))
      VZ.mountAfter(prose, /three responses/i, viz, { fallbackTop: true });
  });

  /* ================= Course 04: Choosing the right Claude model ================= */

  VZ.register("claude-architect/04-choosing-the-right-claude-model/01-choosing-a-claude-model-for-knowledge-workers", function (prose) {
    var viz = VZ.steps({
      title: "How to adjust",
      note: "Start at the default, and see what comes back. Change one setting at a time, starting with effort, so you can tell what made the difference.",
      steps: [
        { label: "Start at the default", body: "Start at the default, and see what comes back. <strong>Claude Opus is the default model</strong> on Pro, Max, Ultra, and Team plans. For most coding and knowledge work, we recommend starting with Opus.<br><br>Some plans and organizations start you on Sonnet. If that\u2019s your default, start there. The same approach applies: raise effort first, then switch to a more capable model if the result still falls short." },
        { label: "Check your inputs", body: "If a result isn\u2019t right, first check that your prompt and files gave Claude what it needed." },
        { label: "Adjust effort first", body: "<strong>When the result misses the mark:</strong> Raise effort if instructions get missed, or long work wraps up before it\u2019s finished. Watch whether Claude follows your instructions and attempts the task more thoroughly.<br><br>" +
          "<strong>When you\u2019re getting more than you need:</strong> Lower effort if responses become more verbose without improving the quality, or the scope expands past what you asked for. Then see if these problems are fixed." },
        { label: "Then adjust the model", body: "<strong>Switch to a larger model</strong> if Claude has all the pertinent context, you\u2019ve raised effort, and the result still isn\u2019t at the quality you need.<br><br>" +
          "<strong>Try a less capable model</strong> if results stay at the quality you need after you\u2019ve lowered effort, and you still want quicker responses. Compare the results before you rely on it." }
      ]
    });
    if (!replaceBlock(prose, viz, { start: /^How to adjust/i, heading: true, keepStart: true, stop: /^How these settings affect/i, stopHeading: true }))
      VZ.mountAfter(prose, /how to adjust/i, viz, { fallbackTop: true });
  });
})();
