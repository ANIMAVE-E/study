/* Claude Associate, courses 06-10 (assoc-b). Live visuals on the VZ engine (visuals/_lib.js).
   Every label and sentence below is taken from the lesson text. Course 10 (use-case recipes) has
   no conceptual diagram, so it is deliberately skipped. */
(function () {
  "use strict";
  if (!window.VZ) { return; }

  var P6 = "claude-associate/06-evaluating-and-validating-claudes-output/";
  var P7 = "claude-associate/07-introduction-to-claude-cowork/";
  var P8 = "claude-associate/08-workflow-integration-and-solution-design/";
  var P9 = "claude-associate/09-governance-risk-and-responsible-use/";

  function txt(e) { return (e.textContent || "").replace(/\s+/g, " ").trim(); }

  /* Mount `viz` after the first heading matching o.head (headings only) or the first block
     matching o.after (any block). With o.until, every block between the viz and the first
     later block whose text matches o.until is hidden (the flat copy the viz replaces); if
     that stop block is not found nothing is hidden. With only o.head, VZ.mountAfter(hideFlat). */
  function put(prose, viz, o) {
    if (o.head && !o.until) { VZ.mountAfter(prose, o.head, viz, { hideFlat: true, fallbackTop: true }); return; }
    var re = o.head || o.after, anchor = null, kids = prose.children, i;
    for (i = 0; i < kids.length; i++) {
      if (o.head && !/^H[1-6]$/.test(kids[i].tagName)) { continue; }
      if (re.test(txt(kids[i]))) { anchor = kids[i]; break; }
    }
    if (!anchor) { VZ.prepend(prose, viz); return; }
    anchor.insertAdjacentElement("afterend", viz);
    if (!o.until) { return; }
    var n = viz.nextElementSibling, stop = null;
    while (n) { if (o.until.test(txt(n))) { stop = n; break; } n = n.nextElementSibling; }
    if (!stop) { return; }
    n = viz.nextElementSibling;
    while (n && n !== stop) { n.classList.add("viz-hidden"); n = n.nextElementSibling; }
  }

  /* ------------------------------------------------------------------ Course 06 */

  VZ.register(P6 + "02-discernment-evaluating-accuracy-completeness-and-fitness", function (prose) {
    var viz = VZ.nodes({
      title: "Three evaluation references",
      note: "Evaluation is not a feeling about whether output looks good. It is a check against three fixed references.",
      items: [
        { name: "Requirements", sub: "Does the output reflect what you asked for?",
          body: "Re-read your own request and confirm each part is addressed, not just the easy parts." },
        { name: "Source material", sub: "Trace specific claims back to the source",
          body: "Where the output relies on documents you supplied, does it match them? Trace specific claims back to the source rather than trusting that Claude read carefully." },
        { name: "Professional standards", sub: "Would this pass in your field?",
          body: "A number without units, a recommendation without reasoning, a citation you cannot locate. These fail professional standards even when they read fluently." }
      ]
    });
    put(prose, viz, { head: /Three evaluation references/i });
  });

  VZ.register(P6 + "03-hallucinations-inconsistencies-bias", function (prose) {
    var viz = VZ.nodes({
      title: "Failure patterns",
      note: "Plausible is not the same as verified. Knowing the specific signatures of failure lets you spot them quickly instead of reading every line with equal suspicion.",
      items: [
        { name: "Plausible-but-unsupported claims", sub: "Hallucination pattern",
          body: "A statement that sounds reasonable and fits the topic, with no basis in the source or in fact. The most dangerous kind, because nothing about it looks wrong." },
        { name: "Fabricated specifics", sub: "Hallucination pattern",
          body: "Invented statistics, dates, names, quotations, or citations. Specificity reads as authority, which is exactly why fabricated specifics are persuasive.<br><br><strong>The precision is the tell.</strong> Real figures this specific come with a citation; an uncited 63 percent is a number-shaped guess." },
        { name: "Confident tone masking uncertainty", sub: "Hallucination pattern",
          body: "Claude rarely hedges in proportion to its actual certainty. A guess and a well-grounded fact arrive in the same assured voice.<br><br>Assurance is not evidence." },
        { name: "Internal contradictions", sub: "Inconsistencies and bias",
          body: "In a long output, a claim early on can conflict with one later. Long documents are where contradictions hide, because you rarely hold the whole thing in view at once.<br><br>In a ten-page market analysis, page two states the addressable market is \"roughly $2 billion\" and page eight builds a projection on \"the $2.6 billion market.\"" },
        { name: "Confirmation bias in framing", sub: "Inconsistencies and bias",
          body: "If your prompt implies a preferred answer, Claude may lean toward it. Watch for output that agrees with you a little too readily on a question that should be genuinely open." }
      ]
    });
    put(prose, viz, { head: /^Hallucination patterns/i, until: /^A completeness failure worth remembering/i });
  });

  VZ.register(P6 + "04-fact-checking-and-grounding-techniques", function (prose) {
    var viz = VZ.nodes({
      title: "Grounding techniques",
      note: "The strongest verification is built into the prompt, before the output exists.",
      items: [
        { name: "Permit \"I don't know.\"",
          body: "Tell Claude explicitly that admitting uncertainty is acceptable. Without that permission, a model under pressure to answer is more likely to fill the gap with something invented." },
        { name: "Restrict to provided sources",
          body: "For document work, instruct Claude to answer only from the materials you supplied and to flag anything those materials do not cover. This converts open-ended generation into bounded retrieval." },
        { name: "Require auditable citations",
          body: "Ask for the specific source and location behind each claim, in a form you can check. A citation you cannot trace is not a citation." },
        { name: "Quote first, then analyze",
          body: "For long documents, ask Claude to extract the supporting quotes before drawing conclusions. Grounding the analysis in pulled quotes makes both the reasoning and the errors visible." },
        { name: "Best-of-N comparison",
          body: "Re-run the same request and compare. Where the runs agree, confidence rises; where they diverge, you have found the soft spots that need a human look." },
        { name: "Validate against authoritative sources",
          body: "For claims that matter, check against a trusted external reference rather than a second Claude response. In-product aids help here: Claude for Excel can produce cell-level citations that tie figures back to their inputs." }
      ]
    });
    put(prose, viz, { after: /^A few prompt habits cut hallucinations/i, until: /^The techniques as verbatim prompts/i });
  });

  VZ.register(P6 + "05-diligence-when-human-review-is-non-negotiable", function (prose) {
    var viz = VZ.nodes({
      title: "Four risk thresholds",
      note: "Diligence means knowing those thresholds in advance, so the decision to escalate is made by policy, not in the moment after something has already gone wrong.",
      items: [
        { name: "Stakes", sub: "What is the cost if this is wrong?",
          body: "High-cost errors demand human review regardless of how confident the output appears." },
        { name: "Reversibility", sub: "Can the action be undone?",
          body: "An irreversible step (a sent client deliverable, a filed report) clears a higher bar than a draft you can revise." },
        { name: "Audience", sub: "Who sees it?",
          body: "External, executive, and regulatory audiences raise the review requirement above internal working drafts." },
        { name: "Regulatory exposure", sub: "Does a rule, contract, or law govern this?",
          body: "Regulated content carries obligations that AI assistance does not remove." }
      ]
    });
    put(prose, viz, { head: /Four risk thresholds/i });
  });

  VZ.register(P6 + "06-editing-and-adapting-output-for-your-audience", function (prose) {
    var viz = VZ.steps({
      title: "From raw output to deliverable",
      note: "Three passes turn a draft into something you would put your name on.",
      steps: [
        { label: "Clarity",
          body: "Cut hedging, tighten loose sentences, remove anything that does not earn its place. Claude tends toward thoroughness; editing tends toward precision." },
        { label: "Tone",
          body: "Match the register to the relationship and the occasion. The same content reads differently to a peer, a client, and a regulator." },
        { label: "Formatting",
          body: "Shape the output for how it will be read: scannable for an executive, detailed for a working team, clean for an external recipient." }
      ]
    });
    put(prose, viz, { head: /From raw output to deliverable/i });
  });

  VZ.register(P6 + "07-choosing-output-formats-inline-artifacts-structured-code-executed", function (prose) {
    var viz = VZ.nodes({
      title: "Format by purpose",
      note: "The output format is a reliability decision, not just a presentation choice.",
      items: [
        { name: "Inline", sub: "For conversational responses you will act on within the chat.",
          body: "Quick, contextual, not meant to be a standalone artifact." },
        { name: "Artifacts", sub: "For documents and code",
          body: "A separate, editable block you will refine and reuse. The right home for a deliverable rather than a reply." },
        { name: "Structured formats", sub: "For data",
          body: "Tables and defined schemas that downstream tools or readers can consume directly." },
        { name: "Code-executed", sub: "When numbers must be right",
          body: "Have Claude compute them rather than write them. Prose generation produces a plausible-looking figure; code execution runs the calculation and returns a computed, checkable result, along with charts and processed files." }
      ]
    });
    put(prose, viz, { head: /Format by purpose/i });
  });

  /* ------------------------------------------------------------------ Course 07 */

  VZ.register(P7 + "01-what-is-claude-cowork", function (prose) {
    var viz = VZ.nodes({
      title: "Chat, Cowork, and Claude Code",
      note: "Each suits a different shape of work.",
      items: [
        { name: "Chat", sub: "Chat is for thinking with Claude.",
          body: "Turn-by-turn dialogue \u2014 quick exchanges, brainstorming, exploratory thinking, one tool at a time." },
        { name: "Cowork", sub: "Cowork is for delegating to Claude.",
          body: "A working session where Claude reaches across many tools, stays on a task over time, and produces finished outputs." },
        { name: "Code", sub: "Code is for building software with Claude.",
          body: "A full development environment that runs inside your codebase, with terminal and git access \u2014 built for developers writing and shipping software." }
      ]
    });
    put(prose, viz, { after: /^The interactive below has two parts/i, until: /^To recap/i });
  });

  VZ.register(P7 + "02-setting-up-claude-cowork", function (prose) {
    var viz = VZ.steps({
      title: "Setting up Claude Cowork",
      note: "Recognize what Claude asks before doing \u2014 and what it doesn't \u2014 so you can hand off work with confidence.",
      steps: [
        { label: "Pointing Claude at a folder",
          body: "Click <strong>Work in a project or folder</strong> in the prompt bar and pick a folder on your computer. This is the single most important setup choice you'll make for each new task, because the folder is where the work lives. Claude reads every file inside and saves finished outputs back to the same location.<br><br>Choose a folder that's scoped to one project or stream of work." },
        { label: "Adding connectors",
          body: "Connectors are how Claude reaches into the apps where your work already happens \u2014 your email, your calendar, your team messaging tool, your CRM, your cloud storage. You set them up once in the <strong>Customize</strong> area and then you can toggle off/on the connectors you need for each task." },
        { label: "The permissions model",
          body: "In the default \u2014 \u201cAsk before acting\u201d \u2014 Claude pauses for your okay before each action that touches the outside world: sending an email, posting a message, sharing a file. In \u201cAct without asking,\u201d it doesn't pause for those, so only switch to it for tools and tasks you trust.<br><br>One thing is constant in both modes: Claude always asks before permanently deleting a file, and that prompt can't be skipped." }
      ]
    });
    put(prose, viz, { after: /^You can use Cowork in the Claude desktop app/i });
  });

  VZ.register(P7 + "03-what-claude-cowork-can-do-for-you", function (prose) {
    var viz = VZ.nodes({
      title: "What makes a task right for Claude Cowork",
      note: "Three patterns cover most of the work Cowork is built for.",
      items: [
        { name: "The task is multi-step", sub: "Pattern 1",
          body: "If a task requires several steps, it's a good fit for Cowork. In one prompt, Claude gathers context, compares sources, does additional research, drafts a summary, and formats the deliverable. With Cowork, you can hand the whole arc to Claude.<br><br><em>Examples:</em> Triage a week of customer-feedback emails into themes, with example quotes for each. Pull figures from three reports and a spreadsheet, then assemble them into a single interactive dashboard." },
        { name: "The task lives in real files on your computer", sub: "Pattern 2",
          body: "Cowork is a great fit for when the objective of the task is to output a real artifact \u2014 a Word doc, a spreadsheet, a deck, a PDF \u2014 saved in the format you need. Claude reads the existing files in your folder, edits them, and saves changes back.<br><br><em>Examples:</em> A formatted client proposal that pulls from your standard template and the meeting notes. A monthly metrics report assembled from raw spreadsheets, complete with charts." },
        { name: "The task spans multiple tools", sub: "Pattern 3",
          body: "The work touches the systems where you already operate \u2014 Gmail, Slack, the M365 suite, your calendar, your CRM. Cowork plans across them and runs the whole sequence as one delegation, instead of you stitching the steps together one prompt at a time.<br><br><em>Examples:</em> Drafting follow-up emails in Outlook after a meeting based on the calendar invite, attendee list, and meeting notes. Searching Slack for everything the team has said about a launch and synthesizing it into an update." }
      ]
    });
    put(prose, viz, { after: /^Explore the interactive below to see how Cowork performs/i, until: /^The through-line across all three patterns/i });
  });

  VZ.register(P7 + "04-hand-claude-cowork-your-first-task", function (prose) {
    var viz = VZ.steps({
      title: "One task, end to end",
      note: "It's less like prompting a chatbot and more like briefing a smart colleague who's about to disappear into a task and come back with something done.",
      steps: [
        { label: "Delegate your first task",
          body: "A good Cowork prompt does three things:<br><strong>Names the deliverable.</strong> \"A one-page brief,\" \"a slide for the QBR,\" \"a ranked list with notes per candidate.\"<br><strong>Names the inputs.</strong> Which folder, which channels, which date range, which application.<br><strong>Names additional specifics or nuances Claude would need to get the job done.</strong>" },
        { label: "Answer the clarifying questions",
          body: "Claude asks questions to clarify any ambiguities about your objectives before it gets into the work. Most are easy: Claude presents a couple of options and you click the one that fits. If none of the options fit, you can answer in your own words." },
        { label: "Steer mid-task",
          body: "Watch Cowork's plan and progress as it works. If it's going off-track \u2014 wrong source, wrong format, wrong tone \u2014 interrupt. Cowork is built for course corrections, and the cost of a redirect is low." },
        { label: "Review the finished deliverable",
          body: "Review it the way you'd read a draft from someone you trust but don't yet fully know \u2014 with your discernment turned on.<br><strong>Does it meet the actual objective?</strong><br><strong>Are the facts accurate?</strong><br><strong>Does anything sound made up?</strong><br><br>If the draft is mostly right, tell Claude what to change rather than starting over." }
      ]
    });
    put(prose, viz, { after: /^Claude asks before it commits/i });
  });

  VZ.register(P7 + "05-get-better-results-faster", function (prose) {
    var viz = VZ.nodes({
      title: "The four building blocks",
      note: "Each one gives Claude something it can carry forward, so the context you supply once keeps paying off.",
      items: [
        { name: "Global instructions", sub: "Lesson 6",
          body: "A standing brief. You write them once, in Settings, and Claude will reference them during every session.<br><br>As you work in Cowork more, you'll realize what global instructions make sense to apply to every conversation." },
        { name: "Projects", sub: "Lesson 6",
          body: "A workspace tied to a specific stream of work \u2014 a customer, a recurring deliverable, a launch.<br><br>You'll start to see your recurring workstreams and what makes sense to have as a project." },
        { name: "Skills", sub: "Lesson 7",
          body: "A reusable playbook that teaches Claude how to do a specific kind of work the way you'd want it done.<br><br>If you find you're explaining the same workflows to Claude multiple times, those will be the right opportunities for your first skills." },
        { name: "Plugins", sub: "Lesson 8",
          body: "A packaged set of skills built around a job.<br><br>As you and your teams perfect those processes, plugins will come in as you have something worth sharing." }
      ]
    });
    put(prose, viz, { head: /The four building blocks/i, until: /^You're not going to start with all four/i });
  });

  VZ.register(P7 + "06-standing-context-global-instructions-and-projects", function (prose) {
    var viz = VZ.nodes({
      title: "Projects: a scoped workspace for a stream of work",
      note: "Inside a project are three things you can set up and one that Claude builds for you.",
      items: [
        { name: "Instructions", sub: "You set it up",
          body: "Like global instructions, but scoped to this project. (\"This project is for our weekly transformation team meetings. The purpose is to gather data from across the organization and distill it into a slide deck each week.\")" },
        { name: "Scheduled tasks", sub: "You set it up",
          body: "Recurring runs you've set up that belong to the project: the Friday status pull, the pre-meeting brief, the end-of-month rollup. You set these up from a conversation inside the project, and they run with the project's context every time." },
        { name: "Context", sub: "You set it up",
          body: "One or more folders or links Claude should work from. Every conversation in the project has access to them." },
        { name: "Memory", sub: "Claude builds it",
          body: "What Claude learns from the conversations you have inside the project. This builds up over time as you work; you don't write it.<br><br>Outside of a project, each session starts fresh apart from your global instructions. Inside one, every conversation adds to what Claude knows." }
      ]
    });
    put(prose, viz, { after: /^Review the examples below to get a sense for the makeup/i, until: /^Some streams of work that are good/i });
  });

  VZ.register(P7 + "07-skills-teach-claude-cowork-your-way", function (prose) {
    var viz = VZ.nodes({
      title: "What\u2019s inside a skill",
      note: "The four kinds of files a skill can include. The mix follows the work: include what needs to be included, nothing more.",
      items: [
        { name: "Instructions", sub: "The SKILL.md file",
          body: "The brief that tells Claude what the skill does, when to use it, and how to do it. Write it the way you'd write a runbook for a new colleague \u2014 specific enough that they can do the work." },
        { name: "Assets", sub: "Raw materials",
          body: "Logos, brand templates, slide masters, fonts. The raw materials the skill uses to produce real-looking output." },
        { name: "References", sub: "What \"good\" looks like",
          body: "Examples of good output, style guides, clause libraries, the past work you'd hand a new teammate as the bar to match. References are how Claude learns what \"good\" looks like for this kind of work." },
        { name: "Scripts", sub: "Same way every time",
          body: "Small pieces of code Claude can run for the parts of the process that should happen the same way every time \u2014 a variance calculation, a structured comparison, a chart formatter, a doc reformatter." }
      ]
    });
    put(prose, viz, { after: /^Below are three examples of skills/i, until: /^This is what makes skills so useful/i });
  });

  VZ.register(P7 + "08-plugins-encode-your-team-s-expertise", function (prose) {
    var viz = VZ.nodes({
      title: "Two kinds of plugins",
      note: "Plugins come in two flavors \u2014 both useful, both common.",
      items: [
        { name: "An end-to-end process bundled together", sub: "Shape 1",
          body: "When the work has many sequential steps, you can package the skills for each step into a plugin so the whole process runs as one. For example, a monthly-close plugin might include separate skills for pulling the actuals, building the variance table, and drafting the board memo \u2014 each one a step in the larger workflow." },
        { name: "A team's most-used skills bundled together", sub: "Shape 2",
          body: "This is great for a set of recurring jobs the team does. For example, a finance plugin might include separate skills for variance analysis, financial modeling, investment-memo drafting, and quarterly reports. They aren't dependent on each other \u2014 they're just the skills the team reaches for most." }
      ]
    });
    put(prose, viz, { after: /^Explore the interactive below to see the different shapes/i, until: /^The shape that matters in either case/i });
  });

  VZ.register(P7 + "10-claude-for-microsoft-365", function (prose) {
    var viz = VZ.steps({
      title: "Move work across the apps in one conversation",
      note: "You're not just working on one document \u2014 you're carrying its context into the next one.",
      steps: [
        { label: "Outlook \u2192 Word",
          body: "A client brief lands in your inbox. <em>\"Open the brief in Word and start the memo from our firm template.\"</em> Word launches with the attachment open and the email thread already loaded in the sidebar. Claude already knows what the sender asked for." },
        { label: "Word \u2192 Excel",
          body: "Partway through the memo you need the numbers behind it. <em>\"Build the market-sizing model behind option 2.\"</em> Excel opens, pulls the assumptions from the brief Claude just read in Word, and builds a multi-tab model with formulas you can inspect." },
        { label: "Excel \u2192 PowerPoint",
          body: "<em>\"Turn this into the steering-committee deck in the client template.\"</em> The deck builds in your slide master with native, editable charts with the updated numbers from Excel." },
        { label: "Back to Outlook",
          body: "<em>\"Find 30 minutes with the team before Thursday.\"</em> The invite drafts with the attendees and waits for you to click Send." }
      ]
    });
    put(prose, viz, { after: /^The cross-app move is where/i, until: /^When to use M365 versus Cowork/i });
  });

  VZ.register(P7 + "11-best-practices-for-working-safely", function (prose) {
    var viz = VZ.nodes({
      title: "In the moment: the three checks that catch the rest",
      items: [
        { name: "Read the plan once it has been made",
          body: "When Claude starts a task, it lays out what it's going to do in the progress tab. Skim it. Consider: does the plan make sense? are the steps in the right order? is it using the right sources? Redirect as necessary." },
        { name: "Watch for unexpected patterns",
          body: "You don't need to validate every command. But if Claude is touching files or sites you didn't mention, or scope is creeping past what you asked for, stop the task. \"Something feels off\" is a real signal \u2014 pay attention to this." },
        { name: "Approve confirmation prompts deliberately",
          body: "Stay in \u201cAsk before acting\u201d for anything that sends, posts, or shares \u2014 and when a confirmation prompt does appear, read it. Most mistakes don't happen because the safeguards failed; they happen because someone clicked through a confirmation that wasn't quite the action they intended." }
      ]
    });
    put(prose, viz, { head: /In the moment: the three checks/i });
  });

  VZ.register(P7 + "12-validating-skills-for-plugins", function (prose) {
    var viz = VZ.steps({
      title: "How the eval system works",
      note: "An eval is just a try-out: a realistic request goes in, you look at what comes out, and you tell Claude what to fix.",
      steps: [
        { label: "Realistic prompts",
          body: "Skill-creator comes up with two or more realistic prompts someone might use with your skill." },
        { label: "A pair of outputs",
          body: "For each prompt, it produces a pair of outputs: one where Claude uses your skill, one where Claude answers the same prompt <em>without</em> your skill. That second one is the comparison point, so you can see what difference your skill is actually making." },
        { label: "Feedback in plain English",
          body: "Review each pair and give feedback in plain English, right on the review page.<br><strong>Is the skill version the one I'd use?</strong> If yes, great \u2014 note what made it better.<br><strong>If not, what's missing or off?</strong> Be specific." },
        { label: "Claude revises the skill",
          body: "Once you submit your feedback, Claude revises the skill for you based on what you said." },
        { label: "Run the same prompts again",
          body: "You can run the same prompts again to see if the change stuck. Change one thing at a time. It's a loop, not a one-time gate. Most skills are ready after one or two rounds." }
      ]
    });
    put(prose, viz, { after: /^When you build a skill with skill-creator/i });
  });

  VZ.register(P7 + "13-share-what-you-build-with-your-team", function (prose) {
    var viz = VZ.nodes({
      title: "Distributing a plugin in your organization",
      note: "They choose how it lands for everyone else.",
      items: [
        { name: "Available",
          body: "It appears in the company Directory and people can install it if they want it." },
        { name: "Installed by default",
          body: "It's already installed for everyone; they can turn it off." },
        { name: "Required",
          body: "It's installed and stays on; useful for things like compliance checks that everyone needs to run the same way." }
      ]
    });
    put(prose, viz, { after: /^In practice, distribution is a hand-off/i, until: /^From your teammates' seat/i });
  });

  /* ------------------------------------------------------------------ Course 08 */

  VZ.register(P8 + "04-solution-design-development-iteration", function (prose) {
    var viz = VZ.steps({
      title: "The iteration loop",
      note: "Running this inside a Project keeps the context, constraints, and prior decisions stable, so each iteration builds on the last instead of restarting.",
      steps: [
        { label: "Ideate", body: "Ideation produces options." },
        { label: "Prototype", body: "A prototype makes one concrete." },
        { label: "Gather feedback", body: "Feedback exposes what is wrong." },
        { label: "Refine", body: "Refinement fixes it, and the loop repeats until the solution holds." }
      ]
    });
    put(prose, viz, { head: /The iteration loop/i });
  });

  VZ.register(P8 + "05-delegation-mapping-redesigning-workflows-with-claude-inside", function (prose) {
    var viz = VZ.nodes({
      title: "Three steps, three criteria",
      note: "For each step in a workflow, classify it as AI-appropriate, human-retained, or collaborative.",
      items: [
        { name: "Reversibility", sub: "Can the step be undone if Claude gets it wrong?",
          body: "Reversible steps tolerate more delegation; irreversible ones demand human involvement." },
        { name: "Stakes", sub: "What is the cost of an error at this step?",
          body: "High-cost steps stay human-owned or human-reviewed." },
        { name: "Accountability", sub: "Who is answerable for this step's outcome?",
          body: "Accountability does not delegate, even when the drafting does." }
      ]
    });
    put(prose, viz, { head: /Three steps, three criteria/i, until: /^Building the redesign/i });
  });

  VZ.register(P8 + "06-communicating-value-and-limitations-to-stakeholders", function (prose) {
    var viz = VZ.nodes({
      title: "The same workflow, different audiences",
      note: "Consider the contract-review workflow, interpreted from varied perspectives.",
      items: [
        { name: "Legal lead", sub: "High literacy",
          body: "\"Claude extracts clauses, flags playbook departures, and drafts the redline. It does not approve changes, that gate stays with you. Known failure mode: it can miss obligations implied indirectly, so the playbook-departure flags are a prompt for your read, not a substitute.\"" },
        { name: "Practice executive", sub: "Outcome-focused",
          body: "\"Review time is down about half at the same approval standard. Every change is still approved by a lawyer before it leaves the building.\"" },
        { name: "Client risk function", sub: "Assurance-focused",
          body: "\"AI assists drafting; qualified human reviews and approves every term. No contract is sent without human sign-off.\"" }
      ]
    });
    put(prose, viz, { after: /^Consider the contract-review workflow/i, until: /^This is the same workflow and the same human gate/i });
  });

  /* ------------------------------------------------------------------ Course 09 */

  VZ.register(P9 + "02-appropriate-vs-inappropriate-use-cases", function (prose) {
    var viz = VZ.nodes({
      title: "Three classifications",
      note: "Each proposed use case sorts into one of three, with documented rationale.",
      items: [
        { name: "Fully appropriate", sub: "Delegate with normal review",
          body: "Reversible, low consequence, no special human element.<br><br><em>Draft internal FAQ from approved policy docs:</em> reversible, low stakes, factual grounding available." },
        { name: "Appropriate with human review", sub: "Define the gate explicitly",
          body: "Useful for AI assistance, but the stakes or accountability require a human gate.<br><br><em>Summarize candidate resumes to a shortlist:</em> only with bias safeguards. Consequential, fairness-sensitive, accountability rests with the hiring manager; the human owns the selection.<br><br><em>Draft customer-facing responses to billing complaints:</em> the load-bearing criterion is accountability. The defined gate: a support agent reads each drafted response for accuracy against the actual account record and adjusts tone before it sends." },
        { name: "Inappropriate", sub: "Name the human role that must own it",
          body: "The consequence, irreversibility, or human-element requirement means AI should not perform this. Articulate why and name the human role that must own it.<br><br><em>Generate a final medical or legal determination:</em> irreversible consequence and a professional accountability that cannot transfer to a tool." }
      ]
    });
    put(prose, viz, { after: /^Each proposed use case sorts into one of three/i, until: /^The gate is the classification/i });
  });

  VZ.register(P9 + "03-skill-trust-and-feature-level-risk", function (prose) {
    var viz = VZ.steps({
      title: "Trust evaluation before enabling",
      note: "A Skill from an untrusted source is therefore a real risk, and the practical answer to that risk is a source-and-permissions check before you enable it.",
      steps: [
        { label: "Source",
          body: "Who published this Skill? Anthropic-provided and internally-approved Skills are the lower-risk starting point; an unknown third-party Skill demands more scrutiny." },
        { label: "Reach",
          body: "Skills do not request permissions; a Skill inherits whatever access the session it runs in already has. Ask instead: what could this Skill reach in the sessions where it will run, and is that exposure proportional to the task?" },
        { label: "Appropriateness",
          body: "Is this Skill the right tool for the task at all, or is it more capability than the job needs?" },
        { label: "Three outcomes from a trust check",
          body: "<strong>Enable.</strong> Source, permissions, and appropriateness all clear.<br><strong>Escalate.</strong> The Skill is useful but the source is unknown or the permissions look broad so route it to your admin or security function for review.<br><strong>Decline.</strong> The permissions are clearly disproportionate or the source cannot be established, and no review would change that." }
      ]
    });
    put(prose, viz, { head: /Trust evaluation before enabling/i, until: /^Internal does not mean vetted/i });
  });

  VZ.register(P9 + "04-data-sensitivity-privacy-feature-controls", function (prose) {
    var viz = VZ.nodes({
      title: "Classify before you upload",
      note: "Most teams need three tiers they can apply in seconds.",
      items: [
        { name: "Green", sub: "Safe to use",
          body: "Published material, anonymized or aggregated data, or internal documents already cleared for wide sharing.<br><br><em>Anonymized survey data for trend analysis.</em> Safe to upload; use code execution for verified counts. No personal identifiers present." },
        { name: "Yellow", sub: "Review first",
          body: "Internal documents not meant to leave the company, anything with names or contact details, or draft material tied to a deal or product not yet announced.<br><br><em>A confidential M&amp;A document for summarization.</em> Needs review against policy first, and Incognito so it does not enter Memory or chat history (it remains subject to organizational data retention)." },
        { name: "Red", sub: "Keep out unless an approved path exists",
          body: "Regulated data (health, financial, government), credentials and secrets, or anything covered by a confidentiality obligation to a third party.<br><br><em>Patient records for a healthcare workflow summary.</em> The data is regulated, so the first question is whether this entry point is approved for protected health information at all." }
      ]
    });
    put(prose, viz, { after: /^Sort data into what is safe to use/i, until: /^When you are unsure between two tiers/i });
  });

  VZ.register(P9 + "06-ethical-implications-bias-fairness-transparency", function (prose) {
    var viz = VZ.steps({
      title: "Reasoning through ambiguous cases",
      note: "Reasoning it through, and documenting the reasoning, is the professional standard when no policy gives a direct answer.",
      steps: [
        { label: "Name who is affected",
          body: "<em>Worked example, performance-review summaries:</em> those affected are the employees." },
        { label: "What could go wrong",
          body: "<em>Worked example:</em> the risk is that a generated phrasing introduces an unfair or inconsistent tone across reviews." },
        { label: "What the fair outcome looks like",
          body: "<em>Worked example:</em> the fair outcome requires the manager to verify each summary reflects the actual notes and applies a consistent standard." },
        { label: "What disclosure the situation calls for",
          body: "<em>Worked example:</em> the setting may call for disclosing that AI assisted the drafting.<br><br>The conclusion is appropriate with human review and a fairness check, not a blanket yes or no." }
      ]
    });
    put(prose, viz, { after: /^Many ethical questions have no rule/i });
  });
})();
