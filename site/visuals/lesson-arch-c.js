/* Study Lab VZ.lesson upgrades: claude-architect courses 08-11
   (introduction to subagents, product foundations, deployment architecture,
   delivery methodology). Shape copied from lesson-ref.js.
   Every label, number, sentence, example and predict answer below is taken
   from that lesson's .md. The only added wording is each PICTURE IT metaphor,
   which is labelled as one. */
(function () {
  "use strict";
  if (!window.VZ || !VZ.lesson) return;
  var K = "claude-architect/";

  /* ================= 08 Introduction to subagents ================= */

  /* 08.1 - how a subagent runs: separate context -> starting context ->
     works alone -> only a summary returns */
  VZ.register(K + "08-introduction-to-subagents/01-what-are-subagents", function (prose) {
    function box(id, label, sub, tone, badge) {
      return { id: id, label: label, sub: sub, tone: tone, badge: badge };
    }
    var viz = VZ.lesson({
      title: "How a subagent runs",
      eyebrow: "Focused helpers",
      layout: "chain",
      model: {
        kind: "table",
        head: "How a subagent works",
        headers: ["Step", "What happens"],
        rows: [
          ["Separate context", "Subagents spin up a separate context window."],
          ["Starting context", "A custom system prompt from your configuration file, plus a task description."],
          ["Works on its own", "It reads files, runs searches, edits code -- whatever it needs to do."],
          ["Summary returns", "Only a summary comes back to your main conversation."],
          ["Transcript file", "The rest of the subagent's conversation is saved in a separate transcript file."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Every tool call fills the main context window",
          body: [
            "Every time you chat with Claude Code, you're adding to the main context window. Every tool call, every file read, every search result gets stored there.",
            "That space is finite, and once it fills up, Claude starts losing track of earlier parts of the conversation."
          ],
          stage: {
            boxes: [
              box("main", "Main context window", "a finite space", "green"),
              box("sub", "Subagent", "", "violet"),
              box("summary", "Summary", "", "orange")
            ],
            arrows: "auto",
            active: ["main"],
            ghost: ["sub", "summary"],
            note: "Every tool call, every file read, every search result gets stored here."
          }
        },
        {
          kind: "Step 1",
          title: "A subagent gets its own context window",
          body: [
            "Subagents solve this by spinning up a separate context window.",
            "Think of them as focused helpers: each one runs in its own conversation context window, does its work, and returns a summary to the main thread."
          ],
          callout: {
            label: "Picture it",
            text: "Like sending a colleague to the archive. They open every box down there; you get back one note with the answer."
          },
          stage: {
            boxes: [
              box("main", "Main context window", "", "green"),
              box("sub", "Subagent", "separate context window", "violet"),
              box("summary", "Summary", "", "orange")
            ],
            arrows: "auto",
            activeArrows: [["main", "sub"]],
            active: ["sub"],
            ghost: ["summary"],
            note: "Claude Code delegates the task."
          },
          model: { row: 1 }
        },
        {
          kind: "Step 2",
          title: "It starts with a system prompt and a task description",
          body: [
            "The subagent's starting context includes a custom system prompt from your configuration file that defines the subagent's role and behavior.",
            "It also gets a task description, based on what you asked for."
          ],
          predict: {
            q: "Who writes the subagent's task description?",
            a: "The parent agent, based on what you asked for."
          },
          stage: {
            boxes: [
              box("main", "Main context window", "", "green"),
              box("sub", "Subagent", "separate context window", "violet"),
              box("summary", "Summary", "", "orange")
            ],
            arrows: "auto",
            activeArrows: [["main", "sub"]],
            active: ["sub"],
            ghost: ["summary"],
            tags: [{ on: "sub", text: "system prompt" }, { on: "sub", text: "task", hot: true }],
            note: "The system prompt defines the subagent's role and behavior."
          },
          model: { row: 2 }
        },
        {
          kind: "Step 3",
          title: "It does the digging in its own context",
          body: [
            "The subagent then works on its own. It reads files, runs searches, edits code -- whatever it needs to do.",
            "The intermediate steps -- all the file reads, searches, and tool calls -- stay isolated and never clutter your main conversation."
          ],
          example: "Which service handles refunds?\n\u2022 Without a subagent: Claude might read 15 files, run several searches, and trace through multiple function calls. All of that fills your context window.\n\u2022 With a subagent: the Explore subagent spins up, does all that digging in its own context, and hands back a focused answer.",
          stage: {
            boxes: [
              box("main", "Main context window", "", "green"),
              box("sub", "Subagent", "separate context window", "violet", "15"),
              box("summary", "Summary", "", "orange")
            ],
            arrows: "auto",
            active: ["sub"],
            ghost: ["summary"],
            tags: [{ on: "sub", text: "system prompt" }, { on: "sub", text: "task", hot: true }],
            note: "15 files read, all inside the subagent's context."
          },
          model: { row: 3 }
        },
        {
          kind: "Step 4",
          title: "Only a summary comes back",
          body: [
            "When it's done, only a summary comes back to your main conversation.",
            "This means your main context stays clean. You get the answer without all the noise of the journey it took to find it."
          ],
          predict: {
            q: "After the refunds question, what does your main context window record?",
            a: "Only the question and the summary -- not the 15 files that were read along the way."
          },
          stage: {
            boxes: [
              box("main", "Main context window", "", "green"),
              box("sub", "Subagent", "separate context window", "violet", "15"),
              box("summary", "Summary", "a focused answer", "orange")
            ],
            arrows: "auto",
            activeArrows: [["sub", "summary"]],
            active: ["summary"],
            note: "It returns a summary to the main thread."
          },
          model: { row: 4 }
        },
        {
          kind: "Tradeoff",
          title: "The journey goes to a transcript, not your context",
          body: [
            "Claude Code saves the rest of the subagent's conversation in a separate transcript file.",
            "The tradeoff is that your main conversation doesn't see how the subagent reached its conclusions."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "The less noise in your main context, the longer and more effectively you can work."
          },
          stage: {
            boxes: [
              box("main", "Main context window", "", "green"),
              box("sub", "Subagent", "separate transcript file", "violet", "15"),
              box("summary", "Summary", "a focused answer", "orange")
            ],
            arrows: "auto",
            active: ["summary"],
            ghost: ["sub"],
            note: "Your main context stays clean."
          },
          model: { row: 5 }
        }
      ]
    });
    VZ.mountAfter(prose, /Why Subagents Matter/i, viz, { fallbackTop: true });
  });

  /* 08.2 - the subagent file, field by field */
  VZ.register(K + "08-introduction-to-subagents/02-creating-a-subagent", function (prose) {
    var parts = [
      ["scope", "Scope", "violet"], ["name", "name", "green"], ["desc", "description", "green"],
      ["tools", "tools", "green"], ["model", "model", "green"], ["color", "color", "green"],
      ["prompt", "System prompt", "orange"]
    ];
    function boxes(subs) {
      subs = subs || {};
      return parts.map(function (p) {
        return { id: p[0], label: p[1], sub: subs[p[0]] || "", tone: p[2] };
      });
    }
    var viz = VZ.lesson({
      title: "A subagent is one markdown file",
      eyebrow: "The config file",
      layout: "grid",
      model: {
        kind: "code",
        head: "A typical subagent config",
        lines: [
          "---",
          "name: code-quality-reviewer",
          "description: Use this agent when you need to review recently written or modified code for quality, security, and best practice compliance.",
          "tools: Bash, Glob, Grep, Read, WebFetch, WebSearch",
          "model: sonnet",
          "color: purple",
          "---",
          "",
          "You are an expert code reviewer specializing in quality assurance, security best practices, and",
          "adherence to project standards. Your role is to thoroughly examine recently written or modified code",
          "and identify issues that could impact reliability, security, maintainability, or performance."
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Frontmatter tells Claude when to use it and how it behaves",
          body: [
            "Custom subagents specialize in specific tasks -- like reviewing code, writing tests, or checking documentation.",
            "They are defined as markdown files with YAML frontmatter that tell Claude when to use the subagent and how the subagent should behave."
          ],
          callout: {
            label: "Picture it",
            text: "Like a job posting: a title, when to call this person, what they may touch, and then the job description itself."
          },
          stage: {
            boxes: boxes(),
            arrows: "none",
            note: "You still choose a scope, tools, a model, and a color."
          },
          model: { highlight: [1, 2, 3, 4, 5, 6, 7] }
        },
        {
          kind: "Scope",
          title: "Where you save it decides who can use it",
          body: [
            "A file in .claude/agents/ is project-level: available only in the current project.",
            "A file in ~/.claude/agents/ is user-level: shared across all projects on your machine."
          ],
          predict: {
            q: "You want a subagent in every project on your machine. Where does the file go?",
            a: "In ~/.claude/agents/. User-level subagents are shared across all projects on your machine."
          },
          stage: {
            boxes: boxes({ scope: ".claude/agents/" }),
            arrows: "none",
            active: ["scope"],
            note: "The config file is saved in the folder for the scope you chose."
          }
        },
        {
          kind: "name",
          title: "The name is how you reference it",
          body: [
            "name is a unique identifier for the subagent.",
            "This is how you reference it, either by asking Claude directly or by typing @agent-code-quality-reviewer in your message."
          ],
          example: "name: code-quality-reviewer\nReference it by typing @agent-code-quality-reviewer in your message.",
          stage: {
            boxes: boxes({ name: "code-quality-reviewer" }),
            arrows: "none",
            active: ["name"]
          },
          model: { highlight: [2] }
        },
        {
          kind: "description",
          title: "The description decides when Claude delegates",
          body: [
            "description controls when Claude decides to use the subagent. This must be a single line (use escaped newline characters \\n if you need breaks).",
            "If you want Claude to delegate tasks to the subagent without you explicitly asking, include the word \"proactively\" in the description field."
          ],
          example: "description: Proactively suggest running this agent after major code changes...",
          predict: {
            q: "The subagent is not being used when you expect it to be. What do you go back and check?",
            a: "The description. Adding more specific examples and trigger scenarios helps Claude understand when to delegate work to your subagent."
          },
          stage: {
            boxes: boxes({ desc: "a single line" }),
            arrows: "none",
            active: ["desc"],
            tags: [{ on: "desc", text: "proactively", hot: true }]
          },
          model: { highlight: [3] }
        },
        {
          kind: "tools",
          title: "Give it only the tools its job needs",
          body: [
            "tools lists which tools the subagent can access. Think about what your subagent actually needs.",
            "A code reviewer probably does not need edit tools -- it should read and analyze code, not change it. However, you might want to keep execution tools enabled so it can more easily identify pending changes."
          ],
          example: "tools: Bash, Glob, Grep, Read, WebFetch, WebSearch\nNo edit tools: a code reviewer should read and analyze code, not change it.",
          stage: {
            boxes: boxes({ tools: "no edit tools" }),
            arrows: "none",
            active: ["tools"]
          },
          model: { highlight: [4] }
        },
        {
          kind: "model + color",
          title: "Choose a model, then a color",
          body: [
            "Haiku is best for fast, lightweight tasks. Sonnet is a good middle ground between speed and depth. Opus is best for complex analysis. Inherit uses whatever model your main conversation is running.",
            "Finally, you pick a color. This shows up in the UI so you can quickly tell which subagent is active."
          ],
          stage: {
            boxes: boxes({ model: "sonnet", color: "purple" }),
            arrows: "none",
            active: ["model", "color"]
          },
          model: { highlight: [5, 6] }
        },
        {
          kind: "Body",
          title: "Everything below the frontmatter is the system prompt",
          body: [
            "The body of the markdown file (everything below the YAML frontmatter) is the system prompt. This is where you give the subagent its instructions.",
            "A well-written system prompt is the difference between a useful subagent and one that misses the point. Be specific about what the subagent should look for and how it should structure its output."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "If the agents folder didn't exist when your session started, restart Claude Code first to load the new subagent."
          },
          stage: {
            boxes: boxes({ prompt: "the body of the file" }),
            arrows: "none",
            active: ["prompt"]
          },
          model: { highlight: [9, 10, 11] }
        }
      ]
    });
    VZ.mountAfter(prose, /The Config File/i, viz, { fallbackTop: true });
  });

  /* 08.3 - how config data flows: description -> main agent -> input prompt ->
     subagent -> structured output */
  VZ.register(K + "08-introduction-to-subagents/03-designing-effective-subagents", function (prose) {
    function stage(o) {
      var s = o.subs || {};
      return {
        boxes: [
          { id: "desc", label: "Description", sub: s.desc || "", tone: "green" },
          { id: "main", label: "Main agent", sub: s.main || "", tone: "violet" },
          { id: "sub", label: "Subagent", sub: s.sub || "", tone: "violet" },
          { id: "out", label: "Output", sub: s.out || "", tone: "orange" }
        ],
        arrows: "auto",
        activeArrows: o.arrows || [],
        active: o.active || [],
        tags: o.tags || [],
        note: o.note
      };
    }
    var viz = VZ.lesson({
      title: "Four fixes for a subagent that wanders",
      eyebrow: "From config to report",
      layout: "chain",
      model: {
        kind: "table",
        head: "Four characteristics of effective subagents",
        headers: ["Characteristic", "What it does"],
        rows: [
          ["Specific descriptions", "Controls when the subagent is launched and what instructions it receives."],
          ["Structured output", "The subagent knows when it's done and returns information the main thread can use."],
          ["Obstacle reporting", "A section in the output format for workarounds, quirks, and problems, so the main thread doesn't have to rediscover them."],
          ["Limited tool access", "Read-only for research, bash for reviewers, edit/write only for agents that should change code."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "A poorly configured subagent wanders",
          body: [
            "A subagent that's poorly configured will wander, run too long, or produce output the main agent can't use.",
            "The fixes come down to four things: writing good descriptions, defining an output format, reporting obstacles, and limiting tool access."
          ],
          callout: {
            label: "Picture it",
            text: "Like hiring a contractor: the ad decides who gets called, the brief says what to do, and a report form tells them when the job is done."
          },
          stage: stage({})
        },
        {
          kind: "Description",
          title: "The description decides which subagent launches",
          body: [
            "When you send a message to the main context window agent, the name and description of every available subagent are included in the system prompt.",
            "This is how the main agent decides which subagent to launch and when."
          ],
          stage: stage({
            subs: { desc: "name + description" }, active: ["desc"], arrows: [["desc", "main"]],
            note: "Better control over when it gets triggered? Tweak the name and description."
          }),
          model: { row: 1 }
        },
        {
          kind: "Description",
          title: "The description also shapes the input prompt",
          body: [
            "When the main agent launches a subagent, it writes an input prompt to kick off the task. It uses the description as guidance for writing that prompt.",
            "So the description doesn't just control when a subagent runs -- it shapes what the subagent is told to do."
          ],
          example: "Code review subagent:\n\u2022 Generic description \u2192 input prompt: \"use git diff to find the current changes.\"\n\u2022 Add \"You must tell the agent precisely which files you want it to review\" \u2192 the input prompt lists the actual files to review.",
          predict: {
            q: "You add \"return sources that can be cited\" to a web search subagent's description. What changes?",
            a: "The main agent includes that instruction when delegating the task."
          },
          stage: stage({
            subs: { main: "writes the input prompt" }, active: ["main"], arrows: [["main", "sub"]],
            tags: [{ on: "sub", text: "input prompt", hot: true }]
          }),
          model: { row: 1 }
        },
        {
          kind: "Output format",
          title: "An output format tells the subagent when it's done",
          body: [
            "The single most important improvement you can make to a subagent is defining an output format in its system prompt.",
            "It creates natural stopping points, and it prevents the subagent from running too long."
          ],
          example: "Provide your review in a structured format:\n1. Summary\n2. Critical Issues\n3. Major Issues\n4. Minor Issues\n5. Recommendations\n6. Approval Status",
          predict: {
            q: "Without a defined output, what do subagents tend to do?",
            a: "They struggle to decide when enough research has been done and tend to run much longer than necessary."
          },
          stage: stage({
            subs: { out: "a structured format" }, active: ["out"], arrows: [["sub", "out"]],
            tags: [{ on: "sub", text: "input prompt" }],
            note: "Once every section is filled in, the subagent knows it can stop."
          }),
          model: { row: 2 }
        },
        {
          kind: "Obstacles",
          title: "Ask for obstacles, or the main thread rediscovers them",
          body: [
            "When a subagent discovers a workaround during its work, those details need to appear in the summary it returns.",
            "If they don't, the main thread has to rediscover the same solutions on its own, which wastes time and tokens."
          ],
          example: "7. Obstacles Encountered: setup issues, workarounds discovered or environment quirks. Commands that needed a special flag or configuration. Dependencies or imports that caused problems.",
          stage: stage({
            subs: { out: "a structured format" }, active: ["out"],
            tags: [{ on: "sub", text: "input prompt" }, { on: "out", text: "obstacles", hot: true }],
            note: "Add an \"Obstacles Encountered\" section to the output template."
          }),
          model: { row: 3 }
        },
        {
          kind: "Tools",
          title: "Give each subagent only the tools its job needs",
          body: [
            "Not every subagent needs access to every tool. Think about what a subagent actually needs to do, and only give it the tools required for that job.",
            "This prevents unintended side effects, and it makes each subagent's role clearer when you have several of them."
          ],
          example: "\u2022 Research / read-only: Glob, Grep, and Read. Cannot accidentally modify files.\n\u2022 Code reviewer: Bash to run git diff, but no Edit or Write.\n\u2022 Styling / code modification: Edit and Write, because its job is to change your code.",
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "Together the four turn a subagent into a focused, predictable worker that finishes on time and reports back clearly."
          },
          stage: stage({
            subs: { sub: "only the tools it needs", out: "a structured format" }, active: ["sub"],
            tags: [{ on: "sub", text: "input prompt" }, { on: "out", text: "obstacles" }]
          }),
          model: { row: 4 }
        }
      ]
    });
    VZ.mountAfter(prose, /How Subagent Config Data Gets Used/i, viz, { fallbackTop: true });
  });

  /* ================= 09 Product foundations ================= */

  /* 09.1 - the agentic loop: Observe -> Plan -> Act -> Verify -> back to Observe */
  VZ.register(K + "09-product-foundations/01-what-claude-code-is-and-how-it-behaves-in-a-codebase", function (prose) {
    function stage(o) {
      var s = o.subs || {};
      return {
        boxes: [
          { id: "obs", label: "Observe", sub: s.obs || "", tone: "green" },
          { id: "plan", label: "Plan", sub: s.plan || "", tone: "green" },
          { id: "act", label: "Act", sub: s.act || "", tone: "violet" },
          { id: "ver", label: "Verify", sub: s.ver || "", tone: "orange" }
        ],
        arrows: "auto",
        activeArrows: o.arrows || [],
        active: o.active || [],
        tags: o.tags || [],
        note: o.note
      };
    }
    var viz = VZ.lesson({
      title: "Observe \u2192 Plan \u2192 Act \u2192 Verify",
      eyebrow: "The agentic loop",
      layout: "chain",
      model: {
        kind: "table",
        head: "What each step does",
        headers: ["Step", "What it does"],
        rows: [
          ["Observe", "Reads the relevant files, terminal context, and project history."],
          ["Plan", "Breaks the task into steps: which files to touch, which commands to run, and in what order."],
          ["Act", "Edits files, runs bash commands, calls tools. Every action is logged and visible in the terminal."],
          ["Verify", "Surfaces the result and waits for your approval."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Claude Code works inside the codebase, in a loop",
          body: [
            "Most AI tools sit outside the work. Claude Code sits inside it.",
            "Claude Code doesn't generate code and stop. It works in a loop until the task is complete or you pause it."
          ],
          callout: {
            label: "Picture it",
            text: "Like a mechanic: look under the hood, decide the fix, do it, start the engine to check, and go round again if it still rattles."
          },
          predict: {
            q: "A chat interface answers questions and generates text. What can Claude Code do that it can't?",
            a: "It reads and writes files directly, runs bash commands, and edits across the codebase. It maintains session context and keeps working until the task is done."
          },
          stage: stage({ note: "The loop runs until the task is done or you pause it." })
        },
        {
          kind: "Step 1",
          title: "Observe: it looks before it plans",
          body: [
            "Reads the relevant files, terminal context, and project history. Builds an understanding of the current state before planning anything.",
            "It does not assume the structure of your project; it looks first."
          ],
          example: "In practice: it greps the codebase, opens the files it judges relevant, and reads recent terminal output.",
          stage: stage({ subs: { obs: "files, terminal, history" }, active: ["obs"], arrows: [["obs", "plan"]] }),
          model: { row: 1 }
        },
        {
          kind: "Step 2",
          title: "Plan: it decides the steps and their order",
          body: [
            "Breaks the task into steps. Decides which files to touch, which commands to run, and in what order.",
            "For larger tasks it can surface the plan for your review before acting, so you approve the approach rather than reacting to changes after they land."
          ],
          stage: stage({ subs: { plan: "which files, which commands" }, active: ["plan"], arrows: [["plan", "act"]] }),
          model: { row: 2 }
        },
        {
          kind: "Step 3",
          title: "Act: every action is real and logged",
          body: [
            "Edits files, runs bash commands, calls tools. Every action is logged and visible in the terminal, not simulated output in a chat window.",
            "Each tool call is a real operation on the machine. You see the diff, the command, and its output, which is what makes the work auditable rather than opaque."
          ],
          stage: stage({
            subs: { act: "edits, bash, tools" }, active: ["act"], arrows: [["act", "ver"]],
            tags: [{ on: "act", text: "logged", hot: true }]
          }),
          model: { row: 3 }
        },
        {
          kind: "Step 4",
          title: "Verify: it checks with you before it keeps going",
          body: [
            "Surfaces the result and waits for your approval.",
            "You stay in control of the cycle."
          ],
          predict: {
            q: "Failed test? Unexpected output? What does Claude Code do next?",
            a: "It feeds that back into a fresh Observe pass and tries again, until the task is done or you pause it."
          },
          stage: stage({
            subs: { ver: "surfaces the result" }, active: ["ver"],
            tags: [{ on: "ver", text: "your approval", hot: true }]
          }),
          model: { row: 4 }
        },
        {
          kind: "Loop",
          title: "Verify feeds back into Observe",
          body: [
            "If something needs correcting, it loops back to Observe.",
            "The loop doesn't stop until the task is done or you pause it."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "Every tool call (file edit, bash command, search) is logged and reviewable. That's what makes autonomous operation safe to authorize."
          },
          stage: stage({
            subs: { obs: "a fresh Observe pass" }, active: ["obs"],
            tags: [{ on: "obs", text: "loops back", hot: true }],
            note: "It feeds that back into a fresh Observe pass and tries again."
          }),
          model: { row: 1 }
        }
      ]
    });
    VZ.mountAfter(prose, /reads, plans, acts/i, viz, { fallbackTop: true });
  });

  /* ================= 10 Deployment architecture ================= */

  /* 10.1 - four questions, asked in this order; the answers do the narrowing */
  VZ.register(K + "10-deployment-architecture/01-deployment-decision-framework", function (prose) {
    function stage(o) {
      var s = o.subs || {};
      return {
        boxes: [
          { id: "ent", label: "Enterprise direct", sub: s.ent || "", tone: "violet" },
          { id: "bed", label: "Amazon Bedrock", sub: s.bed || "", tone: "green" },
          { id: "ver", label: "Google Vertex AI", sub: s.ver || "", tone: "green" },
          { id: "fou", label: "Microsoft Foundry", sub: s.fou || "", tone: "green" }
        ],
        arrows: "none",
        active: o.active || [],
        ghost: o.ghost || [],
        tags: o.tags || [],
        note: o.note
      };
    }
    var viz = VZ.lesson({
      title: "Four questions, asked in this order",
      eyebrow: "The four paths",
      layout: "grid",
      model: {
        kind: "table",
        head: "The decision drivers",
        headers: ["Question", "What the answer points to"],
        rows: [
          ["Where do cloud commitments sit?", "An AWS EDP, GCP CUD, or Azure MACC is the single strongest pull toward the matching cloud path."],
          ["How does procurement want to buy?", "Seat-based through a new Anthropic contract, or PAYG through a cloud marketplace vendor."],
          ["What does the compliance posture demand?", "Zero data retention is Enterprise direct only. Own tenancy and regions points to Bedrock or Vertex."],
          ["Who manages users and budgets?", "Built in on Enterprise direct. On the cloud paths: IAM plus cloud cost tooling, or an LLM gateway."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "The path sets the rails before anyone writes a prompt",
          body: [
            "Where the client's Claude Code traffic runs determines who bills them, how users authenticate, where usage data lands, and which features exist at all.",
            "Procurement signs against the billing route, security reviews the auth model, and finance builds chargeback on the cost-tracking surface."
          ],
          callout: {
            label: "Picture it",
            text: "Same train, four sets of rails. Once the track is laid, switching means pulling it up."
          },
          predict: {
            q: "On a standard 30-day activation, when does this recommendation land?",
            a: "In pre-kickoff, the two weeks before Day 0, alongside the security questionnaire and org-level setup, not in a mid-engagement change request."
          },
          stage: stage({ note: "The CLI is identical on every path. What changes is everything around it." })
        },
        {
          kind: "Question 1",
          title: "Cloud commitments are the strongest pull",
          body: [
            "A committed-spend agreement the client needs to burn down, an AWS EDP, GCP CUD, or Azure MACC, is the single strongest pull toward the matching cloud path.",
            "Spend that counts against the commitment is money the client considers already spent. Ask procurement, not just IT."
          ],
          stage: stage({ subs: { bed: "AWS EDP", ver: "GCP CUD", fou: "Azure MACC" } }),
          model: { row: 1 }
        },
        {
          kind: "Question 2",
          title: "The buying route sets the timeline",
          body: [
            "Seat-based subscription through a new Anthropic contract, or PAYG through a cloud marketplace vendor they already have on paper?",
            "This decides timelines as much as architecture."
          ],
          example: "Many enterprises can approve:\n\u2022 marketplace spend in days\n\u2022 a new vendor in months",
          stage: stage({
            subs: { ent: "seat-based contract", bed: "PAYG billing through AWS", ver: "billing through GCP", fou: "billing through Azure" }
          }),
          model: { row: 2 }
        },
        {
          kind: "Question 3",
          title: "Zero data retention means Enterprise direct only",
          body: [
            "If the client requires zero data retention, that is Enterprise direct only.",
            "If they require traffic to stay inside their own cloud tenancy and regions, that points to Bedrock or Vertex. Get the security questionnaire early."
          ],
          stage: stage({
            subs: {
              ent: "the only path eligible for ZDR", bed: "traffic stays in the client's AWS account",
              ver: "global, multi-region, regional endpoints", fou: "routes to Anthropic-operated infrastructure"
            },
            active: ["ent"],
            note: "Foundry, unlike Bedrock and Vertex, changes the data residency conversation."
          }),
          model: { row: 3 }
        },
        {
          kind: "Question 4",
          title: "Out of the box on Enterprise direct; built by the client on cloud paths",
          body: [
            "Enterprise direct gives admins seat management, managed policy settings, and a usage dashboard out of the box.",
            "On the cloud paths the client builds the equivalent from IAM plus cloud cost tooling, or adds an LLM gateway for central auth and budgets."
          ],
          stage: stage({
            subs: { ent: "usage dashboard", bed: "Cost Explorer", ver: "GCP Billing", fou: "Azure Cost Management" }
          }),
          model: { row: 4 }
        },
        {
          kind: "Worked example",
          title: "Meridian Capital: the answers point to Bedrock",
          body: [
            "A financial services client, 800 developers, is activating Claude Code.",
            "EDP burn-down plus AWS-native IAM and CloudTrail fit their stated priorities. Flag that the pending security review could still change the call."
          ],
          example: "Meridian Capital \u00b7 800 developers\n\u2022 Commitments: a three-year AWS EDP with significant unburned commitment\n\u2022 Buying route: the CFO wants AI spend counted against it\n\u2022 Compliance: the security review is still pending\n\u2192 Bedrock, conditional on the security review",
          callout: {
            label: "Working rule",
            tone: "rule",
            text: "The client's existing cloud commitments and compliance posture pick the path. Your job is to surface them before the client picks by default."
          },
          stage: stage({
            subs: { bed: "EDP burn-down, IAM, CloudTrail" },
            active: ["bed"], ghost: ["ent", "ver", "fou"],
            note: "The client's answers do the narrowing."
          }),
          model: { row: 1 }
        },
        {
          kind: "Trade-off",
          title: "Name what the client gives up",
          body: [
            "Every path recommendation is a trade. Saying the trade explicitly is what separates a recommendation from a preference.",
            "A recommendation isn't complete until you've named what the client gives up by taking it."
          ],
          predict: {
            q: "The CIO is ready to sign off on Bedrock but asks: \"What are we giving up versus going direct?\"",
            a: "Name the parity gaps: no bundled Claude on the web, no Anthropic ZDR, WebSearch unavailable, and the client owns model version pinning. Offer a one-page gap memo before sign-off."
          },
          stage: stage({
            subs: { bed: "EDP burn-down, IAM, CloudTrail" },
            active: ["bed"], ghost: ["ent", "ver", "fou"],
            tags: [{ on: "bed", text: "parity gaps", hot: true }]
          })
        }
      ]
    });
    VZ.mountAfter(prose, /Four questions, asked in this order/i, viz, { fallbackTop: true });
  });

  /* 10.3 - Day 1 at the proxy: what sits between the terminal and the model */
  VZ.register(K + "10-deployment-architecture/03-corporate-proxy-configuration", function (prose) {
    function stage(o) {
      return {
        boxes: [
          { id: "term", label: "Developer terminal", sub: "", tone: "green" },
          { id: "proxy", label: o.proxy || "Corporate proxy", sub: o.proxySub || "", tone: "violet" },
          { id: "end", label: "Model endpoint", sub: o.endSub || "", tone: "orange" }
        ],
        arrows: "auto",
        activeArrows: o.arrows || [],
        active: o.active || [],
        ghost: o.ghost || [],
        tags: o.tags || [],
        note: o.note
      };
    }
    var viz = VZ.lesson({
      title: "Day 1 lives or dies at the proxy",
      eyebrow: "Between the terminal and the model",
      layout: "chain",
      model: {
        kind: "code",
        head: "Proxy and TLS environment variables",
        lines: [
          "# Route Claude Code through the corporate proxy",
          "export HTTPS_PROXY=https://proxy.client.com:8080",
          "# HTTP fallback if the proxy has no HTTPS endpoint",
          "export HTTP_PROXY=http://proxy.client.com:8080",
          "# Keep internal hosts off the proxy (comma- or space-separated)",
          "export NO_PROXY=\"localhost,.client.com,169.254.169.254\"",
          "# Trust the corporate root CA directly",
          "export NODE_EXTRA_CA_CERTS=/etc/ssl/corp-root-ca.pem",
          "# Control which trust stores are used (default: system)",
          "export CLAUDE_CODE_CERT_STORE=system"
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "The first support ticket is a network ticket",
          body: [
            "The first support ticket of every enterprise activation is a network ticket.",
            "In practice it means one thing: find out what sits between the developer's terminal and the model endpoint before forty people install at once."
          ],
          callout: {
            label: "Picture it",
            text: "Like a building's mailroom: every outgoing letter passes through it, gets opened and resealed, and only goes to addresses on the approved list."
          },
          predict: {
            q: "Halvern Bank, Week 1, Day 1: every developer's first prompt spins forever. Forty people, zero working installs. Your first move?",
            a: "Get the network team on the call. Ask the two questions that matter: does outbound traffic transit a proxy, and is TLS inspection on?"
          },
          stage: stage({
            proxy: "What sits between?", ghost: ["proxy"],
            note: "The failure mode: forty developers with hanging terminals in the first hour of Week 1."
          })
        },
        {
          kind: "Step 1",
          title: "Route Claude Code through the corporate proxy",
          body: [
            "A corporate proxy routes outbound traffic through the client's network perimeter for monitoring and policy enforcement; you configure Claude Code to pass through it.",
            "Claude Code respects the standard proxy environment variables."
          ],
          example: "Halvern Bank's network team confirms: all outbound traffic transits proxy.halvern.net:8080.",
          stage: stage({ proxySub: "HTTPS_PROXY", active: ["proxy"], arrows: [["term", "proxy"]] }),
          model: { highlight: [1, 2] }
        },
        {
          kind: "Step 2",
          title: "Proxy variables live in the OS, not in settings files",
          body: [
            "Proxy env vars are OS-level and cannot be set via Claude Code's settings files.",
            "NO_PROXY keeps internal hosts off the proxy."
          ],
          predict: {
            q: "How do you roll the fix out to forty machines?",
            a: "Push HTTPS_PROXY and NO_PROXY via MDM: Jamf or Kandji on macOS, registry policy on Windows. Every existing machine picks it up, and new machines get it on enroll."
          },
          callout: {
            label: "Notice",
            tone: "notice",
            text: "SOCKS proxies are not supported. Claude Code can't speak NTLM or Kerberos directly; an LLM gateway that handles enterprise auth becomes the answer."
          },
          stage: stage({
            proxySub: "HTTPS_PROXY", active: ["term"],
            tags: [{ on: "term", text: "MDM", hot: true }]
          }),
          model: { highlight: [2, 6] }
        },
        {
          kind: "Step 3",
          title: "\u201cSelf-signed certificate in chain\u201d means the proxy is working",
          body: [
            "TLS-inspecting proxies like Zscaler or Netskope re-sign traffic with the corporate root CA.",
            "Claude Code trusts the OS system trust store by default, so on a well-managed fleet this usually just works. When it doesn't, the corporate root certificate isn't where Node can see it."
          ],
          predict: {
            q: "A developer suggests a flag he found on Stack Overflow: NODE_TLS_REJECT_UNAUTHORIZED=0. Use it as a temporary unblock?",
            a: "No. Point NODE_EXTRA_CA_CERTS at the corporate root CA. Any suggestion of turning off TLS checks fails the client's own security review, and it should."
          },
          stage: stage({
            proxySub: "HTTPS_PROXY", active: ["proxy"],
            tags: [{ on: "term", text: "MDM" }, { on: "proxy", text: "TLS inspection", hot: true }]
          }),
          model: { highlight: [7, 8] }
        },
        {
          kind: "Step 4",
          title: "Hand over the allowlist with a reason per domain",
          body: [
            "The network team will ask which domains this thing needs.",
            "Handing them the list in the first meeting, with rationale per domain, is the difference between a same-week approval and a three-week change request."
          ],
          example: "\u2022 api.anthropic.com: Claude API requests on the direct path, and the WebFetch domain safety check on every path\n\u2022 claude.ai \u00b7 platform.claude.com: account authentication\n\u2022 downloads.claude.ai: native installer, auto-updater, and plugin executable downloads",
          callout: {
            label: "Notice",
            tone: "notice",
            text: "Block api.anthropic.com on a Bedrock deployment and WebFetch fails even though model traffic flows fine, unless settings disable the preflight."
          },
          stage: stage({
            proxySub: "HTTPS_PROXY", endSub: "on the allowlist", active: ["end"], arrows: [["proxy", "end"]],
            tags: [{ on: "term", text: "MDM" }, { on: "proxy", text: "TLS inspection" }, { on: "end", text: "allowlist", hot: true }],
            note: "Verify the final posture with /status inside Claude Code."
          })
        }
      ]
    });
    VZ.mountAfter(prose, /first support ticket/i, viz, { fallbackTop: true });
  });

  /* 10.4 - a proxy passes traffic; a gateway understands it */
  VZ.register(K + "10-deployment-architecture/04-llm-gateway-pattern", function (prose) {
    function stage(o) {
      return {
        boxes: [
          { id: "dev", label: "Developers", sub: "", tone: "green" },
          { id: "mid", label: o.mid || "LLM gateway", sub: o.midSub || "", tone: "violet" },
          { id: "prov", label: o.prov || "Provider", sub: o.provSub || "", tone: "orange" }
        ],
        arrows: "auto",
        activeArrows: o.arrows || [],
        active: o.active || ["mid"],
        tags: o.tags || [],
        note: o.note
      };
    }
    var viz = VZ.lesson({
      title: "A proxy passes traffic. A gateway understands it.",
      eyebrow: "Proxy vs. gateway",
      layout: "chain",
      model: {
        kind: "table",
        head: "What a gateway provides",
        headers: ["Capability", "What it does"],
        rows: [
          ["Centralised authentication", "Provider credentials live in one place the platform team controls."],
          ["Per-team cost attribution", "Session headers map each request to a team token."],
          ["Budget enforcement", "Rate limits and spend caps per team, before the model call is made."],
          ["Model routing", "Switch providers or model versions behind a stable endpoint."],
          ["Compliance audit logging", "Every model interaction logged in the client's own stack."]
        ]
      },
      steps: [
        {
          kind: "Proxy",
          title: "A proxy forwards traffic it cannot read",
          body: [
            "A proxy routes requests from inside the network to an external endpoint. It applies firewall rules, TLS inspection, and egress controls.",
            "It sees packets. It does not understand what is inside them."
          ],
          predict: {
            q: "Enterprise clients with multiple development teams will eventually ask: who is spending what? Can a proxy answer that?",
            a: "No. A proxy cannot answer that question. A gateway can."
          },
          stage: stage({
            mid: "Proxy", midSub: "sees packets",
            note: "A proxy has no concept of a team, a budget, or a provider."
          })
        },
        {
          kind: "Gateway",
          title: "A gateway understands model traffic",
          body: [
            "A gateway parses the request, applies auth policy, attributes cost to a team, enforces rate limits, logs the interaction, and routes to the right provider.",
            "The proxy gets traffic out of the building. The gateway governs what happens to it."
          ],
          callout: {
            label: "Picture it",
            text: "A proxy is the door out of the building. A gateway is the front desk: it checks your badge, bills your team, and knows your budget."
          },
          stage: stage({ midSub: "parses the request", note: "A gateway has a team, a budget, and a provider." })
        },
        {
          kind: "Capability 1",
          title: "Credentials live in one place",
          body: [
            "Provider credentials live in one place the platform team controls. Developers hold short-lived gateway tokens.",
            "Credential rotation happens once, centrally, not across every developer machine."
          ],
          example: "export ANTHROPIC_BASE_URL=https://llm-gateway.client.com\nexport ANTHROPIC_AUTH_TOKEN=team-token-from-gateway\nexport CLAUDE_CODE_SKIP_BEDROCK_AUTH=1\nThe skip-auth flags: Claude Code stops signing requests itself because the gateway injects provider credentials server-side.",
          stage: stage({ midSub: "parses the request", tags: [{ on: "dev", text: "token", hot: true }] }),
          model: { row: 1 }
        },
        {
          kind: "Capability 2",
          title: "Session headers say which team spent what",
          body: [
            "Session headers map each request to a team token.",
            "The gateway answers who spent what without parsing request bodies or estimating from cloud invoices."
          ],
          example: "X-Claude-Code-Session-Id: the current Claude Code session\nX-Claude-Code-Agent-Id: requests from subagents\nX-Claude-Code-Parent-Agent-Id: links a subagent to its parent\n\u2192 A session that spawns five subagents still rolls up correctly into a single team's cost report.",
          callout: {
            label: "Notice",
            tone: "notice",
            text: "Non-technical leads: you do not configure these headers. Claude Code sends them automatically. The gateway reads them."
          },
          stage: stage({
            midSub: "parses the request", arrows: [["dev", "mid"]],
            tags: [{ on: "dev", text: "token" }, { on: "dev", text: "headers", hot: true }]
          }),
          model: { row: 2 }
        },
        {
          kind: "Capability 3",
          title: "Budgets are enforced before the model call",
          body: [
            "Rate limits and spend caps applied per team at the request boundary, before the model call is made.",
            "This is an enforcement feature, not a reporting feature."
          ],
          stage: stage({ midSub: "parses the request", tags: [{ on: "mid", text: "spend caps", hot: true }] }),
          model: { row: 3 }
        },
        {
          kind: "Capability 4",
          title: "One stable endpoint, any provider behind it",
          body: [
            "Switch providers or model versions behind a stable endpoint.",
            "A client running Bedrock and Vertex side by side presents both through one base URL."
          ],
          example: "export ANTHROPIC_BEDROCK_BASE_URL=https://llm-gateway.client.com/bedrock\nexport ANTHROPIC_VERTEX_BASE_URL=https://llm-gateway.client.com/vertex",
          predict: {
            q: "The client swaps providers. How many developer machines need a change?",
            a: "None. No developer machine changes required on a provider swap."
          },
          stage: stage({
            midSub: "parses the request", prov: "Bedrock + Vertex", provSub: "one base URL",
            active: ["prov"], arrows: [["mid", "prov"]]
          }),
          model: { row: 4 }
        },
        {
          kind: "Capability 5",
          title: "The audit log lives in the client's own stack",
          body: [
            "Every model interaction logged in the client's own stack.",
            "On cloud paths where OTel telemetry to Anthropic defaults off, the gateway audit log is where observability comes from."
          ],
          callout: {
            label: "Positioning principle",
            tone: "rule",
            text: "Every enterprise client with more than one team will eventually ask who is spending what. Recommend a gateway before they ask, not after the first invoice surprises someone."
          },
          stage: stage({
            midSub: "parses the request", prov: "Bedrock + Vertex", provSub: "one base URL",
            tags: [{ on: "mid", text: "audit log", hot: true }]
          }),
          model: { row: 5 }
        }
      ]
    });
    VZ.mountAfter(prose, /The distinction that matters/i, viz, { fallbackTop: true });
  });

  /* ================= 11 Delivery methodology ================= */

  /* 11.1 - the qualification filter: one candidate through four criteria */
  VZ.register(K + "11-delivery-methodology/01-use-case-identification-and-qualification", function (prose) {
    var ids = ["vol", "cx", "ms", "rd"];
    var labels = { vol: "Volume", cx: "Complexity", ms: "Measurability", rd: "Developer readiness" };
    function stage(o) {
      var pass = o.pass || [];
      return {
        boxes: ids.map(function (id) {
          return { id: id, label: labels[id], sub: "", tone: id === "ms" ? "orange" : "green",
                   badge: pass.indexOf(id) >= 0 ? "\u2713" : "" };
        }),
        arrows: "auto",
        activeArrows: o.arrows || [],
        active: o.active || [],
        ghost: o.ghost || [],
        tags: o.tags || [],
        note: o.note
      };
    }
    function at(id) { return [{ on: id, text: "migration", hot: true }]; }
    var viz = VZ.lesson({
      title: "Not every use case earns a pilot",
      eyebrow: "The qualification filter",
      layout: "chain",
      model: {
        kind: "table",
        head: "Four criteria for a pilot-worthy use case",
        headers: ["Criterion", "Means"],
        rows: [
          ["Volume", "The task recurs frequently enough to generate meaningful data in 30 days."],
          ["Complexity", "Claude adds real leverage, not just speed."],
          ["Measurability", "You can capture a baseline before Day 1."],
          ["Developer readiness", "The team is willing to change their workflow, not just try a tool."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Two types of gain. One survives a CIO readout.",
          body: [
            "Marginal gain does the same work faster. The unit of work doesn't change, and the gains are hard to isolate from other factors in a 30-day window.",
            "Structural gain changes what work is possible. The unit of work itself shifts, and the ROI case is measurable before Day 30 and defensible at the readout."
          ],
          example: "Structural: a task that required a team of four and six weeks now requires two developers and two weeks.\nMarginal: autocomplete, boilerplate generation, inline documentation.",
          callout: {
            label: "Picture it",
            text: "A faster typist is a marginal gain. A printing press is a structural one: the job itself changes."
          },
          stage: stage({ note: "Then run each candidate through these four criteria before committing to a pilot scope." })
        },
        {
          kind: "Criterion 1",
          title: "Volume: frequent enough to generate data in 30 days",
          body: [
            "Volume means the task recurs frequently enough to generate meaningful data in 30 days.",
            "A one-off project doesn't qualify regardless of complexity."
          ],
          example: "Arvana Technologies, a 60-developer engineering team. Candidate: a Java-to-Spring Boot migration the team has been scoping for eight months.",
          stage: stage({ active: ["vol"], tags: at("vol"), arrows: [["vol", "cx"]] }),
          model: { row: 1 }
        },
        {
          kind: "Criterion 2",
          title: "Complexity: Claude adds leverage, not just speed",
          body: [
            "Complexity means Claude adds real leverage, not just speed.",
            "If a junior developer could do the task in an afternoon, Claude's contribution is marginal. If it takes a senior engineer three weeks, there's structural gain available."
          ],
          predict: {
            q: "Arvana's other proposal: use Claude Code to add unit tests to a codebase that already has 82% coverage. Does it qualify?",
            a: "No. 82% coverage is already high. Claude adds speed, not structural change. No meaningful baseline gap to close."
          },
          stage: stage({ active: ["cx"], tags: at("cx"), pass: ["vol"], arrows: [["cx", "ms"]] }),
          model: { row: 2 }
        },
        {
          kind: "Criterion 3",
          title: "Measurability: no baseline before Day 1, no ROI at Day 30",
          body: [
            "Measurability means you can capture a baseline before Day 1.",
            "If you can't measure it before the pilot starts, you can't close the ROI loop at Day 30. This is non-negotiable."
          ],
          example: "Arvana's baseline: PR cycle time from ticket-to-merge for migration tasks. Directly measurable before the pilot starts, captures the full Claude-assisted loop, and is visible in existing tooling.",
          stage: stage({ active: ["ms"], tags: at("ms"), pass: ["vol", "cx"], arrows: [["ms", "rd"]] }),
          model: { row: 3 }
        },
        {
          kind: "Criterion 4",
          title: "Readiness: the team changes its workflow",
          body: [
            "Developer readiness means the team is willing to change their workflow, not just try a tool.",
            "A pilot where developers use Claude occasionally around their existing habits produces flat metrics. Adoption has to be designed in."
          ],
          example: "Arvana's cohort: 8\u201310 developers who own the migration backlog. Deep signal from the people doing the real work.",
          stage: stage({
            active: ["rd"], tags: at("rd"), pass: ["vol", "cx", "ms", "rd"],
            note: "High volume, pre-scoped, clear structural change. All four qualification criteria met."
          }),
          model: { row: 4 }
        },
        {
          kind: "Rule",
          title: "A weak score on any one criterion is a signal",
          body: [
            "Not every use case that sounds promising passes qualification.",
            "A weak score on any one criterion is a signal to reframe the use case or deprioritize it."
          ],
          predict: {
            q: "A use case scores well on complexity but fails on measurability. Is it a pilot candidate?",
            a: "No. It is not a pilot candidate. It is a risk."
          },
          stage: stage({
            pass: ["cx"], ghost: ["ms"],
            tags: [{ on: "ms", text: "risk", hot: true }],
            note: "Reframe the use case or deprioritize it."
          }),
          model: { row: 3 }
        }
      ]
    });
    VZ.mountAfter(prose, /Two types of gain/i, viz, { fallbackTop: true });
  });

  /* 11.2 - pilot design: four scoping steps, then success criteria before Day 1 */
  VZ.register(K + "11-delivery-methodology/02-pilot-design", function (prose) {
    function stage(o) {
      var s = o.subs || {};
      return {
        boxes: [
          { id: "uc", label: "Use case", sub: s.uc || "", tone: "green" },
          { id: "co", label: "Cohort", sub: s.co || "", tone: "green" },
          { id: "du", label: "Duration", sub: s.du || "", tone: "green" },
          { id: "sc", label: "Scope", sub: s.sc || "", tone: "violet" },
          { id: "cr", label: "Success criteria", sub: s.cr || "", tone: "orange" }
        ],
        arrows: "auto",
        activeArrows: o.arrows || [],
        active: o.active || [],
        tags: o.tags || [],
        note: o.note
      };
    }
    var viz = VZ.lesson({
      title: "A pilot that can't be evaluated is not a pilot",
      eyebrow: "Scoping the pilot",
      layout: "chain",
      model: {
        kind: "table",
        head: "Pilot design decisions",
        headers: ["Decision", "The rule"],
        rows: [
          ["Use case", "Define the target use case precisely."],
          ["Cohort", "Choose the cohort based on ownership, not availability."],
          ["Duration", "At least two complete task cycles (ticket-to-merge) per developer."],
          ["Scope", "Lock the scope before Day 1."],
          ["Success criteria", "Baseline metric, target threshold, measurement method, target date."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "\u201cRun it for a month and see\u201d produces inconclusive data",
          body: [
            "Scope and duration are design decisions, not defaults.",
            "The default \u201crun it for a month and see what happens\u201d produces inconclusive data. Explicit scope and duration produce a closing argument."
          ],
          callout: {
            label: "Picture it",
            text: "Like a science experiment: you fix what you're testing, on whom, and for how long before you start, or the result can't be read."
          },
          stage: stage({})
        },
        {
          kind: "Step 1",
          title: "Define the target use case precisely",
          body: [
            "A pilot needs a scoped use case to produce a defensible answer at Day 30.",
            "The more specific the scope, the cleaner the ROI attribution."
          ],
          example: "Not \u201ccode modernization\u201d but \u201cJava-to-Spring Boot migration of the auth service module.\u201d",
          stage: stage({ subs: { uc: "auth service module" }, active: ["uc"], arrows: [["uc", "co"]] }),
          model: { row: 1 }
        },
        {
          kind: "Step 2",
          title: "Choose the cohort by ownership, not availability",
          body: [
            "The developers actively working on the scoped use case, not those with the most calendar space.",
            "Early adopters and enthusiasts generate high usage data and positive qualitative feedback. But they don't represent the typical developer."
          ],
          predict: {
            q: "Kellner Industries: the C++-to-Rust migration team has 8 developers, and the broader 45-developer org has expressed interest. Who is in the cohort?",
            a: "The 8 developers who own the C++-to-Rust migration backlog. Direct use case ownership: PR data is attributable, baselines are clean, and the Day 30 story is focused."
          },
          stage: stage({ subs: { co: "use case owners" }, active: ["co"], arrows: [["co", "du"]] }),
          model: { row: 2 }
        },
        {
          kind: "Step 3",
          title: "Set the duration by task cycle time",
          body: [
            "Long enough for at least two complete task cycles (ticket-to-merge) per developer.",
            "For most migration work, 25\u201330 days is enough."
          ],
          stage: stage({ subs: { du: "25\u201330 days" }, active: ["du"], arrows: [["du", "sc"]] }),
          model: { row: 3 }
        },
        {
          kind: "Step 4",
          title: "Lock the scope before Day 1",
          body: [
            "Scope creep during a pilot dilutes the ROI story.",
            "If a new use case emerges, log it and protect the original scope."
          ],
          predict: {
            q: "Kellner, Week 2: two developers want to expand the scope to a separate documentation project. What do you do?",
            a: "Log documentation for Phase 2 and protect the migration scope. One strong use case story beats two weak ones."
          },
          stage: stage({ subs: { sc: "before Day 1" }, active: ["sc"], tags: [{ on: "sc", text: "locked", hot: true }] }),
          model: { row: 4 }
        },
        {
          kind: "Before Day 1",
          title: "Success criteria exist before the pilot starts",
          body: [
            "If you don't know what success looks like at Day 30, you can't design the pilot to prove it.",
            "Baseline metric, target threshold, measurement method, target date: all set before Day 1."
          ],
          example: "\u201c25% reduction in PR cycle time\u201d is a claim. \u201cPR cycle time improved\u201d is not.\nFormat: [Metric] will [improve/decrease] by [threshold] compared to the Day 1 baseline by [date].",
          callout: {
            label: "Design rule",
            tone: "rule",
            text: "A success criterion you can't measure before Day 1 is a hypothesis, not a commitment. Set the baseline before the kickoff meeting."
          },
          stage: stage({ subs: { cr: "before the pilot starts" }, active: ["cr"], arrows: [["sc", "cr"]],
                         tags: [{ on: "sc", text: "locked" }] }),
          model: { row: 5 }
        }
      ]
    });
    VZ.mountAfter(prose, /Scope and duration are design/i, viz, { fallbackTop: true });
  });

  /* 11.3 - ROI: baseline before Day 1 -> four categories -> one headline ->
     business translation -> Day 30 scorecard (Voxfield's real numbers) */
  VZ.register(K + "11-delivery-methodology/03-roi-measurement", function (prose) {
    var order = ["base", "cats", "head", "trans", "card"];
    var labels = { base: "Baseline", cats: "Four metrics", head: "Headline metric",
                   trans: "Business translation", card: "Day 30 Scorecard" };
    var tones = { base: "green", cats: "green", head: "violet", trans: "violet", card: "orange" };
    /* the active box shows its sub; every box already passed keeps a check */
    function stage(o) {
      var s = o.subs || {}, upto = order.indexOf(o.at);
      return {
        boxes: order.map(function (id, i) {
          var done = i < upto || (o.doneHere && i === upto);
          return { id: id, label: labels[id], sub: i === upto ? (s[id] || "") : "", tone: tones[id], badge: done ? "\u2713" : "" };
        }),
        arrows: "auto",
        activeArrows: o.arrows || [],
        active: [o.at],
        ghost: order.filter(function (id, i) { return i > upto; }),
        note: o.note
      };
    }
    var BASE = [{ k: "PR cycle time, baseline", v: "8.2 days" }, { k: "Satisfaction, baseline", v: "6.2 / 10" }];
    var DAY28 = BASE.concat([
      { k: "PR cycle time, Day 28", v: "5.4 days" },
      { k: "Satisfaction, Day 28", v: "7.8 / 10" },
      { k: "Lines of code per developer per week", v: "+55%" }
    ]);
    var HEAD = DAY28.concat([{ k: "PR cycle time improvement", v: "34%" }]);
    var TRANS = HEAD.concat([{ k: "Roadmap, this use case", v: "roughly 35%" }]);
    var viz = VZ.lesson({
      title: "What you don't measure before Day 1 you can't prove at Day 30",
      eyebrow: "Voxfield: a 30-day pilot",
      layout: "chain",
      model: { kind: "stats", head: "Voxfield readout" },
      steps: [
        {
          kind: "Concept",
          title: "If you don't have a baseline, you have an anecdote",
          body: [
            "The ROI story is written before Day 1. If you don't have a baseline, you have an anecdote.",
            "A captured baseline is objective data. An estimated baseline is a negotiation."
          ],
          callout: {
            label: "Picture it",
            text: "Like the before photo of a renovation. Take it after the builders arrive and nobody trusts the after shot."
          },
          predict: {
            q: "The pilot starts first. Why not reconstruct the baseline from memory or estimates after the fact?",
            a: "That reconstruction is always contested. Sponsors remember the past as better or worse than it was depending on whether they want the pilot to succeed."
          },
          stage: stage({ at: "base", note: "Baseline capture is the most important data collection moment in the engagement." })
        },
        {
          kind: "Before Day 1",
          title: "Two or three baselines are enough",
          body: [
            "For most Claude Code engagements, two to three data points are enough: PR cycle time from ticket-to-merge, self-reported hours on the task category, and a developer NPS or satisfaction score.",
            "The first two are objective; the third is directional. Capture all three before kickoff."
          ],
          callout: {
            label: "Measurement rule",
            tone: "rule",
            text: "A baseline captured after the pilot starts is already contaminated. Data collection is pre-work, not post-work."
          },
          stage: stage({ at: "base", subs: { base: "captured before kickoff" }, doneHere: true }),
          model: { stats: BASE }
        },
        {
          kind: "Day 28",
          title: "Four categories structure the scorecard",
          body: [
            "These four categories come from the Claude Code enablement playbook.",
            "Use them to structure both the baseline and the Day 30 scorecard."
          ],
          example: "\u2022 Developer Productivity: PR analytics, JIRA, or sprint data\n\u2022 Code Quality: PR review data and static analysis tools\n\u2022 Usage and Adoption: Claude usage analytics\n\u2022 Sentiment and Culture: short surveys (3\u20135 questions)",
          predict: {
            q: "Voxfield, Day 28: PR cycle time 8.2 \u2192 5.4 days, satisfaction 6.2 \u2192 7.8, lines of code per developer per week up 55%. Which metric leads the Day 30 readout?",
            a: "PR cycle time: 34% improvement from 8.2 to 5.4 days. Objective, auditable, directly tied to the use case. Satisfaction is real signal, but soft. Lines of code is misleading: more code faster doesn't mean faster feature delivery."
          },
          stage: stage({ at: "cats", subs: { cats: "productivity, quality, adoption, sentiment" }, arrows: [["base", "cats"]] }),
          model: { stats: DAY28 }
        },
        {
          kind: "Day 30",
          title: "Lead with one headline number",
          body: [
            "Choose the one metric from your four categories that most directly reflects the pilot's use case.",
            "For a migration pilot, this is PR cycle time. For a feature build, it's spec-to-working-code time. State it as a before/after comparison."
          ],
          stage: stage({ at: "head", subs: { head: "PR cycle time" }, arrows: [["cats", "head"]],
                         note: "The CIO can verify it from existing tooling." }),
          model: { stats: HEAD }
        },
        {
          kind: "Day 30",
          title: "Translate it into the sentence the CIO repeats",
          body: [
            "Convert the metric to business language.",
            "The translation is what the CIO quotes."
          ],
          example: "\u201cPR cycle time dropped 34%\u201d becomes \u201cengineering team can ship the equivalent of 1.4x the features in the same sprint.\u201d",
          predict: {
            q: "For Voxfield, which is more defensible: \u201cDevelopers are 34% more productive\u201d, or a statement scoped to the use case?",
            a: "\u201cThe team ships features in 5.4 days that previously took 8.2, equivalent to accelerating the roadmap by roughly 35% for this use case.\u201d \u201c34% more productive\u201d is an overstatement: PR cycle time is one productivity signal, not total developer productivity."
          },
          stage: stage({ at: "trans", subs: { trans: "what the CIO quotes" }, arrows: [["head", "trans"]] }),
          model: { stats: TRANS }
        },
        {
          kind: "Day 30",
          title: "One page: the Day 30 Scorecard",
          body: [
            "A single page with the use case story, the headline metric with before/after, supporting metrics from the other three categories, champion anecdotes, and a proposed Day 60 goal.",
            "This is the Activation Summary deck."
          ],
          callout: {
            label: "Remember",
            tone: "rule",
            text: "The Day 30 readout has one job: give the sponsor a number they can repeat in their next leadership meeting."
          },
          stage: stage({ at: "card", subs: { card: "one page" }, arrows: [["trans", "card"]] }),
          model: { stats: TRANS }
        }
      ]
    });
    VZ.mountAfter(prose, /Baseline capture is the most important/i, viz, { fallbackTop: true });
  });

  /* 11.4 - the adoption curve: Week 1 -> Weeks 2-3 -> Week 3-4 -> Day 30+ */
  VZ.register(K + "11-delivery-methodology/04-phased-rollout-and-change-management", function (prose) {
    function stage(o) {
      var s = o.subs || {};
      return {
        boxes: [
          { id: "w1", label: "Week 1", sub: s.w1 || "", tone: "green" },
          { id: "w23", label: "Weeks 2\u20133", sub: s.w23 || "", tone: "green", badge: o.day || "" },
          { id: "w34", label: "Week 3\u20134", sub: s.w34 || "", tone: "violet" },
          { id: "d30", label: "Day 30+", sub: s.d30 || "", tone: "orange", badge: o.done ? "\u2713" : "" }
        ],
        arrows: "auto",
        activeArrows: o.arrows || [],
        active: o.active || [],
        tags: o.tags || [],
        note: o.note
      };
    }
    var viz = VZ.lesson({
      title: "Adoption is a curve. Every pilot follows it.",
      eyebrow: "From supervised to agentic",
      layout: "chain",
      model: {
        kind: "table",
        head: "The progression",
        headers: ["Phase", "What it looks like"],
        rows: [
          ["Week 1: Supervised use", "Manual approval for every action. Velocity is often slower than without Claude."],
          ["Weeks 2\u20133: Increasing autonomy", "More actions approved in advance, larger task chunks, more plan mode."],
          ["Week 3\u20134: Agentic mode for defined task classes", "Reliable task types handed off with minimal supervision."],
          ["Day 30+: Institutionalized pattern", "Usage is routine, not experimental."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "The phases don't vary much by client. Their duration does.",
          body: [
            "Every Claude Code adoption follows a three-phase curve. The phases don't vary much by client.",
            "The duration and depth of each phase vary a lot."
          ],
          callout: {
            label: "Picture it",
            text: "Like learning to drive: the instructor's hand on the wheel, then quiet streets alone, then the motorway. Nobody starts on the motorway."
          },
          stage: stage({ note: "From supervised to agentic: a predictable progression." })
        },
        {
          kind: "Week 1",
          title: "Week 1 is supervised, and slower",
          body: [
            "Developers run Claude with manual approval for every action. They're building trust in the output and calibrating their prompting style.",
            "Velocity is often slower than without Claude. This is expected."
          ],
          predict: {
            q: "Week 1: usage looks low and output looks inconsistent. Do you intervene with training?",
            a: "No. This is not a signal to intervene with training. It's a signal that calibration is happening. Don't intervene on velocity in Week 1."
          },
          example: "Week 1 interventions: technical calibration, CLAUDE.md setup, first CLAUDE.md commit. Don't push for velocity.",
          stage: stage({ subs: { w1: "manual approval" }, active: ["w1"], tags: [{ on: "w1", text: "week 1 dip", hot: true }] }),
          model: { row: 1 }
        },
        {
          kind: "Weeks 2\u20133",
          title: "More autonomy, and a plateau to watch for",
          body: [
            "Developers begin approving more actions in advance and running Claude on larger task chunks. Plan mode usage increases.",
            "This is where CLAUDE.md quality starts to matter."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "After the Week 1 dip, many developers find a comfortable usage level and stop experimenting. Plateau can look like adoption, but the ceiling is much lower than it should be."
          },
          stage: stage({ subs: { w23: "larger task chunks" }, active: ["w23"], arrows: [["w1", "w23"]],
                         tags: [{ on: "w23", text: "plateau", hot: true }] }),
          model: { row: 2 }
        },
        {
          kind: "Worked example",
          title: "Helios, Day 16: flat cycle time with steady usage",
          body: [
            "Helios Software: Day 16 of a 30-day pilot, 10 developers, a Java-to-Kotlin migration.",
            "PR cycle time is flat compared to baseline. Developers average 45 minutes per day in Claude Code. Prompting patterns haven't changed since Week 1."
          ],
          predict: {
            q: "What does this tell you, and what is the move?",
            a: "The team has plateaued: flat PR cycle time with consistent usage is the plateau signature. Schedule a Code 201 session focused on plan mode and auto-accept for low-risk migration subtasks."
          },
          stage: stage({
            subs: { w23: "larger task chunks" }, active: ["w23"], day: "16",
            tags: [{ on: "w23", text: "plateau", hot: true }],
            note: "Day 16 is not too early. This is exactly when plateau becomes visible."
          }),
          model: { row: 2 }
        },
        {
          kind: "Week 3\u20134",
          title: "Hand off the task types that proved reliable",
          body: [
            "Developers identify specific task types where Claude's output is reliable and hand those off with minimal supervision.",
            "PR cycle time improvement becomes visible here."
          ],
          example: "Helios, after the Code 201 session: Priya's PR cycle time is down 40% from baseline. She runs a 30-minute demo of her CLAUDE.md setup, delegation patterns, and two before/after PR examples. Peer demonstration is the most effective adoption lever.",
          stage: stage({ subs: { w34: "minimal supervision" }, active: ["w34"], arrows: [["w23", "w34"]] }),
          model: { row: 3 }
        },
        {
          kind: "Day 30+",
          title: "Routine, not experimental",
          body: [
            "The team has developed informal norms about what to delegate, how to supervise, and how to brief Claude for new task types.",
            "This is the target state. It can't be forced earlier."
          ],
          callout: {
            label: "Adoption rule",
            tone: "rule",
            text: "A developer who has stopped experimenting is not a success story. Plateau is not adoption."
          },
          stage: stage({ subs: { d30: "the target state" }, active: ["d30"], arrows: [["w34", "d30"]], done: true }),
          model: { row: 4 }
        }
      ]
    });
    VZ.mountAfter(prose, /From supervised to agentic/i, viz, { fallbackTop: true });
  });

  /* 11.7 - the 30-day activation: five phases, each with an exit condition */
  VZ.register(K + "11-delivery-methodology/07-30-day-claude-code-activation", function (prose) {
    var order = ["pre", "w1", "w23", "w4", "d30"];
    var labels = { pre: "Pre-kickoff", w1: "Week 1", w23: "Weeks 2 to 3", w4: "Week 4", d30: "Day 30" };
    var tones = { pre: "green", w1: "green", w23: "green", w4: "violet", d30: "orange" };
    function stage(o) {
      var at = order.indexOf(o.at);
      return {
        boxes: order.map(function (id, i) {
          return { id: id, label: labels[id], sub: id === o.at ? (o.sub || "") : "", tone: tones[id],
                   badge: at >= 0 && i < at ? "\u2713" : "" };
        }),
        arrows: "auto",
        activeArrows: at > 0 ? [[order[at - 1], o.at]] : [],
        active: o.at ? [o.at] : [],
        tags: o.tags || [],
        note: o.note
      };
    }
    var viz = VZ.lesson({
      title: "Five phases, each with an exit condition",
      eyebrow: "The 30-day shape",
      layout: "chain",
      model: {
        kind: "table",
        head: "Phase gates",
        headers: ["Phase", "Exit condition"],
        rows: [
          ["Pre-kickoff discovery", "Baseline captured, CLAUDE.md drafted, cohort confirmed, kickoff date set."],
          ["Week 1: Onboarding sprint", "Full cohort is active, no installation blockers outstanding."],
          ["Weeks 2 to 3: Active pilot", "At least half the cohort has moved past supervised mode; champion candidate identified."],
          ["Week 4: Ramp and showcase prep", "Readout sent, champion briefed, four artifacts complete."],
          ["Day 30: Showcase and readout", "Sponsor in the room. If the sponsor is not available, reschedule."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "A rhythm with phase gates, not a task list",
          body: [
            "The activation arc is not a project plan with tasks. It is a rhythm with phase gates.",
            "Knowing when to exit each phase is as important as knowing what to do in it."
          ],
          callout: {
            label: "Picture it",
            text: "Like locks on a canal: the boat rises to the next level only when the gate in front of it opens."
          },
          stage: stage({ note: "Each phase has a clear job and a clear exit condition." })
        },
        {
          kind: "Phase 1",
          title: "Pre-kickoff: baseline captured, CLAUDE.md drafted",
          body: [
            "Use case qualification, cohort selection and availability confirmation, and baseline data collection from version control.",
            "Draft CLAUDE.md for the pilot project."
          ],
          example: "Both weekly touchpoints go on the calendar, with video links, before the kickoff meeting: the CoE touchpoint (Day 8 and Day 15) and the office hours series.",
          stage: stage({ at: "pre", sub: "discovery" }),
          model: { row: 1 }
        },
        {
          kind: "Phase 2",
          title: "Week 1: the full cohort is active",
          body: [
            "All cohort members install Claude Code, connect to the approved deployment configuration, and run their first tasks in supervised mode.",
            "First office hours session on Day 3 or 4."
          ],
          example: "Office hours (60 minutes, open attendance): the first session is consultant-led. The champion candidate co-facilitates from session two onward. By session three, the champion runs it and the consultant observes.",
          stage: stage({ at: "w1", sub: "onboarding sprint" }),
          model: { row: 2 }
        },
        {
          kind: "Phase 3",
          title: "Weeks 2 to 3: coaching for stalled developers",
          body: [
            "Weekly CoE touchpoint on Day 8 and Day 15, with a usage data review at each touchpoint. Workflow coaching for stalled developers.",
            "Champion candidate identification in week three."
          ],
          predict: {
            q: "The CoE touchpoint is 30 minutes and consultant-led. Is it with the full cohort?",
            a: "No. It is with the champion candidate or engineering lead, not the full cohort. The decision coming out of it should be a specific intervention or a green light to proceed."
          },
          stage: stage({ at: "w23", sub: "active pilot", tags: [{ on: "w23", text: "Day 8 \u00b7 Day 15", hot: true }] }),
          model: { row: 3 }
        },
        {
          kind: "Phase 4",
          title: "Week 4: compile metrics, draft the readout",
          body: [
            "Compile metrics against success criteria. Draft the Day 30 readout and CIO narrative.",
            "Champion conversation and handoff preparation: CLAUDE.md review, command catalogue build, escalation path documented."
          ],
          example: "Readout delivered to the sponsor 48 hours before the showcase.",
          stage: stage({ at: "w4", sub: "ramp and showcase prep", tags: [{ on: "w4", text: "48 hours", hot: true }] }),
          model: { row: 4 }
        },
        {
          kind: "Phase 5",
          title: "Day 30: three parts, thirty minutes, sponsor in the room",
          body: [
            "The Day 30 showcase is not a project update. It is a business case presentation with a live demo.",
            "If the sponsor is not available, reschedule."
          ],
          example: "\u2022 Live demo (10 minutes): two or three cohort developers on a real task from the pilot\n\u2022 Metrics readout (10 minutes): headline number first, e.g. \u201cPR cycle time dropped 36% for the migration cohort over 30 days.\u201d\n\u2022 Renewal conversation (10 minutes): phase two, the champion, the 90-day health check, a specific next step",
          predict: {
            q: "Which cohort developers should run the live demo?",
            a: "Developers who are at Stage 3 or 4 on the adoption curve. Stage 1 developers demo supervised mode interactions, which undersell the capability."
          },
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "The sponsor should leave the room with a decision to make, not a follow-up to schedule."
          },
          stage: stage({ at: "d30", sub: "showcase and readout" }),
          model: { row: 5 }
        }
      ]
    });
    VZ.mountAfter(prose, /Five phases/i, viz, { fallbackTop: true });
  });
})();
