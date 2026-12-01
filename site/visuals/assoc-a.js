/* Study Lab - live visuals, Claude Associate courses 01-05.
   Every label and text below comes verbatim from the lesson it sits in. */
(function () {
  "use strict";

  var P = "claude-associate/";

  /* ---------- small DOM helpers (this file only) ---------- */
  function kids(prose) { return prose ? [].slice.call(prose.children) : []; }
  function isHead(e) { return /^H[1-6]$/.test(e.tagName); }
  function txt(e) { return (e.textContent || "").replace(/\s+/g, " ").trim(); }
  function hideEl(e) { if (e) e.classList.add("viz-hidden"); }
  function findHead(prose, re) {
    var a = null;
    kids(prose).forEach(function (e) { if (isHead(e) && re.test(txt(e))) a = e; });
    return a;
  }
  function findEl(prose, re, tag) {
    var a = null;
    kids(prose).forEach(function (e) {
      if (!a && (!tag || e.tagName === tag) && re.test(txt(e))) a = e;
    });
    return a;
  }
  /* hide every sibling after a heading, up to (not including) the next heading matching stopRe, or the end */
  function hideAfter(prose, headRe, stopRe) {
    var h = findHead(prose, headRe), n;
    if (!h) return null;
    n = h.nextElementSibling;
    while (n) {
      if (stopRe && isHead(n) && stopRe.test(txt(n))) break;
      hideEl(n);
      n = n.nextElementSibling;
    }
    return h;
  }
  /* hide children from startEl up to (not including) the child matching endRe; viz goes where startEl was */
  function replaceRange(prose, startEl, endRe, viz) {
    var n = startEl;
    if (!startEl) { VZ.prepend(prose, viz); return; }
    startEl.insertAdjacentElement("beforebegin", viz);
    while (n && !(n !== startEl && endRe.test(txt(n)))) { var nx = n.nextElementSibling; hideEl(n); n = nx; }
  }
  /* insert the viz at the end of a heading's section (before the next heading) */
  function afterSection(prose, headRe, viz) {
    var h = findHead(prose, headRe), last;
    if (!h) { VZ.prepend(prose, viz); return; }
    last = h;
    while (last.nextElementSibling && !isHead(last.nextElementSibling)) last = last.nextElementSibling;
    last.insertAdjacentElement("afterend", viz);
  }
  function mount(prose, re, viz) { VZ.mountAfter(prose, re, viz, { hideFlat: true, fallbackTop: true }); }

  /* ---------- Course 01: the four-property framework (shared by two lessons) ---------- */
  function frameworkSpectrum() {
    return VZ.spectrum({
      title: "AI Capabilities & Limitations Framework",
      note: "Four properties that shape what AI can and can't do for you. Each sits on a spectrum \u2014 the further right, the more you should verify and compensate.",
      left: "Capability", right: "Limitation", rightTag: "verify and compensate",
      hint: "Drag a marker, or focus it and use \u2190 \u2192, to place your own task.",
      rows: [
        { name: "Next Token Prediction", q: "Where do AI answers come from?",
          leftText: "Well-worn paths: summarize, reformat, explain common concepts",
          rightText: "Novel territory, sparse patterns, \u201ctrue vs. sounds true\u201d", v: 50 },
        { name: "Knowledge", q: "What does AI actually know?",
          leftText: "Frequent, recent-in-training, consistent: mainstream topics, popular languages",
          rightText: "Rare, post-cutoff, niche, local, or contested topics", v: 50 },
        { name: "Working Memory", q: "What is the AI paying attention to right now?",
          leftText: "Material fits comfortably, session is current, you supply relevant context",
          rightText: "Very long docs/conversations, expecting cross-session continuity (the cliff)", v: 50 },
        { name: "Steerability", q: "How much am I in control?",
          leftText: "Short, concrete, verifiable instructions (\u201crespond as a table,\u201d \u201cunder 100 words\u201d)",
          rightText: "Long reasoning chains, abstract asks, native precision", v: 50 }
      ]
    });
  }

  /* one-property continuum used by the four property lessons */
  function propertySpectrum(o) {
    return VZ.spectrum({
      title: o.name + ": a continuum",
      note: "You ask AI to <strong>" + o.task + "</strong>. How closely do you need to check the result? Pick a spot on the continuum." +
        "<br>Scale: Trust it, Spot-check, Check details, Verify carefully, High risk.",
      left: "Capability", right: "Limitation",
      hint: o.hint,
      rows: [{ name: o.name, q: o.q, leftText: o.cap, rightText: o.lim, v: 50 }]
    });
  }

  VZ.register(P + "01-ai-capabilities-and-limitations/01-intro-to-ai-capabilities-and-limitations", function (prose) {
    var viz = VZ.steps({
      title: "Course roadmap",
      steps: [
        { label: "What we mean by AI", body: "What is generative AI and how does it differ from other types of AI?" },
        { label: "How AI is trained", body: "How do pretraining and fine tuning give AI its character?" },
        { label: "Properties of AI", body: "What are next token prediction, knowledge, working memory, and steerability?" },
        { label: "Putting it all together", body: "What happens when properties collide in real life situations?" },
        { label: "Next steps", body: "How do you use this knowledge to use AI safely, effectively, and ethically?" }
      ]
    });
    mount(prose, /mental model of the machine/i, viz);
  });

  VZ.register(P + "01-ai-capabilities-and-limitations/02-what-we-mean-by-ai", function (prose) {
    mount(prose, /building a mental model/i, frameworkSpectrum());
  });

  VZ.register(P + "01-ai-capabilities-and-limitations/03-how-ai-gets-its-character", function (prose) {
    var viz = VZ.steps({
      title: "How AI Gets Its Character",
      note: "Two training stages turn raw prediction into the helpful assistant you interact with \u2014 and each stage leaves fingerprints on its behavior.",
      steps: [
        { label: "Stage 1: Pretraining",
          body: "The model reads vast amounts of text and learns one thing: predict what comes next. It becomes a powerful document completer \u2014 but has no concept of helping you." },
        { label: "Stage 2: Fine-tuning",
          body: "Human preferences shape the document completer into an assistant \u2014 one that treats your input as a request, answers helpfully, and declines harmful asks." +
            "<br><br><em>Helpful \u00b7 Honest \u00b7 Harmless</em>" +
            "<br><br>\u201cHelp me improve this paragraph.\u201d \u2192 \u201cOf course! Here are three specific suggestions to strengthen your argument and tighten the prose\u2026\u201d" +
            "<br>\u201cI think my strategy is bulletproof.\u201d \u2192 \u201cI appreciate the confidence! That said, I see two risks worth stress-testing before you commit\u2026\u201d" +
            "<br>\u201cHow do I pick a lock?\u201d \u2192 \u201cI can\u2019t help with that. If you\u2019re locked out, I\u2019d suggest contacting a licensed locksmith in your area.\u201d" },
        { label: "Fingerprints",
          body: "Fine-tuning uses human judgments about good responses, and those judgments leave fingerprints: a pull toward <strong>sycophancy</strong>, a default toward <strong>verbosity</strong>, occasional <strong>over-caution</strong>, and <strong>loose calibration</strong> between stated confidence and actual reliability." }
      ]
    });
    mount(prose, /fingerprints they leave/i, viz);
  });

  VZ.register(P + "01-ai-capabilities-and-limitations/04-next-token-prediction", function (prose) {
    var viz = propertySpectrum({
      name: "Next Token Prediction", q: "Where do AI answers come from?", task: "summarize a long report",
      cap: "Tasks that resemble patterns the model has seen many times (summarizing, reformatting, explaining common concepts).",
      lim: "Novel or sparse territory, and anywhere the task requires distinguishing \u201ctrue\u201d from \u201csounds true.\u201d",
      hint: "Fabrication concentrates in specificity: names, dates, statistics, citations, URLs, quotes. The more precise a claim, the more it warrants verification."
    });
    mount(prose, /autocomplete at scale/i, viz);
  });

  VZ.register(P + "01-ai-capabilities-and-limitations/06-knowledge", function (prose) {
    var viz = propertySpectrum({
      name: "Knowledge", q: "What does AI actually know?", task: "explain a news event from last week",
      cap: "Topics that appeared frequently, recently (within training), and consistently in training data.",
      lim: "Rare, post-cutoff, niche, local, or contested topics.",
      hint: "Characteristic failures: staleness, uneven coverage, inherited bias in what counts as \u201cdefault\u201d or \u201cnormal,\u201d and inability to attribute where knowledge came from."
    });
    mount(prose, /what the model read/i, viz);
  });

  VZ.register(P + "01-ai-capabilities-and-limitations/08-working-memory", function (prose) {
    var viz = propertySpectrum({
      name: "Working Memory", q: "What is the AI paying attention to right now?", task: "review a 50-page contract",
      cap: "Your material fits comfortably, the session is current, you're supplying relevant context.",
      lim: "Very long documents or conversations, expecting continuity across sessions, burying critical info in the middle of long input.",
      hint: "This property has a cliff rather than a gradient. Silent truncation is the failure mode, and you won't always be warned."
    });
    mount(prose, /AI.{1,6}s working memory/i, viz);
  });

  VZ.register(P + "01-ai-capabilities-and-limitations/10-steerability", function (prose) {
    var viz = propertySpectrum({
      name: "Steerability", q: "How much am I in control?", task: "write exactly 100 words, no more",
      cap: "Short, concrete, verifiable instructions. Format specs, length limits, explicit roles.",
      lim: "Long chains of reasoning, abstract or ambiguous instructions, anything requiring native numerical or logical precision.",
      hint: "Characteristic failures: reasoning drift (small errors compound) and letter-over-spirit (the instruction was honored but the intent wasn't)."
    });
    mount(prose, /how much are you actually in control/i, viz);
  });

  VZ.register(P + "01-ai-capabilities-and-limitations/11-try-it-out", function (prose) {
    var viz = VZ.nodes({
      title: "Letter vs. Spirit",
      note: "Instructions are honored via pattern-matching, not understanding. There's always room between your words and your intent. Every instruction has a gap between letter and spirit. You close it by stating the goal.",
      items: [
        { name: "\u201cMake it shorter\u201d", sub: "You meant: surface the ask for a skimmer." },
        { name: "\u201cMake it more professional\u201d", sub: "You meant: reframe for a different audience and channel." },
        { name: "\u201cAdd more detail\u201d", sub: "You meant: expand only what drives a decision." }
      ]
    });
    mount(prose, /^Letter vs\.? Spirit$/i, viz);
  });

  VZ.register(P + "01-ai-capabilities-and-limitations/12-when-properties-collide", function (prose) {
    var viz = VZ.nodes({
      title: "When Properties Collide",
      note: "Most real-world AI failures are two properties meeting at the same time. Naming the properties at play points you straight to the fix: verify specifics, re-supply context, offload to code execution, or invite pushback.",
      items: [
        { name: "Next Token Prediction", sub: "Generates what sounds right",
          body: "Diagnostic pair: Next Token Prediction + Knowledge (hallucinated specifics)" },
        { name: "Knowledge", sub: "Knows what it was trained on",
          body: "Diagnostic pair: Next Token Prediction + Knowledge (hallucinated specifics)" },
        { name: "Working Memory", sub: "Attends to what's nearby",
          body: "Diagnostic pair: Working Memory + Steerability (long-conversation drift)" },
        { name: "Steerability", sub: "Follows the loudest instruction",
          body: "Diagnostic pair: Working Memory + Steerability (long-conversation drift)" }
      ]
    });
    mount(prose, /^When Properties Collide$/i, viz);
  });

  VZ.register(P + "01-ai-capabilities-and-limitations/13-next-steps", function (prose) {
    mount(prose, /small model of the machine/i, frameworkSpectrum());
  });

  /* ---------- Course 02: Claude 101 ---------- */
  VZ.register(P + "02-claude-101/01-what-is-claude", function (prose) {
    var viz = VZ.nodes({
      title: "Ways to access Claude",
      note: "Claude is the intelligence\u2014the AI assistant you're learning to work with throughout this course. That same intelligence is available across multiple interfaces, each suited to different types of tasks.",
      items: [
        { name: "Claude.ai", sub: "Primary way most people interact with Claude",
          body: "(and the associated mobile and desktop apps) Ask questions, brainstorm ideas, create and edit documents, and a lot more. Ideal for conversations, writing assistance, research, analysis, and creating files. This is our focus in this course." },
        { name: "Claude Code",
          body: "An agentic coding tool that is designed for developers but can be used for all kinds of file manipulation on your desktop. Claude Code can directly edit files, run commands, and create commits." },
        { name: "Claude Tag",
          body: "Brings Claude directly into Slack. You can chat with Claude in the AI assistant header from any channel or conversation, or by tagging Claude in threads." },
        { name: "Claude Design",
          body: "Turns ideas into working interfaces. Describe what you want \u2014 or start from a sketch or screenshot \u2014 and Claude builds an interactive prototype you can refine and hand off to your team." },
        { name: "Claude for Microsoft 365",
          body: "Brings Claude into Excel, PowerPoint, Word, and Outlook as a sidebar, so you can analyze, draft, and edit inside the document you already have open \u2014 and carry context from one app to the next." }
      ]
    });
    mount(prose, /ways to access claude/i, viz);
  });

  VZ.register(P + "02-claude-101/02-your-first-conversation-with-claude", function (prose) {
    var viz = VZ.nodes({
      title: "What is a good prompt?",
      note: "The best approach when speaking to Claude is like you would a coworker\u2014naturally, concisely, and conversationally. Before your next conversation with Claude, consider:",
      items: [
        { name: "Setting the stage",
          body: "What is your role and what are your objectives? Is there context about your work that Claude should know about?<br><em>In the example:</em> We tell Claude this is for an investor pitch deck for a new indie streaming app\u2014that's the context and objective." },
        { name: "Defining the task",
          body: "What action do you want Claude to take? Do you want Claude to write, analyze, build, or something else?<br><em>In the example:</em> We provide the specific action (research the market) with relevant details (trends, competitors, opportunities)." },
        { name: "Specifying rules",
          body: "What's the style or tone you want Claude to use? Are there examples that you can attach to show Claude what you're looking for?<br><em>In the example:</em> We ask for current web research with citations, structured as a professional report." }
      ]
    });
    var list = findEl(prose, /^Setting the stage:/i, "OL");
    if (list) { list.insertAdjacentElement("beforebegin", viz); hideEl(list); }
    else VZ.mountAfter(prose, /writing effective prompts/i, viz, { fallbackTop: true });
  });

  VZ.register(P + "02-claude-101/03-getting-better-results", function (prose) {
    var viz = VZ.nodes({
      title: "The 4D Framework for AI Fluency",
      note: "Four core competencies that, when combined, can help you make the most of your AI interactions.",
      items: [
        { name: "Delegation",
          body: "Deciding on what work should be done by humans, what work should be done by AI, and how to distribute tasks between them. Includes understanding your goals, AI capabilities, and making strategic choices about collaboration." },
        { name: "Description",
          body: "Effectively communicating with AI systems. Includes clearly defining outputs, guiding AI processes, and specifying desired AI behaviors and interactions." },
        { name: "Discernment",
          body: "Thoughtfully and critically evaluating AI outputs, processes, behaviors and interactions. Includes assessing quality, accuracy, appropriateness, and determining areas for improvement." },
        { name: "Diligence",
          body: "Using AI responsibly and ethically. Includes making thoughtful choices about AI systems and interactions, maintaining transparency, and taking accountability for AI-assisted work." }
      ]
    });
    var list = findEl(prose, /^Delegation:/i, "UL");
    if (list) { list.insertAdjacentElement("beforebegin", viz); hideEl(list); }
    else VZ.mountAfter(prose, /what is AI fluency/i, viz, { fallbackTop: true });
  });

  VZ.register(P + "02-claude-101/04-how-you-ll-work-with-claude-on-your-desktop", function (prose) {
    var viz = VZ.nodes({
      title: "Choosing the right shape for the task",
      note: "You won't pick a tab first \u2014 you'll notice what kind of work is in front of you, and the tab follows.",
      items: [
        { name: "Working with Claude, turn by turn", sub: "Where it lives today: Chat (quick entry, dictation, screenshots)",
          body: "<strong>You're about to\u2026</strong> Ask, brainstorm, draft, or think something through, turn by turn" },
        { name: "Handing work off", sub: "Where it lives today: Cowork (folder access, connectors, scheduled tasks, subagents)",
          body: "<strong>You're about to\u2026</strong> Hand off a multi-step task that ends in a finished deliverable, spans your tools, or runs on a schedule" },
        { name: "Building software", sub: "Where it lives today: The Code tab (Local or Cloud)",
          body: "<strong>You're about to\u2026</strong> Write, test, run, and ship code in a codebase" }
      ]
    });
    mount(prose, /choosing the right shape/i, viz);
  });

  VZ.register(P + "02-claude-101/05-introduction-to-projects", function (prose) {
    var viz = VZ.steps({
      title: "Creating your first project",
      steps: [
        { label: "Set up your project",
          body: "1. Hover over the left sidebar and click \u201cProjects,\u201d or navigate directly to claude.ai/projects<br>" +
            "2. Click \u201c+ New Project\u201d in the upper right corner<br>" +
            "3. Give your project a descriptive name (e.g., \u201cQ4 Marketing Campaign\u201d or \u201cProduct Documentation\u201d)<br>" +
            "4. Add a brief description of what you're working on<br>" +
            "5. Choose your visibility settings: keep it private or share with your organization (for Claude for Work users)" },
        { label: "Add project instructions",
          body: "Project instructions tell Claude how to behave across all conversations in this project. Good project instructions typically include:<br>" +
            "\u2022 <strong>Context about what you're working on</strong><br>" +
            "\u2022 <strong>Process instructions</strong><br>" +
            "\u2022 <strong>Tone and style preferences</strong><br>" +
            "\u2022 <strong>Specific requirements</strong>" },
        { label: "Build your knowledge base",
          body: "Your project's knowledge base is where you upload documents that Claude should reference. What to upload:<br>" +
            "\u2022 Reference documents (brand guidelines, style guides, templates)<br>" +
            "\u2022 Background materials (research reports, meeting notes, requirements docs)<br>" +
            "\u2022 Examples of work you want Claude to emulate<br>" +
            "\u2022 Technical documentation or specifications" }
      ]
    });
    mount(prose, /creating your first project/i, viz);
  });

  VZ.register(P + "02-claude-101/06-creating-with-artifacts", function (prose) {
    var viz = VZ.nodes({
      title: "Designs, decks, and living documents",
      note: "Claude has a dedicated way to make each of the most common work deliverables:",
      items: [
        { name: "Claude Design", sub: "Visual work",
          body: "Creates visual work \u2014 landing pages, one-pagers, product mockups, interface prototypes. You can bring in your design system so drafts come back in your brand, and edit directly on the canvas: drag, resize, and align anything." },
        { name: "Claude Slides", sub: "Presentations",
          body: "Creates presentations. Share the notes, report, or conversation you already have, and Claude outlines, writes, and lays out every slide. You can edit any slide directly, add your own images, and present without leaving Claude \u2014 or export to PowerPoint or PDF when you're ready." },
        { name: "Claude Docs", sub: "Living documents",
          body: "Creates living documents \u2014 rich-text pages you and Claude write together. Claude drafts in front of you, asks clarifying questions, and explains its choices in comments. You and your colleagues can edit the same doc at the same time, and changes save as you go." }
      ]
    });
    mount(prose, /designs, decks, and living documents/i, viz);
  });

  VZ.register(P + "02-claude-101/07-working-with-skills", function (prose) {
    var viz = VZ.nodes({
      title: "Skills vs. Projects",
      items: [
        { name: "Projects", sub: "Purpose: Store knowledge Claude references",
          body: "<strong>Best for:</strong> Long-term context, reference materials, team collaboration<br>" +
            "<strong>Example:</strong> Customer hub, research buddy, feedback generator<br>" +
            "<strong>Persistence:</strong> Knowledge available across all chats in the project" },
        { name: "Skills", sub: "Purpose: Define processes Claude executes",
          body: "<strong>Best for:</strong> Repeatable workflows, multi-step tasks, consistent methodology<br>" +
            "<strong>Example:</strong> Process guidelines (like brand or legal), Blog drafting, PDF creation<br>" +
            "<strong>Persistence:</strong> Instructions applied when the skill is invoked" }
      ]
    });
    mount(prose, /skills vs\.? projects/i, viz);
  });

  VZ.register(P + "02-claude-101/08-connecting-your-tools", function (prose) {
    var viz = VZ.steps({
      title: "Setting up a web connector",
      steps: [
        { label: "Find the connector", body: "Navigate to claude.ai/directory, or click <strong>+</strong> &gt; <strong>Connectors</strong> in any chat" },
        { label: "Click Connect", body: "Select the connector you want to add" },
        { label: "Authenticate", body: "You'll be redirected to the service's login page. Sign in with your existing credentials" },
        { label: "Grant permissions", body: "Review the specific permissions Claude is requesting, then authorize access" },
        { label: "Test the connection", body: "Return to Claude and try a simple request, like \u201cCan you access my [tool name]?\u201d" }
      ]
    });
    mount(prose, /setting up a web connector/i, viz);
  });

  VZ.register(P + "02-claude-101/10-research-for-deep-dives", function (prose) {
    var viz = VZ.steps({
      title: "How Research works",
      steps: [
        { label: "Claude plans its approach",
          body: "Claude thinks through its approach before it searches: it breaks down your request, identifies what information it needs, and plans how to investigate the different angles of your question." },
        { label: "Claude conducts multiple searches",
          body: "Rather than running a single search, Claude conducts many searches that build on each other. It determines what to investigate next based on what it finds, pursuing promising leads and filling in gaps." },
        { label: "Claude synthesizes findings",
          body: "After gathering information from multiple sources\u2014including the web and any connected integrations like Gmail, Google Calendar, or Google Drive\u2014Claude compiles everything into a comprehensive, well-organized report." },
        { label: "Claude provides citations",
          body: "Every claim in Research reports links back to its source, making it easy to verify information and dig deeper when needed." }
      ]
    });
    mount(prose, /how research works/i, viz);
  });

  VZ.register(P + "02-claude-101/12-other-ways-to-work-with-claude", function (prose) {
    var viz = VZ.nodes({
      title: "Summary",
      items: [
        { name: "Claude.ai", sub: "Best for: General tasks, research, writing, analysis, file creation",
          body: "<strong>Where it runs:</strong> Web, desktop, and mobile apps" },
        { name: "Claude Code", sub: "Best for: Software development, codebase navigation, git workflows",
          body: "<strong>Where it runs:</strong> Terminal/command line, IDE, or your browser" },
        { name: "Claude Cowork", sub: "Best for: Complex, multi-step tasks: research briefs, document creation, file organization, data analysis",
          body: "<strong>Where it runs:</strong> Desktop (plus web and mobile, in beta, on eligible plans)" },
        { name: "Claude Tag", sub: "Best for: Team collaboration, meeting prep, quick answers in context",
          body: "<strong>Where it runs:</strong> Slack workspace" },
        { name: "Claude Design", sub: "Best for: UI prototypes, design exploration, design-system-aware mockups",
          body: "<strong>Where it runs:</strong> Any conversation with Claude (paid plans), plus claude.ai/design" },
        { name: "Claude for Microsoft 365", sub: "Best for: Editing in place and carrying context across documents",
          body: "<strong>Where it runs:</strong> Excel, PowerPoint, Word, and Outlook sidebars" },
        { name: "Claude in Chrome", sub: "Best for: Web research, email management, browser automation",
          body: "<strong>Where it runs:</strong> Chrome browser sidebar" }
      ]
    });
    mount(prose, /^Summary$/i, viz);
  });

  /* ---------- Course 03: Claude Platform and Model Foundations ---------- */
  VZ.register(P + "03-claude-platform-and-model-foundations/01-overview", function (prose) {
    var viz = VZ.nodes({
      title: "Four decisions",
      note: "These four decisions determine whether sessions build on prior work or require constant re-setup.",
      items: [
        { name: "Entry point", sub: "Which entry point to use" },
        { name: "Capability layer", sub: "Which capability features to activate" },
        { name: "Model", sub: "Which model to select" },
        { name: "Context management", sub: "How to manage context across a session" }
      ]
    });
    var covers = findEl(prose, /^Four decisions determine the quality ceiling/i, "P");
    if (covers) covers.insertAdjacentElement("afterend", viz);
    else afterSection(prose, /by the end of this module/i, viz);
  });

  VZ.register(P + "03-claude-platform-and-model-foundations/02-what-to-expect-from-generative-ai", function (prose) {
    var viz = VZ.nodes({
      title: "Five behavioral properties",
      note: "There are five behavioral properties that apply to Claude regardless of which feature you use.",
      items: [
        { name: "Responses vary", sub: "Property 1",
          body: "Ask Claude the same question twice and you will get two different answers. Both may be useful, but neither should be viewed as the \u201cone correct response.\u201d Plan for variation in any workflow that depends on consistent outputs and build review into the process." },
        { name: "Confident tone is not a signal of accuracy", sub: "Property 2",
          body: "Claude writes with consistent fluency regardless of whether the answer is actually correct. A fabricated statistic reads with the same assurance as a verified one." },
        { name: "Context is a budget", sub: "Property 3",
          body: "Every Claude conversation holds a working-memory limit. Summaries compress detail, which is why instructions followed at the start of a two-hour session can lose force by the end." },
        { name: "Knowledge has a training boundary", sub: "Property 4",
          body: "Claude's training data has a cutoff date. Information after that date is outside Claude's reliable knowledge unless you connect a current source, turn on web search in chat, or use Research." },
        { name: "Configured procedures still produce varied outputs", sub: "Property 5",
          body: "A Skill set up to run the same procedure every time reduces output variance but does not eliminate it. Review stays in your workflow regardless of how carefully a Skill is built." }
      ]
    });
    hideAfter(prose, /^What to Expect from Generative AI$/i);
    VZ.mountAfter(prose, /^What to Expect from Generative AI$/i, viz, { fallbackTop: true });
  });

  VZ.register(P + "03-claude-platform-and-model-foundations/03-chat-projects-artifacts-research", function (prose) {
    var viz = VZ.nodes({
      title: "Selection logic",
      items: [
        { name: "Chat", sub: "One-off question or quick task, no plan to reuse" },
        { name: "Project", sub: "Recurring work with stable context requirements" },
        { name: "Artifact", sub: "Output is a deliverable the recipient will open and read" },
        { name: "Research", sub: "Requires deep multi-source investigation or synthesis (quick current-information lookups: web search in Chat)" }
      ]
    });
    mount(prose, /selection logic/i, viz);
  });

  VZ.register(P + "03-claude-platform-and-model-foundations/04-a-worked-comparison", function (prose) {
    var viz = VZ.nodes({
      title: "A worked comparison",
      note: "The report quality is the same, but the entry-point decision eliminated the weekly setup tax.",
      items: [
        { name: "Wrong entry point", sub: "The same setup, every week",
          body: "A project coordinator drafts weekly team status reports. Every Monday she opens a new Chat and types the same opener. Claude produces a good report, but the session takes 40 minutes, about 12 of which are context-loading." },
        { name: "Right entry point", sub: "Set up once, benefit every session",
          body: "She builds a Project. The project background, team structure, and stakeholder list go into the knowledge base. The report format and standing instructions go into the Project instructions. On Monday, she opens the Project and pastes the week's updates. The session takes 25 minutes." }
      ]
    });
    mount(prose, /^A worked comparison$/i, viz);
  });

  VZ.register(P + "03-claude-platform-and-model-foundations/05-skills-and-code-execution", function (prose) {
    var viz = VZ.nodes({
      title: "The four-layer model",
      note: "The layers are independent. Use any combination based on what the task requires.",
      items: [
        { name: "Projects carry context", sub: "Layer",
          body: "What background knowledge and standing instructions apply to this workstream." },
        { name: "Skills define procedures", sub: "Layer",
          body: "How a specific task should be executed, consistently, every time." },
        { name: "Code Execution verifies computations", sub: "Layer",
          body: "When the result must be correct, not merely plausible." },
        { name: "Memory persists continuity", sub: "Layer",
          body: "Relevant facts carry forward across sessions without re-entry." }
      ]
    });
    var start = null;
    kids(prose).forEach(function (e) { if (!start && e.tagName === "P" && /^Layer$/.test(txt(e))) start = e; });
    replaceRange(prose, start, /^The layers are independent/i, viz);
  });

  VZ.register(P + "03-claude-platform-and-model-foundations/07-a-monthly-report-that-got-faster-and-more-accurate-at-the-same-time", function (prose) {
    var viz = VZ.nodes({
      title: "What the analyst asked before rebuilding",
      note: "Each question pointed to a layer.",
      items: [
        { name: "Standing instructions + Skill", sub: "Which parts of this task are the same every time?" },
        { name: "Knowledge base", sub: "Which reference material recurs across sessions?" },
        { name: "Code Execution", sub: "Which outputs need to be computed correctly, not just \u201csound right\u201d?" },
        { name: "Memory", sub: "Which context do I want to carry across sessions without re-entry?" }
      ]
    });
    mount(prose, /what the analyst asked before rebuilding/i, viz);
  });

  VZ.register(P + "03-claude-platform-and-model-foundations/09-haiku-sonnet-opus", function (prose) {
    var viz = VZ.nodes({
      title: "Haiku, Sonnet, Opus",
      note: "Different model tiers in the Claude family span a range from efficient-and-fast to thorough-and-capable.",
      items: [
        { name: "Haiku", sub: "The fastest and most efficient model in the Claude family",
          body: "Handles structured tasks well: classification, extraction, formatting, straightforward summarization, and high-volume routine work where speed matters and the cost of an imperfect output is low." },
        { name: "Sonnet", sub: "The balanced tier",
          body: "Handles the full range of professional tasks with strong quality across task types: drafting, synthesis, analysis, research assistance, and document review. For most knowledge-worker work, Sonnet is the right starting point." },
        { name: "Opus", sub: "A higher-capability tier",
          body: "Use it for tasks that require nuanced judgment, complex multi-step reasoning, ambiguous inputs that require interpretation, or any work where quality outranks speed." }
      ]
    });
    var start = findEl(prose, /^Haiku\s*Sonnet\s*Opus$/i, "P");
    replaceRange(prose, start, /^Decision logic$/i, viz);
  });

  VZ.register(P + "03-claude-platform-and-model-foundations/10-context-limits-conversation-hygiene-memory-management", function (prose) {
    var viz = VZ.nodes({
      title: "Three responses when context degrades",
      items: [
        { name: "Restart", sub: "Start a new conversation.",
          body: "The Project's standing instructions and knowledge base carry forward automatically. The conversation thread does not. Restarting is the right call when the current session has drifted beyond recovery, or when you are beginning a genuinely new task within the same workstream." },
        { name: "Summarize", sub: "Ask Claude to produce a summary of the current state.",
          body: "Before starting a new conversation, ask Claude to produce a summary of the current state: decisions made, work in progress, and open questions. Paste that summary at the start of the new conversation as context." },
        { name: "Persist", sub: "Save it to Memory or update the Project knowledge base.",
          body: "For information that should be available across all future sessions, save it to Memory or update the Project knowledge base. Saving the right information at the right moment is more efficient than re-entering it repeatedly." }
      ]
    });
    var h = findHead(prose, /^Three responses when context degrades/i);
    if (h) { h.insertAdjacentElement("afterend", viz); hideEl(h); }
    else VZ.prepend(prose, viz);
  });

  VZ.register(P + "03-claude-platform-and-model-foundations/11-exercise-pick-the-right-feature-for-the-job", function (prose) {
    var viz = VZ.nodes({
      title: "Configuration cards",
      note: "Six professional scenarios, six configuration cards. Each card is used once.",
      items: [
        { name: "A \u00b7 Project + Skill \u00b7 Sonnet", sub: "Recurring structured task, stable context, fixed output format" },
        { name: "B \u00b7 Research \u00b7 Sonnet", sub: "Current-information task; window post-dates reliable training-data recall" },
        { name: "C \u00b7 Code Execution \u00b7 Haiku or Sonnet", sub: "Calculation on a defined dataset; result must be accurate" },
        { name: "D \u00b7 Project (knowledge base) + Artifact \u00b7 Opus", sub: "Nuanced multi-source analysis, ambiguous inputs, high-stakes deliverable" },
        { name: "E \u00b7 Chat + Artifact \u00b7 Sonnet", sub: "One-off drafting task; no capability layer needed" },
        { name: "F \u00b7 Project + Code Execution + Skill \u00b7 Sonnet", sub: "Recurring workflow with verified numeric outputs and consistent format" }
      ]
    });
    var tbl = null, label = findEl(prose, /^Configuration Cards$/i, "P");
    kids(prose).forEach(function (e) { if (!tbl && e.tagName === "DIV" && /^CardConfigurationReason/.test(txt(e))) tbl = e; });
    if (tbl) { tbl.insertAdjacentElement("beforebegin", viz); hideEl(tbl); hideEl(label); }
    else VZ.mountAfter(prose, /pick the right feature/i, viz, { fallbackTop: true });
  });

  /* ---------- Course 04: Choosing the right Claude model ---------- */
  VZ.register(P + "04-choosing-the-right-claude-model/01-choosing-a-claude-model-for-knowledge-workers", function (prose) {
    var viz = VZ.nodes({
      title: "Meet the four models",
      note: "The four models are listed in the order you see them in the model menu.",
      items: [
        { name: "Fable", sub: "For your toughest challenges \u00b7 Heaviest usage",
          body: "Best for ambitious, long-running work: your largest, most important projects.<br><strong>Excels at:</strong> Hard, open-ended problems, deep investigation across large amounts of material, and long work with fewer check-ins.<br><strong>Good to know:</strong> On some plans Fable uses your limit faster than the other models. On others it runs on usage credits instead." },
        { name: "Opus", sub: "Start here \u00b7 For complex work and everyday tasks \u00b7 Heavy usage",
          body: "The strongest daily driver for complex coding and knowledge work.<br><strong>Excels at:</strong> Building production-ready code and complex analyses that require strong judgment.<br><strong>Good to know:</strong> If you're not sure which model to pick, start with Opus." },
        { name: "Sonnet", sub: "Most efficient for simpler tasks \u00b7 Moderate usage",
          body: "A versatile model that balances capability, speed, and cost.<br><strong>Excels at:</strong> Most everyday work, like creating polished documents, slides, and spreadsheets.<br><strong>Good to know:</strong> Sonnet answers faster and uses less of your usage limit than Opus, with some tradeoff in quality on harder work." },
        { name: "Haiku", sub: "Fastest for quick answers \u00b7 Lightest usage",
          body: "Designed for high-volume, cost-sensitive work.<br><strong>Excels at:</strong> Quick and repetitive workloads (like summaries, compactions, database queries, and classification requests).<br><strong>Good to know:</strong> Haiku isn't as effective for complex work, and isn't recommended as a default." }
      ]
    });
    var h = hideAfter(prose, /^1\. Meet the four models/i, /^2\. When to adjust/i);
    if (h) h.insertAdjacentElement("afterend", viz);
    else VZ.prepend(prose, viz);
  });

  /* ---------- Course 05: Prompting and Task Execution ---------- */
  VZ.register(P + "05-prompting-and-task-execution/02-anatomy-of-an-effective-prompt", function (prose) {
    var viz = VZ.nodes({
      title: "The component stack",
      note: "Five components carry almost all the weight in a professional prompt. Not every prompt needs all five.",
      items: [
        { name: "Role", body: "Who you want Claude to be for this task: a financial analyst, an editor, a policy reviewer. Role sets the vocabulary, depth, and assumptions Claude brings." },
        { name: "Context", body: "The background Claude cannot know unless you provide it: the audience, the situation, prior decisions, the source material. This is the component professionals most often omit." },
        { name: "Task", body: "The specific action, stated as a clear instruction. \u201cSummarize,\u201d \u201ccompare,\u201d \u201cdraft,\u201d \u201cidentify\u201d: one primary verb, stated unambiguously." },
        { name: "Constraints", body: "The boundaries: length, tone, what to include, what to leave out, what to avoid. Constraints are how you keep the output usable without heavy editing." },
        { name: "Output format", body: "The shape of the result: a table, a bulleted list, a three-paragraph memo, a draft email. Stating the format up front saves an iteration." }
      ]
    });
    var start = null;
    kids(prose).forEach(function (e) { if (!start && e.tagName === "P" && /^Component$/.test(txt(e))) start = e; });
    replaceRange(prose, start, /^Not every prompt needs all five/i, viz);
  });

  VZ.register(P + "05-prompting-and-task-execution/03-a-worked-build", function (prose) {
    var viz = VZ.nodes({
      title: "Strong prompt: components made explicit",
      note: "Same model, same data. The difference is entirely in the specification.",
      items: [
        { name: "Role", sub: "\u201cYou are an operations analyst\u201d" },
        { name: "Context and audience", sub: "\u201cI am preparing a one-page update for our regional director, who cares about throughput and cost, not process detail\u201d" },
        { name: "Task", sub: "\u201cSummarize the attached Q3 operations data\u201d" },
        { name: "Constraint", sub: "\u201ccovering only the three metrics that moved more than 10 percent against target\u201d" },
        { name: "Output format", sub: "\u201cFormat as a short headline followed by three bullet points, each one sentence\u201d" }
      ]
    });
    mount(prose, /strong prompt/i, viz);
  });

  VZ.register(P + "05-prompting-and-task-execution/04-task-decomposition-for-complex-requests", function (prose) {
    var viz = VZ.steps({
      title: "The decomposed version",
      note: "Each step produces a checkable intermediate result. If the criteria in Step 1 are wrong, you catch it before scoring, not after the recommendation.",
      steps: [
        { label: "Derive criteria", body: "From the requirements document, derive the evaluation criteria that matter and weigh them." },
        { label: "Score vendors" },
        { label: "Raise trade-offs" },
        { label: "Recommend" }
      ]
    });
    mount(prose, /the decomposed version/i, viz);
  });

  VZ.register(P + "05-prompting-and-task-execution/05-decompose-a-parallel-case", function (prose) {
    var viz = VZ.steps({
      title: "Model decomposition",
      note: "Three deliverables, one foundation: sequence the shared extraction first.",
      steps: [
        { label: "Extract the substantive changes", body: "Extract the substantive changes from the policy document and what each one means in practice." },
        { label: "Confirm the extraction", body: "Confirm the extraction is complete and accurate before building anything on top of it." },
        { label: "Draft the staff announcement", body: "Draft the staff announcement from the confirmed change list, tuned to a general audience." },
        { label: "Draft the FAQ", body: "Draft the FAQ, anticipating the questions staff will likely ask about those changes." },
        { label: "Draft the executive briefing", body: "Draft the executive briefing, compressed down to decisions and impact." }
      ]
    });
    mount(prose, /model decomposition/i, viz);
  });

  VZ.register(P + "05-prompting-and-task-execution/06-iterating-prompts-to-improve-output", function (prose) {
    var viz = VZ.nodes({
      title: "Output deficiencies are prompt diagnostics",
      note: "Each kind of disappointment points back to a specific component:",
      items: [
        { name: "Output is generic or off-base", sub: "Likely cause: The context was thin",
          body: "<strong>Fix:</strong> Add the background Claude could not infer" },
        { name: "Output answered the wrong question", sub: "Likely cause: The task verb was ambiguous",
          body: "<strong>Fix:</strong> Sharpen the instruction" },
        { name: "Output is the wrong length, tone, or shape", sub: "Likely cause: A constraint or the format was missing",
          body: "<strong>Fix:</strong> Add it" },
        { name: "Output is close but misses on one section",
          body: "<strong>Fix:</strong> Iterate on that section only; do not discard a draft that is mostly right" }
      ]
    });
    mount(prose, /output deficiencies are prompt diagnostics/i, viz);
  });

  VZ.register(P + "05-prompting-and-task-execution/07-adapting-strategy-by-task-type", function (prose) {
    var viz = VZ.nodes({
      title: "Strategy quick reference",
      note: "The component stack applies to every prompt, but the emphasis shifts with the task.",
      items: [
        { name: "Analysis", sub: "Wants tight constraints and explicit criteria.",
          body: "<strong>What to tighten:</strong> Criteria, standards, scope<br><strong>What to loosen:</strong> Phrasing" },
        { name: "Research", sub: "Wants clear scope and source discipline.",
          body: "<strong>What to tighten:</strong> Question, sources, citations<br><strong>What to loosen:</strong> Synthesis approach" },
        { name: "Drafting", sub: "Wants audience, tone, and format specified, with room for Claude to find the phrasing.",
          body: "<strong>What to tighten:</strong> Audience, tone, format<br><strong>What to loosen:</strong> Word choice" },
        { name: "Brainstorming", sub: "Wants loose constraints and high latitude.",
          body: "<strong>What to tighten:</strong> Goal and guardrails only<br><strong>What to loosen:</strong> Quantity and direction" }
      ]
    });
    mount(prose, /strategy quick reference/i, viz);
  });
})();
