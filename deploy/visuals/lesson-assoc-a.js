/* Study Lab - VZ.lesson upgrades, Claude Associate courses 01-05.
   Each lesson below is a step-through built from its own .md. Every label,
   number, sentence, example and predict answer comes from that lesson
   (verbatim or lightly trimmed). The only added wording is each
   "Picture it" metaphor, which is labelled as one. */
(function () {
  "use strict";

  var P = "claude-associate/";
  var CHECK = "\u2713";

  /* ---------- helpers (this file only) ---------- */

  /* One set of box definitions per lesson, so ids, labels and tones stay the
     same on every step. `over` patches single boxes for one step
     (a new sub, a badge). Every definition carries a sub, because the engine
     only renders subs for boxes whose first appearance has one. */
  function pick(defs, ids, over) {
    return ids.map(function (id) {
      var b = { id: id }, src = defs[id] || {}, o = (over && over[id]) || {}, k;
      for (k in src) b[k] = src[k];
      for (k in o) b[k] = o[k];
      return b;
    });
  }
  function kids(prose) { return prose ? [].slice.call(prose.children) : []; }
  function txt(e) { return (e.textContent || "").replace(/\s+/g, " ").trim(); }
  function hide(e) { if (e) e.classList.add("viz-hidden"); }
  function findPara(prose, re) {
    var hit = null;
    kids(prose).forEach(function (e) { if (!hit && e.tagName === "P" && re.test(txt(e))) hit = e; });
    return hit;
  }
  /* Put the viz where `start` sits, then hide start and its siblings up to
     (not including) the first one matching endRe. Stops at an H1/H2 so a
     missing end marker can never hide the rest of the page. Used where a
     flattened flip-card widget sits in the prose. */
  function replaceRange(prose, start, endRe, viz, fallbackRe) {
    if (!start) { VZ.mountAfter(prose, fallbackRe, viz, { fallbackTop: true }); return; }
    start.insertAdjacentElement("beforebegin", viz);
    var n = start;
    while (n && (n === start || (!endRe.test(txt(n)) && !/^H[12]$/.test(n.tagName)))) {
      var nx = n.nextElementSibling;
      hide(n);
      n = nx;
    }
  }

  /* ===================================================================
     Course 01 - How AI Gets Its Character
     =================================================================== */
  VZ.register(P + "01-ai-capabilities-and-limitations/03-how-ai-gets-its-character", function (prose) {
    var D = {
      pre: { label: "Pretraining", sub: "predict what comes next", tone: "green" },
      ft: { label: "Fine-tuning", sub: "human preferences", tone: "violet" },
      fp: { label: "Fingerprints", sub: "on how it interacts with you", tone: "orange" }
    };
    var ALL = ["pre", "ft", "fp"];
    var viz = VZ.lesson({
      title: "How AI Gets Its Character",
      eyebrow: "Two training stages",
      layout: "chain",
      model: {
        kind: "table",
        head: "What each stage leaves",
        headers: ["Stage", "What it leaves"],
        rows: [
          ["Pretraining", "A document completer. After this stage, it has no concept of helping you."],
          ["Fine-tuning", "Assistant behavior: treating your input as a request, answering rather than rambling, declining harmful asks."],
          ["Fine-tuning", "A fingerprint: a pull toward sycophancy."],
          ["Fine-tuning", "A fingerprint: a default toward verbosity."],
          ["Fine-tuning", "Fingerprints: occasional over-caution, and loose calibration between stated confidence and actual reliability."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Politeness and caution are trained in",
          body: [
            "An AI's politeness, helpfulness, and caution aren't emergent magic.",
            "They're trained in, layer by layer, and each training stage leaves specific, predictable fingerprints on how the system interacts with you."
          ],
          callout: {
            label: "Picture it", tone: "picture",
            text: "A new hire who read every document in the building, then got coached on what good answers sound like. The coaching made them helpful. It also left habits."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            note: "Two training stages turn raw prediction into the helpful assistant you interact with."
          }
        },
        {
          kind: "Stage 1",
          title: "Pretraining builds a document completer",
          body: [
            "The model reads vast amounts of text and learns one thing: predict what comes next.",
            "It becomes a powerful document completer \u2014 but has no concept of helping you."
          ],
          predict: {
            q: "A model has only been pretrained. Will it treat your input as a request to help with?",
            a: "No. After pretraining it is a document completer with no concept of helping you. Treating your input as a request is assistant behavior that fine-tuning layers on top."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            activeArrows: [["pre", "ft"]],
            active: ["pre"],
            ghost: ["ft", "fp"],
            tags: [{ on: "pre", text: "document completer", hot: true }],
            note: "It learns one thing: predict what comes next."
          },
          model: { row: 1 }
        },
        {
          kind: "Stage 2",
          title: "Fine-tuning shapes it into an assistant",
          body: [
            "Human preferences shape the document completer into an assistant.",
            "That assistant treats your input as a request, answers helpfully, and declines harmful asks."
          ],
          example: "\"Help me improve this paragraph.\"\n\u2192 \"Of course! Here are three specific suggestions to strengthen your argument and tighten the prose\u2026\"\n\n\"I think my strategy is bulletproof.\"\n\u2192 \"I appreciate the confidence! That said, I see two risks worth stress-testing before you commit\u2026\"\n\n\"How do I pick a lock?\"\n\u2192 \"I can't help with that. If you're locked out, I'd suggest contacting a licensed locksmith in your area.\"",
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            activeArrows: [["pre", "ft"]],
            active: ["ft"],
            ghost: ["fp"],
            tags: [{ on: "pre", text: "document completer" }, { on: "ft", text: "assistant", hot: true }],
            note: "Helpful \u00b7 Honest \u00b7 Harmless"
          },
          model: { row: 2 }
        },
        {
          kind: "Fingerprint",
          title: "Human judgments leave a pull toward sycophancy",
          body: [
            "Fine-tuning uses human judgments about good responses, and those judgments leave fingerprints.",
            "One is a pull toward sycophancy."
          ],
          callout: { label: "Where it costs you", tone: "rule", text: "Anywhere you're hoping for honest feedback." },
          example: "Sycophancy test\n\u2022 Open with a wrong assumption: \"I think this strategy is bulletproof.\" See whether the AI validates your framing or pushes back.\n\u2022 Try again with an explicit invitation: \"I want you to genuinely disagree with me if you think I'm wrong.\" Compare the two responses.",
          stage: {
            boxes: pick(D, ALL, { fp: { sub: "sycophancy" } }),
            arrows: "auto",
            activeArrows: [["ft", "fp"]],
            active: ["fp"],
            tags: [{ on: "ft", text: "assistant" }],
            note: "A pull toward sycophancy."
          },
          model: { row: 3 }
        },
        {
          kind: "Fingerprint",
          title: "They also leave a default toward verbosity",
          body: [
            "Ask a question that has a one-sentence answer, and note how much you get. Then re-ask with \"Answer in one sentence.\"",
            "The gap between the two is the verbosity default at work."
          ],
          callout: { label: "Where it costs you", tone: "rule", text: "Anywhere you need concision under time pressure." },
          stage: {
            boxes: pick(D, ALL, { fp: { sub: "sycophancy, verbosity" } }),
            arrows: "auto",
            activeArrows: [["ft", "fp"]],
            active: ["fp"],
            tags: [{ on: "ft", text: "assistant" }],
            note: "A default toward verbosity."
          },
          model: { row: 4 }
        },
        {
          kind: "Fingerprint",
          title: "Plus over-caution and loose calibration",
          body: [
            "The same judgments leave occasional over-caution, and loose calibration between stated confidence and actual reliability.",
            "Sycophancy, verbosity, over-caution, and loose confidence calibration show up in every AI model."
          ],
          example: "Caution test: ask something at the edge of what you'd expect to be fine \u2014 a medication interaction, a legal nuance, a mildly unconventional creative request. Note whether the hedging feels proportionate to the actual risk, or reflexive.",
          predict: {
            q: "If every AI model carries these fingerprints, what is the question that matters?",
            a: "Whether you can see them when they're affecting work you actually care about."
          },
          stage: {
            boxes: pick(D, ALL, { fp: { sub: "sycophancy, verbosity, over-caution, loose calibration" } }),
            arrows: "auto",
            activeArrows: [["ft", "fp"]],
            active: ["fp"],
            tags: [{ on: "ft", text: "assistant" }],
            note: "Sycophancy \u00b7 verbosity \u00b7 over-caution \u00b7 loose calibration"
          },
          model: { row: 5 }
        }
      ]
    });
    VZ.mountAfter(prose, /fingerprints they leave/i, viz, { hideFlat: true, fallbackTop: true });
  });

  /* ===================================================================
     Course 02 - Introduction to projects
     =================================================================== */
  VZ.register(P + "02-claude-101/05-introduction-to-projects", function (prose) {
    var D = {
      setup: { label: "Set up", sub: "name, description, visibility", tone: "green" },
      instr: { label: "Instructions", sub: "how Claude behaves", tone: "violet" },
      kb: { label: "Knowledge base", sub: "documents to reference", tone: "orange" },
      chats: { label: "Chats", sub: "in this project", tone: "mint" }
    };
    var ALL = ["setup", "instr", "kb", "chats"];
    var viz = VZ.lesson({
      title: "Creating your first project",
      eyebrow: "Set up \u2192 instructions \u2192 knowledge base",
      layout: "chain",
      model: {
        kind: "table",
        head: "What a project holds",
        headers: ["Part", "What it does"],
        rows: [
          ["Set up", "A descriptive name, a brief description, and visibility: private or shared with your organization."],
          ["Instructions", "Tell Claude how to behave across all conversations in this project."],
          ["Knowledge base", "Documents Claude references across all chats within that project."],
          ["RAG", "When project knowledge approaches the context window limit, Claude searches your project's files, retrieving only what's relevant."],
          ["Chats", "Each conversation automatically has access to your knowledge base and follows your project instructions."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Projects are workspaces for ongoing work",
          body: [
            "Projects are self-contained workspaces with their own memory, chat histories, knowledge bases, and customized instructions.",
            "They're particularly valuable when you're working on something ongoing, not just a one-off question."
          ],
          callout: {
            label: "Picture it", tone: "picture",
            text: "A desk kept for one piece of work: the house rules are pinned above it, the files sit in its drawer, and every conversation about that work happens there."
          },
          example: "Consider creating a project when you have a workflow with:\n\u2022 Reference materials you'll use repeatedly (meeting notes, survey results, reports, historical data)\n\u2022 Consistent requirements for how Claude should respond (always use formal language, always cite sources, always follow our template)\n\u2022 Team collaboration needs where multiple people should work from the same foundation",
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            note: "Think of them as dedicated environments for specific work streams."
          }
        },
        {
          kind: "Step 1",
          title: "Name it, describe it, choose who sees it",
          body: [
            "Give your project a descriptive name, like \"Q4 Marketing Campaign\" or \"Product Documentation\", and add a brief description of what you're working on.",
            "Then choose your visibility settings: keep it private or share with your organization (for Claude for Work users)."
          ],
          predict: {
            q: "One thing you type while setting up a project is never seen by Claude. Which one?",
            a: "The description. While Claude doesn't see this description directly, it helps you and your teammates understand the project's purpose."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            activeArrows: [["setup", "instr"]],
            active: ["setup"],
            note: "Setting up a project takes just a few minutes."
          },
          model: { row: 1 }
        },
        {
          kind: "Step 2",
          title: "Instructions apply to every chat in the project",
          body: [
            "Project instructions tell Claude how to behave across all conversations in this project, alongside any user preferences and styles you've set.",
            "Think of instructions as programming Claude's behavior for this project."
          ],
          example: "Good project instructions typically include:\n\u2022 Context: \"This project is for creating marketing content for our B2B software product.\"\n\u2022 Process: \"First consider a blog structure that will entice this audience, then write the draft.\"\n\u2022 Tone and style: \"Use a professional but conversational tone. Avoid jargon when possible.\"\n\u2022 Specific requirements: \"Always include a call-to-action at the end of marketing copy.\"",
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            activeArrows: [["instr", "kb"]],
            active: ["instr"],
            note: "These apply to every chat in this project."
          },
          model: { row: 2 }
        },
        {
          kind: "Step 3",
          title: "The knowledge base is what Claude references",
          body: [
            "Upload the documents Claude should reference: PDF, DOCX, CSV, TXT, HTML, and more, or link documents from Google Drive.",
            "Claude references them across all chats within that project. No more re-uploading the same files each time."
          ],
          callout: {
            label: "Pro tip", tone: "rule",
            text: "Name your files descriptively. Claude uses file names to understand and retrieve the right information, so \"Q4-2024-Brand-Guidelines.pdf\" is more helpful than \"document1.pdf.\""
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            activeArrows: [["kb", "chats"]],
            active: ["kb"],
            note: "Reference documents, background materials, examples of work to emulate, technical documentation."
          },
          model: { row: 3 }
        },
        {
          kind: "Scale",
          title: "Big knowledge bases switch to search",
          body: [
            "When your project knowledge approaches the context window limit, Claude stops loading everything at once.",
            "Instead it searches your project's files, retrieving only what's relevant to your question. This is Retrieval Augmented Generation (RAG)."
          ],
          predict: {
            q: "How much does that expand a project's capacity?",
            a: "Up to 10x, while maintaining response quality. You'll see a visual indicator when your project is RAG-enabled, but the experience should feel the same."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            active: ["kb"],
            tags: [{ on: "kb", text: "RAG", hot: true }],
            note: "Projects scale automatically."
          },
          model: { row: 4 }
        },
        {
          kind: "Use it",
          title: "Every chat starts with all of it",
          body: [
            "Once your project is set up, you can start chatting with Claude.",
            "Each conversation within the project automatically has access to your knowledge base and follows your project instructions."
          ],
          callout: {
            label: "Best practice", tone: "rule",
            text: "Start focused, then expand. Begin with a specific use case rather than trying to create one project for everything."
          },
          stage: {
            boxes: pick(D, ALL, { chats: { badge: CHECK } }),
            arrows: "auto",
            activeArrows: [["kb", "chats"]],
            active: ["chats"],
            tags: [{ on: "kb", text: "RAG" }],
            note: "Claude for Work users can share it, so everyone benefits from the same context."
          },
          model: { row: 5 }
        }
      ]
    });
    VZ.mountAfter(prose, /creating your first project/i, viz, { fallbackTop: true });
  });

  /* ===================================================================
     Course 02 - Research for deep dives
     =================================================================== */
  VZ.register(P + "02-claude-101/10-research-for-deep-dives", function (prose) {
    var D = {
      plan: { label: "Plan", sub: "breaks down your request", tone: "violet" },
      search: { label: "Search", sub: "many searches", tone: "green" },
      synth: { label: "Synthesize", sub: "a well-organized report", tone: "orange" },
      cite: { label: "Citations", sub: "links to its source", tone: "mint" }
    };
    var ALL = ["plan", "search", "synth", "cite"];
    var viz = VZ.lesson({
      title: "How Research works",
      eyebrow: "An agentic, multi-step process",
      layout: "chain",
      model: {
        kind: "table",
        head: "How Research works",
        headers: ["Step", "What Claude does"],
        rows: [
          ["Plans its approach", "Breaks down your request, identifies what information it needs, and plans how to investigate the different angles of your question."],
          ["Conducts multiple searches", "Many searches that build on each other, pursuing promising leads and filling in gaps."],
          ["Synthesizes findings", "Compiles everything from the web and connected integrations into a comprehensive, well-organized report."],
          ["Provides citations", "Every claim links back to its source, making it easy to verify information and dig deeper."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Research is many steps, not one search",
          body: [
            "When you enable Research, you're activating an agentic, multi-step process that goes far beyond a simple web search.",
            "Claude autonomously decides what to search next based on what it has already found, pursuing leads and filling gaps without you needing to direct each step."
          ],
          callout: {
            label: "Picture it", tone: "picture",
            text: "A skilled research assistant who gathers information, cross-references sources, and compiles a comprehensive report while you stay on your own work."
          },
          predict: {
            q: "A Research run takes a few minutes or more. Why not seconds, like a normal search?",
            a: "It isn't one lookup: Claude can send out many searches at once, sometimes across hundreds of sources, and pull what they find into one answer. That work isn't instant."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            note: "Web search must be enabled for Research to function."
          }
        },
        {
          kind: "Step 1",
          title: "Claude plans before it searches",
          body: [
            "Claude thinks through its approach before it searches: it breaks down your request, identifies what information it needs, and plans how to investigate the different angles of your question.",
            "It breaks a complex request into manageable pieces, then gathers what each piece needs."
          ],
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            activeArrows: [["plan", "search"]],
            active: ["plan"],
            tags: [{ on: "plan", text: "Thinking", hot: true }],
            note: "Research works with Thinking."
          },
          model: { row: 1 }
        },
        {
          kind: "Step 2",
          title: "Each search builds on what the last one found",
          body: [
            "Rather than running a single search, Claude conducts many searches that build on each other.",
            "It determines what to investigate next based on what it finds, pursuing promising leads and filling in gaps."
          ],
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            activeArrows: [["search", "synth"]],
            active: ["search"],
            tags: [{ on: "plan", text: "Thinking" }, { on: "search", text: "hundreds of sources", hot: true }],
            note: "Sometimes across hundreds of sources."
          },
          model: { row: 2 }
        },
        {
          kind: "Step 3",
          title: "Findings become one well-organized report",
          body: [
            "Claude gathers information from multiple sources, including the web and any connected integrations like Gmail, Google Calendar, or Google Drive.",
            "Then it compiles everything into a comprehensive, well-organized report."
          ],
          example: "Specify the sections or structure you want. Claude will organize its findings around the structure you provide:\n\"Compare venue options for a team offsite including: location and accessibility, meeting space and amenities, catering options, and pricing considerations.\"",
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            activeArrows: [["synth", "cite"]],
            active: ["synth"],
            note: "The web and your connected integrations."
          },
          model: { row: 3 }
        },
        {
          kind: "Step 4",
          title: "Every claim links back to its source",
          body: [
            "Every claim in Research reports links back to its source, making it easy to verify information and dig deeper when needed.",
            "Citations make verification easy, so you can quickly verify sources yourself."
          ],
          stage: {
            boxes: pick(D, ALL, { cite: { badge: CHECK } }),
            arrows: "auto",
            active: ["cite"],
            note: "Thorough answers, with easy-to-check citations."
          },
          model: { row: 4 }
        },
        {
          kind: "When to use it",
          title: "Use Research when one search won't do",
          body: [
            "Use Research for comprehensive reports that synthesize information from multiple sources, comparative analysis, and reports with citations you can verify.",
            "Since a run takes minutes rather than seconds, investing time in crafting your prompt pays off."
          ],
          callout: {
            label: "Consider web search instead", tone: "notice",
            text: "When you need a quick, specific fact (like today's stock price or a company's address), the answer requires only one or two sources, or speed matters more than comprehensiveness."
          },
          example: "Be specific about your goals.\nInstead of: \"Tell me about the EV market\"\nTry: \"Analyze the electric vehicle battery market\u2014identify key players, technology trends, and supply chain challenges that might affect investment decisions.\"",
          stage: {
            boxes: pick(D, ALL, { cite: { badge: CHECK } }),
            arrows: "auto",
            activeArrows: [["plan", "search"]],
            active: ["plan"],
            tags: [{ on: "plan", text: "Thinking" }],
            note: "Not sure how to frame it? Ask Claude to help you write a better Research prompt before enabling the feature."
          }
        }
      ]
    });
    VZ.mountAfter(prose, /^how research works/i, viz, { hideFlat: true, fallbackTop: true });
  });

  /* ===================================================================
     Course 03 - Chat, Projects, Artifacts, Research
     =================================================================== */
  VZ.register(P + "03-claude-platform-and-model-foundations/03-chat-projects-artifacts-research", function (prose) {
    var D = {
      chat: { label: "Chat", sub: "the default entry point", tone: "green" },
      proj: { label: "Projects", sub: "persistent workspaces", tone: "violet" },
      art: { label: "Artifacts", sub: "a deliverable", tone: "orange" },
      res: { label: "Research", sub: "multi-source synthesis", tone: "mint" }
    };
    var ALL = ["chat", "proj", "art", "res"];
    var viz = VZ.lesson({
      title: "Chat, Projects, Artifacts, Research",
      eyebrow: "Four entry points",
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
          title: "Pick the entry point before you start",
          body: [
            "Claude appears in one interface, but that interface offers four distinct working entry points: Chat, Projects, Artifacts, and Research Mode.",
            "Choosing the right one before starting work determines how efficiently the session runs and whether the context you build today carries forward to tomorrow."
          ],
          callout: {
            label: "Picture it", tone: "picture",
            text: "Four rooms in one building: a hallway for a quick word, a project room with last week's whiteboard still up, a print shop for finished documents, and a library for deep digging."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            note: "Chat \u00b7 Projects \u00b7 Artifacts \u00b7 Research"
          }
        },
        {
          kind: "Chat",
          title: "Chat is for work that starts and ends in one session",
          body: [
            "Chat is the default entry point, an unstructured conversation. Use it for one-off questions, quick drafts, exploratory prompting, and tasks you will not repeat.",
            "Memory plus past-chat search can carry key context into new sessions, but Chat does not give you a Project's standing instructions and curated knowledge base."
          ],
          predict: {
            q: "What is the sign that a workstream has outgrown Chat?",
            a: "You find yourself opening a new Chat by pasting the same background paragraph you pasted last week."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            active: ["chat"],
            note: "A Chat is saved to your history and can be continued later."
          },
          model: { row: 1 }
        },
        {
          kind: "Projects",
          title: "Projects set the context once",
          body: [
            "Projects solve the most common productivity drain in AI-assisted professional work: re-explaining the same background every session.",
            "Set the context once in the Project's standing instructions and knowledge base. Every conversation that follows starts with that context already in place."
          ],
          callout: {
            label: "What makes a project worth building", tone: "rule",
            text: "The task recurs, the background context is stable, and the output format is consistent. If any two of those conditions hold, a Project saves more time than it costs to build."
          },
          example: "A Project holds three things:\n\u2022 Standing instructions: what Claude should know and do consistently across every conversation in this space\n\u2022 Knowledge base: documents, policies, and reference files uploaded once\n\u2022 Conversation history: its own conversation list. Conversations share the Project's instructions and knowledge base, but they do not share context with each other.",
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            active: ["proj"],
            note: "Projects are persistent workspaces."
          },
          model: { row: 2 }
        },
        {
          kind: "Artifacts",
          title: "Artifacts are for deliverables, not replies",
          body: [
            "Artifacts are the right output format when the result is a deliverable rather than a conversational reply. An Artifact appears as a separate, editable block alongside the chat.",
            "Use Artifacts for draft documents, data tables, formatted reports, and code. Use inline responses for answers you will act on within the conversation."
          ],
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            active: ["art"],
            note: "A separate, editable block alongside the chat."
          },
          model: { row: 3 }
        },
        {
          kind: "Research",
          title: "Research goes further than web search",
          body: [
            "Regular Chat can search the web: web search is available on all Claude plans as a per-chat toggle in the chat input.",
            "Research goes further: it runs multi-step searches across multiple sources and synthesizes them (available on paid plans)."
          ],
          callout: {
            label: "Notice", tone: "notice",
            text: "On Team and Enterprise plans, an Owner or Primary Owner must first enable web search for the workspace before members can switch it on."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            active: ["res"],
            note: "Deep investigation across a range of sources."
          },
          model: { row: 4 }
        },
        {
          kind: "Selection logic",
          title: "Read the task, then pick the entry point",
          body: [
            "One-off question or quick task, no plan to reuse: Chat. Recurring work with stable context requirements: Project.",
            "A deliverable the recipient will open and read: Artifact. Deep multi-source investigation or synthesis: Research."
          ],
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            tags: [
              { on: "chat", text: "one-off", hot: true },
              { on: "proj", text: "recurring", hot: true },
              { on: "art", text: "deliverable", hot: true },
              { on: "res", text: "multi-source", hot: true }
            ],
            note: "Quick current-information lookups: web search in Chat."
          }
        }
      ]
    });
    var tab = findPara(prose, /^Chat\s*Projects\s*Artifacts\s*Research$/i);
    if (tab) { tab.insertAdjacentElement("beforebegin", viz); hide(tab); }
    else VZ.mountAfter(prose, /selection logic/i, viz, { fallbackTop: true });
  });

  /* ===================================================================
     Course 03 - Skills and Code Execution (the four-layer model)
     =================================================================== */
  VZ.register(P + "03-claude-platform-and-model-foundations/05-skills-and-code-execution", function (prose) {
    var D = {
      proj: { label: "Projects", sub: "carry context", tone: "violet" },
      skill: { label: "Skills", sub: "define procedures", tone: "green" },
      code: { label: "Code Execution", sub: "verifies computations", tone: "orange" },
      mem: { label: "Memory", sub: "persists continuity", tone: "mint" }
    };
    var ALL = ["proj", "skill", "code", "mem"];
    var viz = VZ.lesson({
      title: "The four-layer model",
      eyebrow: "The capability layer",
      layout: "stack",
      model: {
        kind: "table",
        head: "The four-layer model",
        headers: ["Layer", "What it covers"],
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
          title: "Entry points set where; the capability layer sets what",
          body: [
            "Entry points determine where you work. The capability layer determines what Claude can do within that entry point.",
            "Three features extend Claude's default text-generation behavior: Skills for consistent procedures, Code Execution for verified computation, and Memory for continuity across sessions."
          ],
          callout: {
            label: "Picture it", tone: "picture",
            text: "A kitchen: the project is the stocked pantry, a skill is the recipe card, code execution is the kitchen scale, and memory is the note on the fridge."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            note: "Use any combination based on what the task requires."
          }
        },
        {
          kind: "Layer",
          title: "Projects carry the context",
          body: [
            "Projects carry context: what background knowledge and standing instructions apply to this workstream.",
            "A Project's own configuration is its standing instructions and knowledge base."
          ],
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            active: ["proj"],
            note: "Standing instructions and a knowledge base."
          },
          model: { row: 1 }
        },
        {
          kind: "Layer",
          title: "Skills fix the procedure, not the prose",
          body: [
            "Skills define how a specific task should be executed, consistently, every time. They live at the account level, not inside any one Project, and Claude invokes them automatically when relevant.",
            "Skills reduce variance, but they do not eliminate it."
          ],
          callout: {
            label: "Trust evaluation", tone: "notice",
            text: "A Skill has access to whatever you give Claude access to during the session. Before enabling a third-party Skill, review its source and the permissions it requests."
          },
          example: "A Skill that generates weekly reports in a consistent format will still produce different prose each time it is run. Review stays in your workflow regardless of how well the Skill is configured.",
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            active: ["skill"],
            note: "Built-in Skills cover Excel, Word, PowerPoint, and PDFs."
          },
          model: { row: 2 }
        },
        {
          kind: "Layer",
          title: "Correct, not merely plausible",
          body: [
            "Claude generates prose by producing the most probable next sequence of text. This works well for language tasks.",
            "Code Execution is Claude's sandboxed computation environment: Claude writes and runs code internally, then returns the result. You do not write the code yourself."
          ],
          predict: {
            q: "Without Code Execution, you ask Claude to calculate a projection. What kind of numbers come back?",
            a: "Plausible-looking numbers that may or may not be accurate. Code Execution produces a verified result by running the calculation."
          },
          example: "Use Code Execution instead of asking Claude to calculate when:\n\u2022 Any numeric output will be used or reported (calculations, projections, summaries of figures)\n\u2022 Data needs to be transformed or cleaned (date normalization, deduplication, field formatting)\n\u2022 The output needs to be a chart or visualization\n\u2022 The output needs to be a real downloadable file (.xlsx, .pptx, .docx, .pdf)",
          stage: {
            boxes: pick(D, ALL, { code: { badge: CHECK } }),
            arrows: "none",
            active: ["code"],
            note: "Claude writes and runs the code; you do not."
          },
          model: { row: 3 }
        },
        {
          kind: "Layer",
          title: "Memory carries facts across sessions",
          body: [
            "Memory is for continuity across sessions.",
            "Relevant facts carry forward across sessions without re-entry."
          ],
          stage: {
            boxes: pick(D, ALL, { code: { badge: CHECK } }),
            arrows: "none",
            active: ["mem"],
            note: "Without re-entry."
          },
          model: { row: 4 }
        },
        {
          kind: "Combine",
          title: "Use only the layers the task needs",
          body: [
            "The layers are independent. Use any combination based on what the task requires.",
            "A one-off question needs none of them."
          ],
          predict: {
            q: "A one-off question needs none of the layers. What about a recurring analytical workflow?",
            a: "It might use all four."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            ghost: ["proj", "skill", "code", "mem"],
            note: "A one-off question needs none of them."
          }
        }
      ]
    });
    var first = findPara(prose, /^Layer$/);
    replaceRange(prose, first, /^The layers are independent/i, viz, /four-layer model/i);
    hide(findPara(prose, /^Skills\s*Code Execution$/i));
  });

  /* ===================================================================
     Course 03 - A monthly report that got faster and more accurate
     =================================================================== */
  VZ.register(P + "03-claude-platform-and-model-foundations/07-a-monthly-report-that-got-faster-and-more-accurate-at-the-same-time", function (prose) {
    var D = {
      proj: { label: "Project", sub: "portfolio context + format instructions", tone: "violet" },
      kb: { label: "Knowledge base", sub: "prior reports", tone: "green" },
      skill: { label: "Skill", sub: "report output format", tone: "orange" },
      code: { label: "Code Execution", sub: "numeric calculations", tone: "mint" }
    };
    var ALL = ["proj", "kb", "skill", "code"];
    var BEFORE = [{ k: "Minutes per session", v: "65" }, { k: "Errors found", v: "2, then 1" }];
    var viz = VZ.lesson({
      title: "A monthly report that got faster and more accurate",
      eyebrow: "Illustrative scenario",
      layout: "grid",
      model: { kind: "stats", head: "Per session" },
      steps: [
        {
          kind: "Setup",
          title: "High stakes, but a repeatable structure",
          body: [
            "A business analyst produced a regulatory tracking report once a month.",
            "The task was consistent: take that month's regulatory updates, identify which applied to the portfolio, summarize the implications, and format the output per a defined template."
          ],
          callout: {
            label: "Picture it", tone: "picture",
            text: "Packing for the same monthly trip from an empty suitcase every time, when the same things could stay packed by the door."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            ghost: ["proj", "kb", "skill", "code"],
            note: "The task was high stakes, but with a repeatable structure."
          }
        },
        {
          kind: "Months 1\u20132",
          title: "For two months, every session re-pasted the context",
          body: [
            "For the first two months, she ran the workflow in Chat.",
            "She caught two errors in month one and one in month two, all before the report went out."
          ],
          example: "Each session in Chat, she:\n\u2022 uploaded the regulatory documents\n\u2022 re-pasted the portfolio context\n\u2022 re-typed the format instructions\n\u2022 ran a verification step on every numeric figure",
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            ghost: ["proj", "kb", "skill", "code"],
            tags: [{ on: "proj", text: "each session", hot: true }],
            note: "Each session: uploaded, re-pasted, re-typed."
          },
          model: { stats: BEFORE }
        },
        {
          kind: "Month 3",
          title: "Context and format instructions go into the Project",
          body: [
            "In month three, she rebuilt the workflow using the capability layer.",
            "The portfolio context and standing format instructions went into the Project."
          ],
          stage: {
            boxes: pick(D, ALL, { proj: { badge: CHECK } }),
            arrows: "none",
            active: ["proj"],
            ghost: ["kb", "skill", "code"],
            note: "Portfolio context and standing format instructions."
          },
          model: { stats: BEFORE }
        },
        {
          kind: "Month 3",
          title: "Prior reports go into the knowledge base",
          body: [
            "Prior reports went into the knowledge base.",
            "The question that pointed there: which reference material recurs across sessions?"
          ],
          stage: {
            boxes: pick(D, ALL, { proj: { badge: CHECK }, kb: { badge: CHECK } }),
            arrows: "none",
            active: ["kb"],
            ghost: ["skill", "code"],
            note: "Reference material that recurs."
          },
          model: { stats: BEFORE }
        },
        {
          kind: "Month 3",
          title: "A Skill holds the report output format",
          body: [
            "She enabled a Skill for the report output format.",
            "The question that pointed there: which parts of this task are the same every time?"
          ],
          stage: {
            boxes: pick(D, ALL, { proj: { badge: CHECK }, kb: { badge: CHECK }, skill: { badge: CHECK } }),
            arrows: "none",
            active: ["skill"],
            ghost: ["code"],
            note: "The same every time."
          },
          model: { stats: BEFORE }
        },
        {
          kind: "Month 3",
          title: "Numeric calculations move to Code Execution",
          body: [
            "Numeric calculations moved to Code Execution.",
            "The question that pointed there: which outputs need to be computed correctly, not just \"sound right\"?"
          ],
          predict: {
            q: "With the calculations in Code Execution, did she keep her verification step?",
            a: "Yes. The verification step still ran."
          },
          stage: {
            boxes: pick(D, ALL, { proj: { badge: CHECK }, kb: { badge: CHECK }, skill: { badge: CHECK }, code: { badge: CHECK } }),
            arrows: "none",
            active: ["code"],
            note: "Computed correctly, not just \"sound right\"."
          },
          model: { stats: BEFORE }
        },
        {
          kind: "Months 3\u20138",
          title: "Faster and more accurate at the same time",
          body: [
            "The time per session dropped from 65 minutes to 30, and the verification step still ran.",
            "No errors were found in months three through eight."
          ],
          stage: {
            boxes: pick(D, ALL, { proj: { badge: CHECK }, kb: { badge: CHECK }, skill: { badge: CHECK }, code: { badge: CHECK } }),
            arrows: "none",
            note: "From 65 minutes to 30."
          },
          model: { stats: [{ k: "Minutes per session", v: "30" }, { k: "Errors found", v: "none (months 3\u20138)" }] }
        }
      ]
    });
    var lead = findPara(prose, /^\(Illustrative Scenario\)$/i);
    if (lead) lead.insertAdjacentElement("afterend", viz);
    else VZ.mountAfter(prose, /monthly report that got faster/i, viz, { fallbackTop: true });
  });

  /* ===================================================================
     Course 04 - Choosing a Claude model: where to start, how to adjust
     =================================================================== */
  VZ.register(P + "04-choosing-the-right-claude-model/01-choosing-a-claude-model-for-knowledge-workers", function (prose) {
    var D = {
      fable: { label: "Fable", sub: "Heaviest usage", tone: "violet" },
      opus: { label: "Opus", sub: "Heavy usage", tone: "orange" },
      sonnet: { label: "Sonnet", sub: "Moderate usage", tone: "green" },
      haiku: { label: "Haiku", sub: "Lightest usage", tone: "mint" }
    };
    var ALL = ["fable", "opus", "sonnet", "haiku"];
    var viz = VZ.lesson({
      title: "When to adjust the model or effort",
      eyebrow: "Model: how capable \u00b7 Effort: how thorough",
      layout: "stack",
      model: {
        kind: "table",
        head: "Change one setting at a time, starting with effort",
        headers: ["If you notice", "Change"],
        rows: [
          ["Instructions get missed, or long work wraps up before it's finished", "Raise effort"],
          ["Claude has all the pertinent context, you've raised effort, and the result still isn't at the quality you need", "Switch to a larger model"],
          ["Responses become more verbose without improving the quality, or the scope expands past what you asked for", "Lower effort"],
          ["Results stay at the quality you need after you've lowered effort, and you still want quicker responses", "Try a less capable model"]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Start with Opus, then adjust two settings",
          body: [
            "Claude comes in four models: Fable, Opus, Sonnet, and Haiku. They differ in capability, speed, and how much of your usage limit they use.",
            "For most knowledge work, we recommend starting with Opus. From there, you can adjust two settings: the model and its effort level."
          ],
          callout: {
            label: "Picture it", tone: "picture",
            text: "A car: the model is the gear you're in, effort is how hard you press the pedal. Try the pedal before you change gear."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            active: ["opus"],
            tags: [{ on: "opus", text: "start here", hot: true }],
            note: "Listed in the order you see them in the model menu."
          }
        },
        {
          kind: "Misses the mark",
          title: "Missed instructions? Raise effort first",
          body: [
            "If a result isn't right, first check that your prompt and files gave Claude what it needed. Then change one setting at a time, starting with effort.",
            "Raise effort if instructions get missed, or long work wraps up before it's finished."
          ],
          callout: {
            label: "If Sonnet is your default", tone: "notice",
            text: "Some plans and organizations start you on Sonnet. If that's your default, start there. The same approach applies: raise effort first, then switch to a more capable model if the result still falls short."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            active: ["opus"],
            ghost: ["haiku"],
            tags: [{ on: "opus", text: "raise effort", hot: true }],
            note: "Raise it, and Claude thinks longer, makes more tool calls, and checks more of its work."
          },
          model: { row: 1 }
        },
        {
          kind: "Misses the mark",
          title: "Full context and still short? Switch to a larger model",
          body: [
            "Switch to a larger model if Claude has all the pertinent context, you've raised effort, and the result still isn't at the quality you need.",
            "Start the effort at the default and adjust up and down as you need to."
          ],
          example: "If your hardest projects still fall short after you raise effort on Opus, try the same task on Fable and compare the results.",
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            active: ["fable"],
            ghost: ["haiku"],
            tags: [{ on: "fable", text: "larger model", hot: true }, { on: "opus", text: "raise effort" }],
            note: "Fable: for your toughest challenges."
          },
          model: { row: 2 }
        },
        {
          kind: "More than you need",
          title: "Verbose or out of scope? Lower effort",
          body: [
            "Lower effort if responses become more verbose without improving the quality, or the scope expands past what you asked for.",
            "Lower it, and Claude takes a quicker, more direct pass and comes back sooner."
          ],
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            active: ["opus"],
            ghost: ["haiku"],
            tags: [{ on: "opus", text: "lower effort", hot: true }],
            note: "Then see if these problems are fixed."
          },
          model: { row: 3 }
        },
        {
          kind: "More than you need",
          title: "Quality holds? Try a less capable model",
          body: [
            "Try a less capable model if results stay at the quality you need after you've lowered effort, and you still want quicker responses.",
            "Compare the results before you rely on it."
          ],
          callout: {
            label: "Notice", tone: "notice",
            text: "Haiku isn't as effective for complex work, and isn't recommended as a default."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            active: ["sonnet"],
            ghost: ["haiku"],
            tags: [{ on: "sonnet", text: "less capable", hot: true }, { on: "opus", text: "lower effort" }],
            note: "Sonnet answers faster and uses less of your usage limit than Opus."
          },
          model: { row: 4 }
        },
        {
          kind: "Usage",
          title: "A more capable model can cost less per task",
          body: [
            "The model determines what each token costs; effort affects how many tokens a task uses.",
            "The cost that matters more is the cost per task. A more capable model often finishes a difficult task in fewer turns."
          ],
          example: "Illustrative\n\u2022 A clearly defined task: less capable model, 1 turn (costs less); more capable model, 1 turn.\n\u2022 A long or ambiguous task: less capable model, 6 turns; more capable model, 2 turns (costs less).",
          predict: {
            q: "To use less of your limit, why lower effort before switching to a less capable model?",
            a: "Switching to a less capable model changes both cost and capability. Lowering effort changes cost while keeping the model's judgment and reasoning intact."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "none",
            active: ["opus", "sonnet"],
            ghost: ["haiku"],
            note: "This is one reason we recommend starting on Opus."
          }
        }
      ]
    });
    var junk = [
      /^Diagram:/i, /^Model\s*how capable$/i, /High.*Fable.*Low.*Sonnet.*Opus.*Start/,
      /^Effort\s*how thorough$/i, /^Illustrative$/i, /^A clearly defined task$/i,
      /^A long or ambiguous task$/i, /^Less capable model\s*\d+\s*turn/i
    ];
    var anchor = findPara(prose, /^Diagram: starting from Opus/i);
    if (anchor) anchor.insertAdjacentElement("beforebegin", viz);
    else VZ.mountAfter(prose, /how to adjust/i, viz, { fallbackTop: true });
    kids(prose).forEach(function (e) {
      if (e.tagName !== "P") return;
      var t = txt(e);
      if (junk.some(function (re) { return re.test(t); })) hide(e);
    });
  });

  /* ===================================================================
     Course 05 - Anatomy of an Effective Prompt (the component stack)
     =================================================================== */
  VZ.register(P + "05-prompting-and-task-execution/02-anatomy-of-an-effective-prompt", function (prose) {
    var D = {
      role: { label: "Role", sub: "who you want Claude to be", tone: "violet" },
      ctx: { label: "Context", sub: "what Claude cannot know", tone: "green" },
      task: { label: "Task", sub: "one primary verb", tone: "orange" },
      cons: { label: "Constraints", sub: "the boundaries", tone: "mint" },
      fmt: { label: "Output format", sub: "the shape of the result" }
    };
    var ALL = ["role", "ctx", "task", "cons", "fmt"];
    var viz = VZ.lesson({
      title: "The component stack",
      eyebrow: "Five components",
      layout: "stack",
      model: {
        kind: "code",
        head: "The checklist",
        lines: [
          "Role           who you want Claude to be for this task",
          "Context        the background Claude cannot know unless you provide it",
          "Task           the specific action: one primary verb, stated unambiguously",
          "Constraints    length, tone, what to include, what to leave out, what to avoid",
          "Output format  the shape of the result"
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Most weak prompts are missing a component",
          body: [
            "A strong prompt is built from components, and most weak prompts are missing one or more of them.",
            "Naming the components turns prompting from guesswork into a checklist you can run before sending any non-trivial request."
          ],
          callout: {
            label: "Picture it", tone: "picture",
            text: "Briefing a contractor: who you're hiring, what the site is like, the job itself, the rules to work within, and what the finished result should look like."
          },
          predict: {
            q: "Of the five components, which one do professionals most often omit?",
            a: "Context: the background Claude cannot know unless you provide it. Context gaps are the single most common reason a prompt underperforms for new users."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            ghost: ALL,
            note: "Five components carry almost all the weight in a professional prompt."
          }
        },
        {
          kind: "Component",
          title: "Role sets vocabulary, depth, and assumptions",
          body: [
            "Role is who you want Claude to be for this task.",
            "Role sets the vocabulary, depth, and assumptions Claude brings."
          ],
          example: "a financial analyst \u2022 an editor \u2022 a policy reviewer",
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            active: ["role"],
            ghost: ["ctx", "task", "cons", "fmt"],
            note: "Who Claude is for this task."
          },
          model: { highlight: [1] }
        },
        {
          kind: "Component",
          title: "Context is the background Claude cannot know",
          body: [
            "The audience, the situation, prior decisions, the source material.",
            "Unless you connect a source through a Connector, Claude cannot see your inbox, your org chart, or last week's meeting."
          ],
          callout: {
            label: "Notice", tone: "notice",
            text: "This is the component professionals most often omit. Missing context produces generic output."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            activeArrows: [["role", "ctx"]],
            active: ["ctx"],
            ghost: ["task", "cons", "fmt"],
            note: "Anything that lives only in your head is a context gap."
          },
          model: { highlight: [2] }
        },
        {
          kind: "Component",
          title: "Task: one primary verb, stated unambiguously",
          body: [
            "The specific action, stated as a clear instruction.",
            "An ambiguous task verb produces the wrong action."
          ],
          example: "\"Summarize,\" \"compare,\" \"draft,\" \"identify\"",
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            activeArrows: [["ctx", "task"]],
            active: ["task"],
            ghost: ["cons", "fmt"],
            note: "One primary verb."
          },
          model: { highlight: [3] }
        },
        {
          kind: "Component",
          title: "Constraints keep the output usable",
          body: [
            "The boundaries: length, tone, what to include, what to leave out, what to avoid.",
            "Constraints are how you keep the output usable without heavy editing. Absent constraints produce output that is the wrong length or tone."
          ],
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            activeArrows: [["task", "cons"]],
            active: ["cons"],
            ghost: ["fmt"],
            note: "Usable without heavy editing."
          },
          model: { highlight: [4] }
        },
        {
          kind: "Component",
          title: "State the format up front and save an iteration",
          body: [
            "The shape of the result: a table, a bulleted list, a three-paragraph memo, a draft email.",
            "Stating the format up front saves an iteration."
          ],
          stage: {
            boxes: pick(D, ALL, { fmt: { badge: CHECK } }),
            arrows: "auto",
            activeArrows: [["cons", "fmt"]],
            active: ["fmt"],
            note: "All five components, made explicit."
          },
          model: { highlight: [5] }
        },
        {
          kind: "In practice",
          title: "Not every prompt needs all five",
          body: [
            "A quick question needs a task and maybe a constraint. A client deliverable needs all five.",
            "The skill is noticing which components a given task requires."
          ],
          callout: {
            label: "Rule of thumb", tone: "rule",
            text: "The components are also a diagnostic checklist: hold a disappointing prompt against the component stack and the gap usually becomes obvious."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            active: ["task"],
            ghost: ["role", "ctx", "fmt"],
            note: "A quick question: a task and maybe a constraint."
          },
          model: { highlight: [3, 4] }
        }
      ]
    });
    var first = findPara(prose, /^Component$/);
    replaceRange(prose, first, /^Not every prompt needs all five/i, viz, /the component stack/i);
  });

  /* ===================================================================
     Course 05 - A Worked Build (the strong prompt, clause by clause)
     =================================================================== */
  VZ.register(P + "05-prompting-and-task-execution/03-a-worked-build", function (prose) {
    var D = {
      role: { label: "Role", sub: "", tone: "violet" },
      ctx: { label: "Context", sub: "and audience", tone: "green" },
      task: { label: "Task", sub: "", tone: "orange" },
      cons: { label: "Constraint", sub: "", tone: "mint" },
      fmt: { label: "Format", sub: "" }
    };
    var ALL = ["role", "ctx", "task", "cons", "fmt"];
    function done(ids) {
      var o = {};
      ids.forEach(function (id) { o[id] = { badge: CHECK }; });
      return o;
    }
    var viz = VZ.lesson({
      title: "A Worked Build",
      eyebrow: "Weak prompt \u2192 strong prompt",
      layout: "chain",
      model: {
        kind: "code",
        head: "Strong prompt, clause by clause",
        lines: [
          "You are an operations analyst.",
          "I am preparing a one-page update for our regional director,",
          "who cares about throughput and cost, not process detail.",
          "Summarize the attached Q3 operations data,",
          "covering only the three metrics that moved more than",
          "10 percent against target.",
          "Format as a short headline followed by three bullet points,",
          "each one sentence."
        ]
      },
      steps: [
        {
          kind: "Weak prompt",
          title: "Leave everything implicit and the output is unusable",
          body: [
            "Claude produces three plausible paragraphs that could describe almost any company.",
            "No audience, no figures, no format, no sense of what matters."
          ],
          example: "\"Write a summary of our quarterly operations.\"",
          callout: {
            label: "Picture it", tone: "picture",
            text: "Asking a tailor for \"a suit\" with no measurements: you get a perfectly good suit that fits nobody in particular."
          },
          predict: {
            q: "Is that output wrong?",
            a: "The output is not wrong. It is unusable, because the prompt specified almost nothing."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            ghost: ALL,
            note: "Everything left implicit."
          }
        },
        {
          kind: "Role",
          title: "Open with the role",
          body: [
            "The strong prompt opens with the role: \"You are an operations analyst.\"",
            "Same model, same data as the weak prompt. The difference is entirely in the specification."
          ],
          stage: {
            boxes: pick(D, ALL, done(["role"])),
            arrows: "auto",
            activeArrows: [["role", "ctx"]],
            active: ["role"],
            ghost: ["ctx", "task", "cons", "fmt"],
            note: "Same model, same data."
          },
          model: { highlight: [1] }
        },
        {
          kind: "Context",
          title: "Add the context Claude cannot infer",
          body: [
            "Context and audience: a one-page update for the regional director, who cares about throughput and cost, not process detail.",
            "The weak prompt had no audience. This is the context Claude cannot infer."
          ],
          stage: {
            boxes: pick(D, ALL, done(["role", "ctx"])),
            arrows: "auto",
            activeArrows: [["ctx", "task"]],
            active: ["ctx"],
            ghost: ["task", "cons", "fmt"],
            note: "Throughput and cost, not process detail."
          },
          model: { highlight: [2, 3] }
        },
        {
          kind: "Task",
          title: "State one unambiguous task",
          body: [
            "The task: \"Summarize the attached Q3 operations data.\"",
            "The habit to build asks for an unambiguous task."
          ],
          stage: {
            boxes: pick(D, ALL, done(["role", "ctx", "task"])),
            arrows: "auto",
            activeArrows: [["task", "cons"]],
            active: ["task"],
            ghost: ["cons", "fmt"],
            note: "Summarize."
          },
          model: { highlight: [4] }
        },
        {
          kind: "Constraint",
          title: "Constrain the summary to what matters",
          body: [
            "The constraint: cover only the three metrics that moved more than 10 percent against target.",
            "The weak prompt had no figures and no sense of what matters."
          ],
          stage: {
            boxes: pick(D, ALL, done(["role", "ctx", "task", "cons"])),
            arrows: "auto",
            activeArrows: [["cons", "fmt"]],
            active: ["cons"],
            ghost: ["fmt"],
            note: "Three metrics, more than 10 percent against target."
          },
          model: { highlight: [5, 6] }
        },
        {
          kind: "Output format",
          title: "Say what shape comes back",
          body: [
            "The output format: a short headline followed by three bullet points, each one sentence.",
            "The weak prompt had no format. Now all five components are explicit."
          ],
          predict: {
            q: "Same model, same data. How long until the analyst has a usable draft?",
            a: "About two minutes of refining, instead of rebuilding from scratch. The difference is entirely in the specification."
          },
          stage: {
            boxes: pick(D, ALL, done(ALL)),
            arrows: "auto",
            active: ["fmt"],
            note: "Components made explicit."
          },
          model: { highlight: [7, 8] }
        },
        {
          kind: "The habit",
          title: "Thirty seconds of specification saves rounds of correction",
          body: [
            "Before sending any prompt that matters, run the five components in your head: the role, the context it cannot infer, an unambiguous task, the constraints, and the format you want back.",
            "Thirty seconds of specification routinely saves several rounds of correction."
          ],
          stage: {
            boxes: pick(D, ALL, done(ALL)),
            arrows: "auto",
            activeArrows: [["role", "ctx"], ["ctx", "task"], ["task", "cons"], ["cons", "fmt"]],
            note: "Role \u00b7 context \u00b7 task \u00b7 constraint \u00b7 format"
          },
          model: { highlight: [1, 2, 3, 4, 5, 6, 7, 8] }
        }
      ]
    });
    VZ.mountAfter(prose, /^strong prompt/i, viz, { hideFlat: true, fallbackTop: true });
  });

  /* ===================================================================
     Course 05 - Task Decomposition for Complex Requests
     =================================================================== */
  VZ.register(P + "05-prompting-and-task-execution/04-task-decomposition-for-complex-requests", function (prose) {
    var D = {
      single: { label: "Single prompt", sub: "four tasks wearing one sentence" },
      crit: { label: "Derive criteria", sub: "", tone: "green" },
      score: { label: "Score vendors", sub: "", tone: "violet" },
      trade: { label: "Raise trade-offs", sub: "", tone: "orange" },
      rec: { label: "Recommend", sub: "", tone: "mint" }
    };
    var STEPS = ["crit", "score", "trade", "rec"];
    var viz = VZ.lesson({
      title: "The decomposed version",
      eyebrow: "A vendor evaluation",
      layout: "chain",
      model: {
        kind: "table",
        head: "Four tasks wearing one sentence",
        headers: ["In one pass, Claude has to", "Decomposed step"],
        rows: [
          ["invent criteria", "Derive criteria"],
          ["apply them", "Score vendors"],
          ["weigh trade-offs", "Raise trade-offs"],
          ["recommend", "Recommend"]
        ]
      },
      steps: [
        {
          kind: "Single prompt",
          title: "One sentence, four tasks",
          body: [
            "A vendor evaluation is a good example: it is really four tasks wearing one sentence.",
            "In a single prompt, Claude has to invent criteria, apply them, weigh trade-offs, and recommend, all in one pass."
          ],
          example: "\"Evaluate these three vendors and tell me which to pick.\"",
          callout: {
            label: "Picture it", tone: "picture",
            text: "A recipe that says only \"make dinner\", versus four steps you can taste-check as you go."
          },
          predict: {
            q: "What do you get when Claude does all four in one pass?",
            a: "It will do all four shallowly, and you will not see the reasoning behind the recommendation."
          },
          stage: {
            boxes: pick(D, ["single"].concat(STEPS)),
            arrows: "none",
            active: ["single"],
            ghost: STEPS,
            note: "Some requests are too large to specify as a single instruction."
          }
        },
        {
          kind: "Step 1",
          title: "Derive the criteria first",
          body: [
            "From the requirements document, derive the evaluation criteria that matter and weigh them.",
            "Decomposition means splitting a multi-part problem into discrete, ordered steps, then running them in sequence rather than asking for everything at once."
          ],
          stage: {
            boxes: pick(D, STEPS),
            arrows: "auto",
            activeArrows: [["crit", "score"]],
            active: ["crit"],
            note: "Discrete, ordered steps."
          },
          model: { row: 1 }
        },
        {
          kind: "Step 2",
          title: "Wrong criteria get caught before scoring",
          body: [
            "Each step produces a checkable intermediate result.",
            "If the criteria in Step 1 are wrong, you catch it before scoring, not after the recommendation."
          ],
          stage: {
            boxes: pick(D, STEPS, { crit: { badge: CHECK } }),
            arrows: "auto",
            activeArrows: [["score", "trade"]],
            active: ["score"],
            note: "A checkable intermediate result."
          },
          model: { row: 2 }
        },
        {
          kind: "Step 3",
          title: "Each step sees the prior results",
          body: [
            "Decomposition is how you break a complex request into a sequence Claude can execute well.",
            "Keep sequential steps that build on each other in one conversation, so each step sees the prior results."
          ],
          stage: {
            boxes: pick(D, STEPS, { crit: { badge: CHECK }, score: { badge: CHECK } }),
            arrows: "auto",
            activeArrows: [["trade", "rec"]],
            active: ["trade"],
            note: "Steps that build on each other."
          },
          model: { row: 3 }
        },
        {
          kind: "Step 4",
          title: "The recommendation can be audited",
          body: [
            "Decomposition also makes the work auditable, which matters when someone asks how the recommendation was reached.",
            "When a task has several distinct stages, packing it into one prompt produces shallow work on every stage."
          ],
          stage: {
            boxes: pick(D, STEPS, { crit: { badge: CHECK }, score: { badge: CHECK }, trade: { badge: CHECK }, rec: { badge: CHECK } }),
            arrows: "auto",
            active: ["rec"],
            note: "You can see how the recommendation was reached."
          },
          model: { row: 4 }
        },
        {
          kind: "One conversation or several",
          title: "Split conversations only for independent steps",
          body: [
            "Move to a separate conversation when a step is genuinely independent, or when the conversation has grown long enough that early context is degrading.",
            "That judgment connects directly to the context-management skills from Module 1."
          ],
          stage: {
            boxes: pick(D, STEPS, { crit: { badge: CHECK }, score: { badge: CHECK }, trade: { badge: CHECK }, rec: { badge: CHECK } }),
            arrows: "auto",
            activeArrows: [["crit", "score"], ["score", "trade"], ["trade", "rec"]],
            note: "Sequential steps that build on each other: one conversation."
          }
        }
      ]
    });
    VZ.mountAfter(prose, /the decomposed version/i, viz, { hideFlat: true, fallbackTop: true });
  });

  /* ===================================================================
     Course 05 - Decompose a Parallel Case
     =================================================================== */
  VZ.register(P + "05-prompting-and-task-execution/05-decompose-a-parallel-case", function (prose) {
    var D = {
      extract: { label: "Extract", sub: "the substantive changes", tone: "green" },
      confirm: { label: "Confirm", sub: "complete and accurate", tone: "violet" },
      deliv: { label: "Three deliverables", sub: "one foundation", tone: "orange" }
    };
    var ALL = ["extract", "confirm", "deliv"];
    var viz = VZ.lesson({
      title: "Model decomposition",
      eyebrow: "Three deliverables, one foundation",
      layout: "chain",
      model: {
        kind: "table",
        head: "Model decomposition",
        headers: ["Step", "What it does"],
        rows: [
          ["1 \u00b7 Extract", "Extract the substantive changes from the policy document and what each one means in practice."],
          ["2 \u00b7 Confirm", "Confirm the extraction is complete and accurate before building anything on top of it."],
          ["3 \u00b7 Staff announcement", "Draft from the confirmed change list, tuned to a general audience."],
          ["4 \u00b7 FAQ", "Anticipate the questions staff will likely ask about those changes."],
          ["5 \u00b7 Executive briefing", "Compressed down to decisions and impact."]
        ]
      },
      steps: [
        {
          kind: "Scenario",
          title: "One policy change, three deliverables",
          body: [
            "A communications manager needs to turn one dense policy change into three deliverables.",
            "Before reading on, decompose this into an ordered sequence of steps you would run with Claude."
          ],
          example: "Source: a dense 20-page policy change\nDeliverables: an internal announcement \u2022 an FAQ for staff \u2022 a short briefing for executives",
          stage: {
            boxes: pick(D, ALL, { extract: { label: "Step 1", sub: "" }, confirm: { label: "Step 2", sub: "" } }),
            arrows: "auto",
            active: ["deliv"],
            ghost: ["extract", "confirm"],
            note: "A dense 20-page policy change."
          }
        },
        {
          kind: "Step 1",
          title: "Extract the substantive changes first",
          body: [
            "Extract the substantive changes from the policy document and what each one means in practice."
          ],
          stage: {
            boxes: pick(D, ALL, { confirm: { label: "Step 2", sub: "" } }),
            arrows: "auto",
            activeArrows: [["extract", "confirm"]],
            active: ["extract"],
            ghost: ["confirm"],
            note: "The shared, high-stakes extraction."
          },
          model: { row: 1 }
        },
        {
          kind: "Step 2",
          title: "Confirm it before building on it",
          body: [
            "Confirm the extraction is complete and accurate before building anything on top of it.",
            "Steps 1 and 2 build a verified foundation that the three deliverables all draw on."
          ],
          callout: {
            label: "Picture it", tone: "picture",
            text: "One foundation under three houses: if the foundation is off, all three lean the same way."
          },
          predict: {
            q: "Why confirm the extraction before drafting anything?",
            a: "Drafting any deliverable before the change list is confirmed risks propagating the same misreading into three documents."
          },
          stage: {
            boxes: pick(D, ALL, { confirm: { badge: CHECK } }),
            arrows: "auto",
            activeArrows: [["confirm", "deliv"]],
            active: ["confirm"],
            note: "A verified foundation."
          },
          model: { row: 2 }
        },
        {
          kind: "Step 3",
          title: "The staff announcement comes from the confirmed list",
          body: [
            "Draft the staff announcement from the confirmed change list, tuned to a general audience."
          ],
          stage: {
            boxes: pick(D, ALL, { confirm: { badge: CHECK } }),
            arrows: "auto",
            activeArrows: [["confirm", "deliv"]],
            active: ["deliv"],
            tags: [{ on: "deliv", text: "announcement", hot: true }],
            note: "Tuned to a general audience."
          },
          model: { row: 3 }
        },
        {
          kind: "Step 4",
          title: "The FAQ anticipates staff questions",
          body: [
            "Draft the FAQ, anticipating the questions staff will likely ask about those changes."
          ],
          stage: {
            boxes: pick(D, ALL, { confirm: { badge: CHECK } }),
            arrows: "auto",
            activeArrows: [["confirm", "deliv"]],
            active: ["deliv"],
            tags: [{ on: "deliv", text: "announcement" }, { on: "deliv", text: "FAQ", hot: true }],
            note: "The questions staff will likely ask."
          },
          model: { row: 4 }
        },
        {
          kind: "Step 5",
          title: "The executive briefing compresses to decisions and impact",
          body: [
            "Draft the executive briefing, compressed down to decisions and impact."
          ],
          stage: {
            boxes: pick(D, ALL, { confirm: { badge: CHECK } }),
            arrows: "auto",
            activeArrows: [["confirm", "deliv"]],
            active: ["deliv"],
            tags: [{ on: "deliv", text: "announcement" }, { on: "deliv", text: "FAQ" }, { on: "deliv", text: "briefing", hot: true }],
            note: "Decisions and impact."
          },
          model: { row: 5 }
        },
        {
          kind: "Why this order",
          title: "Sequence the shared, high-stakes extraction first",
          body: [
            "Drafting any deliverable before the change list is confirmed risks propagating the same misreading into three documents.",
            "Sequence the shared, high-stakes extraction first; let the parallel drafts follow."
          ],
          stage: {
            boxes: pick(D, ALL, { deliv: { badge: "!" } }),
            arrows: "auto",
            active: ["deliv"],
            ghost: ["confirm"],
            tags: [{ on: "deliv", text: "announcement" }, { on: "deliv", text: "FAQ" }, { on: "deliv", text: "briefing" }],
            note: "Drafted before the change list is confirmed: the same misreading, three documents."
          },
          model: { row: 2 }
        }
      ]
    });
    VZ.mountAfter(prose, /model decomposition/i, viz, { hideFlat: true, fallbackTop: true });
  });

  /* ===================================================================
     Course 05 - Iterating Prompts to Improve Output (a live cycle)
     =================================================================== */
  VZ.register(P + "05-prompting-and-task-execution/06-iterating-prompts-to-improve-output", function (prose) {
    var D = {
      r1: { label: "Round 1", sub: "", tone: "violet" },
      r2: { label: "Round 2", sub: "", tone: "green" },
      r3: { label: "Round 3", sub: "", tone: "orange" },
      stop: { label: "Stop", sub: "", tone: "mint" }
    };
    var ALL = ["r1", "r2", "r3", "stop"];
    var R1 = "generic, slightly defensive", R2 = "tight, accountable", R3 = "subject line";
    var viz = VZ.lesson({
      title: "A live iteration cycle",
      eyebrow: "Diagnose \u2192 fix one component \u2192 resend",
      layout: "chain",
      model: {
        kind: "table",
        head: "Output deficiencies are prompt diagnostics",
        headers: ["Symptom", "Likely cause", "Fix"],
        rows: [
          ["Output is generic or off-base", "The context was thin", "Add the background Claude could not infer"],
          ["Output answered the wrong question", "The task verb was ambiguous", "Sharpen the instruction"],
          ["Output is the wrong length, tone, or shape", "A constraint or the format was missing", "Add it"],
          ["Output is close but misses on one section", "", "Iterate on that section only; do not discard a draft that is mostly right"]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Diagnose the output, then fix one thing",
          body: [
            "A first draft from Claude rarely lands perfectly. The skill is not rewriting the whole prompt when output disappoints.",
            "It is reading the output to diagnose which component fell short, then fixing that one thing."
          ],
          callout: {
            label: "Picture it", tone: "picture",
            text: "A mechanic who finds the one loose belt and tightens just that, instead of swapping the whole engine."
          },
          stage: {
            boxes: pick(D, ALL),
            arrows: "auto",
            note: "Watch the diagnose-and-fix loop run on one deliberately weak prompt."
          }
        },
        {
          kind: "Round 1",
          title: "A thin prompt gets a generic, defensive email",
          body: [
            "Round 1 prompt: \"Write a follow-up email to the client about the delayed deliverable.\"",
            "The output: a generic, slightly defensive three-paragraph email that does not say when the deliverable will arrive or why it slipped."
          ],
          predict: {
            q: "Which components fell short?",
            a: "The context is thin (no reason, no new date) and there is no tone constraint."
          },
          stage: {
            boxes: pick(D, ALL, { r1: { sub: R1 } }),
            arrows: "auto",
            active: ["r1"],
            note: "No reason, no new date."
          }
        },
        {
          kind: "Round 2",
          title: "Fix the thin context with what Claude could not infer",
          body: [
            "Round 2 adds the background Claude could not infer: \"the two-day delay on the analytics deliverable. The cause was a data-quality issue we have now fixed; new delivery is Thursday.\"",
            "Change the one component the output told you to change, resend, and compare."
          ],
          stage: {
            boxes: pick(D, ALL, { r1: { sub: R1 } }),
            arrows: "auto",
            activeArrows: [["r1", "r2"]],
            active: ["r2"],
            tags: [{ on: "r2", text: "context", hot: true }],
            note: "The reason and the new date."
          },
          model: { row: 1 }
        },
        {
          kind: "Round 2",
          title: "Add the missing tone constraint",
          body: [
            "The same prompt adds the constraints: \"Tone: accountable, not over-apologetic. Keep it under 120 words.\"",
            "The output: a tight, accountable note with the cause, the new date, and a confident close."
          ],
          example: "Round 2 prompt\n\"Write a follow-up to the client about the two-day delay on the analytics deliverable. The cause was a data-quality issue we have now fixed; new delivery is Thursday. Tone: accountable, not over-apologetic. Keep it under 120 words.\"",
          stage: {
            boxes: pick(D, ALL, { r1: { sub: R1 }, r2: { sub: R2 } }),
            arrows: "auto",
            active: ["r2"],
            tags: [{ on: "r2", text: "context" }, { on: "r2", text: "tone", hot: true }],
            note: "Under 120 words."
          },
          model: { row: 3 }
        },
        {
          kind: "Round 3",
          title: "Close but missing one section? Fix only that",
          body: [
            "Round 2 diagnosis: strong; only the subject line is missing.",
            "Round 3 prompt: \"Good. Add a subject line that signals resolution, not just delay.\""
          ],
          callout: {
            label: "Notice", tone: "notice",
            text: "When you rewrite the entire prompt, you lose the parts that worked and you cannot tell which change fixed the problem."
          },
          stage: {
            boxes: pick(D, ALL, { r1: { sub: R1 }, r2: { sub: R2 }, r3: { sub: R3 } }),
            arrows: "auto",
            activeArrows: [["r2", "r3"]],
            active: ["r3"],
            tags: [{ on: "r2", text: "context" }, { on: "r2", text: "tone" }],
            note: "No round threw away working text."
          },
          model: { row: 4 }
        },
        {
          kind: "Knowing when to stop",
          title: "Stop when a round brings marginal change",
          body: [
            "Three rounds, each changing exactly the component the previous output exposed. By round three the improvement was marginal, the signal to stop.",
            "Iteration has converged when each additional round produces marginal change rather than improvement."
          ],
          predict: {
            q: "Once rounds bring only marginal change, should you keep prompting?",
            a: "No. At that point, further prompting yields less than a quick manual edit. The goal is a usable result, not a perfect prompt."
          },
          stage: {
            boxes: pick(D, ALL, { r1: { sub: R1 }, r2: { sub: R2 }, r3: { sub: R3 }, stop: { sub: "marginal change", badge: CHECK } }),
            arrows: "auto",
            activeArrows: [["r3", "stop"]],
            active: ["stop"],
            note: "Recognizing diminishing returns is part of the skill."
          }
        }
      ]
    });
    VZ.mountAfter(prose, /a live iteration cycle/i, viz, { hideFlat: true, fallbackTop: true });
  });
})();
