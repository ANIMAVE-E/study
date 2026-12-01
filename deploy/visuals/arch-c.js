/* Study Lab visuals: claude-architect courses 08-11
   (introduction to subagents, product foundations, deployment architecture, delivery methodology).
   Every label and sentence below is taken from the lesson text. */
(function () {
  "use strict";
  if (!window.VZ) return;
  var VZ = window.VZ;
  var K = "claude-architect/";

  function mount(prose, re, viz, hide) {
    VZ.mountAfter(prose, re, viz, { hideFlat: hide !== false, fallbackTop: true });
  }

  /* ---------- 08 Introduction to subagents ---------- */

  VZ.register(K + "08-introduction-to-subagents/01-what-are-subagents", function (prose) {
    var viz = VZ.steps({
      title: "What a subagent does",
      note: "Each one runs in its own conversation context window, does its work, and returns a summary to the main thread.",
      steps: [
        { label: "Separate context window",
          body: "Every tool call, every file read, every search result in the main context window is stored there. That space is finite. Subagents solve this by spinning up a <strong>separate context window</strong>." },
        { label: "Starting context",
          body: "<strong>A custom system prompt</strong> from your configuration file that defines the subagent's role and behavior.<br><strong>A task description</strong> written by the parent agent based on what you asked for." },
        { label: "Works on its own",
          body: "It reads files, runs searches, edits code, whatever it needs to do. The intermediate steps stay isolated and never clutter your main conversation." },
        { label: "Only a summary comes back",
          body: "Claude Code saves the rest of the subagent's conversation in a separate transcript file. Your main context window only records the question and the summary.<br><em>The tradeoff is that your main conversation doesn't see how the subagent reached its conclusions.</em>" }
      ]
    });
    mount(prose, /Why Subagents Matter/i, viz, false);
  });

  VZ.register(K + "08-introduction-to-subagents/03-designing-effective-subagents", function (prose) {
    var viz = VZ.nodes({
      title: "Four characteristics of effective subagents",
      note: "Together they turn a subagent from something that vaguely tries to help into a focused, predictable worker that finishes on time and reports back clearly.",
      items: [
        { name: "Specific descriptions", sub: "Controls when it launches",
          body: "The description controls when the subagent is launched and what instructions it receives. Write it to steer both." },
        { name: "Structured output", sub: "Defines when it is done",
          body: "Define an output format in the system prompt so the subagent knows when it's done and returns information the main thread can use." },
        { name: "Obstacle reporting", sub: "Nothing rediscovered",
          body: "Include a section in the output format for workarounds, quirks, and problems so the main thread doesn't have to rediscover them." },
        { name: "Limited tool access", sub: "Only what it needs",
          body: "Only give a subagent the tools it actually needs. Read-only for research, bash for reviewers, edit/write only for agents that should change code." }
      ]
    });
    mount(prose, /Putting It All Together/i, viz);
  });

  VZ.register(K + "08-introduction-to-subagents/04-using-subagents-effectively", function (prose) {
    var viz = VZ.spectrum({
      title: "Does the intermediate work matter?",
      note: "If the answer is no, you just need the final result: delegate it to a subagent. If the answer is yes, you need to see and react to what's happening along the way: keep it in your main thread.",
      left: "Delegate to a subagent",
      right: "Keep in main thread",
      hint: "Drag a marker, or focus it and use the arrow keys.",
      rows: [
        { name: "Research and exploration", v: 10,
          leftText: "A research subagent can read dozens of files. All that exploration stays in the subagent's context and your main thread receives a clean summary.",
          rightText: "If each step in a task depends on what the previous step discovered, you want that work in your main thread." },
        { name: "Code reviews", v: 18,
          leftText: "A reviewer subagent sees the changes in a separate context, without the history of how the code was written.",
          rightText: "Asking the same thread that built a feature over many turns to review it often produces weak feedback." },
        { name: "Tasks that need a custom system prompt", v: 26,
          leftText: "A copywriting subagent can have completely different instructions about voice and structure. A styling subagent reads your design system files first.",
          rightText: "Claude Code's default prompt tends toward concise technical writing." },
        { name: "\u201cExpert\u201d personas", v: 88,
          leftText: "Prompts like \u201cyou are a Python expert\u201d or \u201cyou are a Kubernetes specialist\u201d.",
          rightText: "They add no value because Claude already has that knowledge." },
        { name: "Sequential pipelines", v: 94,
          leftText: "A three-agent flow: one to reproduce a bug, one to debug it, and one to fix it.",
          rightText: "They fail when each step depends on discoveries from the previous step, and bug fixing almost always does. Information gets lost in the handoff." },
        { name: "Test runners", v: 90,
          leftText: "A subagent that returns \u201ctests failed\u201d.",
          rightText: "When tests fail, you want the full output to diagnose issues. The test runner pattern performed worst among all configurations." }
      ]
    });
    mount(prose, /The Decision Rule/i, viz);
  });

  /* ---------- 09 Product foundations ---------- */

  VZ.register(K + "09-product-foundations/01-what-claude-code-is-and-how-it-behaves-in-a-codebase", function (prose) {
    var viz = VZ.steps({
      title: "The Claude Code loop",
      note: "Verify feeds back into Observe. The loop runs until the task is done or you pause it.",
      steps: [
        { label: "Observe",
          body: "Reads the relevant files, terminal context, and project history. Builds an understanding of the current state before planning anything.<br><em>In practice: it greps the codebase, opens the files it judges relevant, and reads recent terminal output.</em>" },
        { label: "Plan",
          body: "Breaks the task into steps. Decides which files to touch, which commands to run, and in what order.<br><em>For larger tasks it can surface the plan for your review before acting.</em>" },
        { label: "Act",
          body: "Edits files, runs bash commands, calls tools. Every action is logged and visible in the terminal, not simulated output in a chat window.<br><em>You see the diff, the command, and its output.</em>" },
        { label: "Verify",
          body: "Surfaces the result and waits for your approval. If something needs correcting, it loops back to Observe. You stay in control of the cycle.<br><em>Failed test? Unexpected output? It feeds that back into a fresh Observe pass and tries again.</em>" }
      ]
    });
    mount(prose, /reads, plans, acts/i, viz);
  });

  VZ.register(K + "09-product-foundations/02-claude-family-model-selection-and-tradeoffs", function (prose) {
    var viz = VZ.nodes({
      title: "Three models, one recommendation",
      note: "Start with Sonnet, move to Opus for sustained reasoning tasks, and reach for Haiku when volume and cost dominate. Click a model for detail.",
      items: [
        { name: "Claude Haiku 4.5", sub: "Lowest cost tier \u00b7 200k context",
          body: "Fastest and cheapest. Use when volume and speed matter more than reasoning depth.<br><strong>Best for:</strong> real-time apps, sub-agents, CI/CD pipelines, inline completions, and high-volume scripted tasks where latency and cost dominate." },
        { name: "Claude Sonnet 4.6", sub: "Mid-range cost \u00b7 1M context",
          body: "The production default for most Claude Code work. Best balance of speed and intelligence.<br><strong>Best for:</strong> day-to-day developer workflows, function writing, test generation, documentation, and most feature work. Where most pilots start." },
        { name: "Claude Opus 4.8", sub: "Highest cost tier \u00b7 1M context",
          body: "Sharpest reasoning. Use for complex, long-horizon, high-autonomy work where accuracy outweighs cost.<br><strong>Best for:</strong> autonomous refactoring runs, multi-hour tasks, architectural review, and any work where getting it right the first time justifies the premium." }
      ]
    });
    mount(prose, /Haiku is cheapest/i, viz);
  });

  VZ.register(K + "09-product-foundations/03-platform-options-at-a-glance-enterprise-api-deployment-paths", function (prose) {
    var viz = VZ.nodes({
      title: "Seven paths, three categories",
      note: "Claude.ai Teams, Claude.ai Enterprise, Amazon Bedrock, Google Cloud Vertex AI, Microsoft Azure AI Foundry, Anthropic API, and Anthropic Console. Which category fits determines everything else.",
      items: [
        { name: "Claude-managed", sub: "Teams + Enterprise",
          body: "Full feature set, includes Claude on web and mobile, centralized billing, no infrastructure setup. Best for most GSI-led activations.<br><strong>Choose when:</strong> the client wants the fastest path to value and has no hard requirement to route through their own cloud. This is your default recommendation unless something rules it out." },
        { name: "Cloud-native", sub: "Bedrock, Vertex, Foundry",
          body: "Routes through the client's existing cloud provider. IAM integration, regional data controls, billing through cloud. No Claude.ai web surface.<br><strong>Choose when:</strong> the client has existing cloud commitments or data-residency rules that force processing into a region they control. Flag the governance gap versus Enterprise." },
        { name: "API / Console", sub: "Individual developers",
          body: "Individual developers, API key auth, pay-as-you-go. No enterprise controls. Not the right path for a managed rollout.<br><strong>Choose when:</strong> a single developer or a prototype needs quick access." }
      ]
    });
    mount(prose, /Full feature set, cloud-native/i, viz);
  });

  /* ---------- 10 Deployment architecture ---------- */

  VZ.register(K + "10-deployment-architecture/01-deployment-decision-framework", function (prose) {
    var viz = VZ.steps({
      title: "Four questions, asked in this order",
      note: "Work through these in discovery. The client's answers do the narrowing.",
      steps: [
        { label: "Where do cloud commitments sit?",
          body: "A committed-spend agreement the client needs to burn down, an AWS EDP, GCP CUD, or Azure MACC, is the single strongest pull toward the matching cloud path. Ask procurement, not just IT." },
        { label: "How does procurement want to buy?",
          body: "Seat-based subscription through a new Anthropic contract, or PAYG through a cloud marketplace vendor they already have on paper? Many enterprises can approve marketplace spend in days and a new vendor in months." },
        { label: "What does the compliance posture demand?",
          body: "If the client requires <strong>zero data retention</strong>, that is Enterprise direct only. If they require traffic to stay inside their own cloud tenancy and regions, that points to Bedrock or Vertex. Get the security questionnaire early." },
        { label: "Who manages users and budgets?",
          body: "Enterprise direct gives admins seat management, managed policy settings, and a usage dashboard out of the box. On the cloud paths the client builds the equivalent from IAM plus cloud cost tooling, or adds an <strong>LLM gateway</strong> for central auth and budgets." }
      ]
    });
    mount(prose, /Four questions, asked in this order/i, viz);
  });

  VZ.register(K + "10-deployment-architecture/02-feature-parity-gaps-and-flags", function (prose) {
    var viz = VZ.nodes({
      title: "Six gaps that belong in your memo",
      note: "The differences between the cloud paths and Enterprise direct that clients actually hit. Match them to the path you recommended.",
      items: [
        { name: "WebSearch is unavailable", sub: "Bedrock \u00b7 Capability",
          body: "The built-in WebSearch tool does not work on Bedrock. Teams that lean on live documentation lookups need an approved MCP alternative, scoped during pre-kickoff, not improvised in week two." },
        { name: "No bundled Claude on the web", sub: "All cloud paths \u00b7 Product surface",
          body: "Only Teams and Enterprise direct include the web surface. On Bedrock, Vertex, or Foundry, business stakeholders have no chat surface unless the client buys one separately." },
        { name: "Anthropic ZDR does not apply", sub: "All cloud paths \u00b7 Compliance",
          body: "Zero data retention is an Enterprise-direct capability. On the cloud paths, retention follows the provider policies the client already governs. Different control, not absent control." },
        { name: "Model versions are the client's job", sub: "All cloud paths \u00b7 Operations",
          body: "Aliases like <strong>sonnet</strong> resolve to defaults that can lag releases or point at models the account hasn't enabled. Pin versions in shared settings before rollout." },
        { name: "Telemetry defaults to off", sub: "All cloud paths \u00b7 Measurement",
          body: "Anthropic metrics, error reporting, and <strong>/feedback</strong> submission are disabled by default on third-party paths. The adoption metrics the CoE reviews weekly need OTel or a gateway." },
        { name: "Vertex has its own fine print", sub: "Vertex \u00b7 Lead times and defaults",
          body: "Allow 24 to 48 hours for Model Garden access approval.<br>Enable MCP tool search explicitly: off by default.<br>Verify prompt caching by region: if cache counts sit at zero, check the region." }
      ]
    });
    mount(prose, /Six gaps that belong/i, viz);
  });

  VZ.register(K + "10-deployment-architecture/04-llm-gateway-pattern", function (prose) {
    var viz = VZ.nodes({
      title: "Five capabilities a proxy cannot replicate",
      note: "A proxy has no concept of a team, a budget, or a provider. A gateway has all three. The proxy gets traffic out of the building. The gateway governs what happens to it.",
      items: [
        { name: "Centralised authentication", sub: "One place for credentials",
          body: "Provider credentials live in one place the platform team controls. Developers hold short-lived gateway tokens. <strong>Credential rotation happens once</strong>, centrally, not across every developer machine." },
        { name: "Per-team cost attribution", sub: "Who spent what",
          body: "Session headers map each request to a team token. The gateway answers who spent what without parsing request bodies or estimating from cloud invoices." },
        { name: "Budget enforcement", sub: "Before the model call",
          body: "Rate limits and spend caps applied per team at the request boundary, before the model call is made. This is an enforcement feature, not a reporting feature." },
        { name: "Model routing", sub: "One stable endpoint",
          body: "Switch providers or model versions behind a stable endpoint. A client running Bedrock and Vertex side by side presents both through one base URL." },
        { name: "Compliance audit logging", sub: "In the client's own stack",
          body: "Every model interaction logged in the client's own stack. On cloud paths where OTel telemetry to Anthropic defaults off, <strong>the gateway audit log is where observability comes from</strong>." }
      ]
    });
    mount(prose, /Five capabilities a proxy/i, viz);
  });

  VZ.register(K + "10-deployment-architecture/05-data-residency-compliance-posture-zdr-eligibility", function (prose) {
    var viz = VZ.nodes({
      title: "Where inference data lives, by path",
      note: "Click a path for the encryption and governance detail.",
      items: [
        { name: "Anthropic direct", sub: "AES-256, ZDR available",
          body: "Infrastructure-level disk encryption, with zero data retention as the no-server-side-persistence option for eligible Enterprise orgs." },
        { name: "Amazon Bedrock", sub: "Client's AWS account, KMS optional",
          body: "AES-256 with AWS-managed keys, customer-managed keys available through KMS. Retention and key policy are governed by controls the client already audits." },
        { name: "Google Vertex AI", sub: "Client's GCP project, CMEK optional",
          body: "Google-managed encryption keys by default, customer-managed (CMEK) available. Same logic as Bedrock: the client's cloud governance applies." },
        { name: "Microsoft Foundry", sub: "The one that surprises people",
          body: "Foundry is an Azure-native deployment: Azure billing, Microsoft Entra ID authentication, and Azure RBAC policies apply. Confirm the data routing path with Anthropic before advising clients with cloud-specific data residency requirements." }
      ]
    });
    mount(prose, /Where inference data lives/i, viz);
  });

  /* ---------- 11 Delivery methodology ---------- */

  VZ.register(K + "11-delivery-methodology/01-use-case-identification-and-qualification", function (prose) {
    var viz = VZ.nodes({
      title: "Four criteria for a pilot-worthy use case",
      note: "A weak score on any one is a signal to reframe the use case or deprioritize it.",
      items: [
        { name: "Volume", sub: "Recurs often enough",
          body: "The task recurs frequently enough to generate meaningful data in 30 days. A one-off project doesn't qualify regardless of complexity." },
        { name: "Complexity", sub: "Real leverage, not just speed",
          body: "Claude adds real leverage, not just speed. If a junior developer could do the task in an afternoon, Claude's contribution is marginal. If it takes a senior engineer three weeks, there's structural gain available." },
        { name: "Measurability", sub: "Baseline before Day 1",
          body: "You can capture a baseline before Day 1. If you can't measure it before the pilot starts, you can't close the ROI loop at Day 30. This is non-negotiable." },
        { name: "Developer readiness", sub: "Willing to change workflow",
          body: "The team is willing to change their workflow, not just try a tool. Adoption has to be designed in." }
      ]
    });
    mount(prose, /Four criteria that separate/i, viz);
  });

  VZ.register(K + "11-delivery-methodology/02-pilot-design", function (prose) {
    var viz = VZ.steps({
      title: "Scope and duration are design decisions",
      note: "The default \u201crun it for a month and see what happens\u201d produces inconclusive data. Explicit scope and duration produce a closing argument.",
      steps: [
        { label: "Define the target use case precisely",
          body: "Not \u201ccode modernization\u201d but \u201cJava-to-Spring Boot migration of the auth service module.\u201d The more specific the scope, the cleaner the ROI attribution." },
        { label: "Choose the cohort based on ownership, not availability",
          body: "The developers actively working on the scoped use case, not those with the most calendar space." },
        { label: "Set the duration based on task cycle time",
          body: "Long enough for at least two complete task cycles (ticket-to-merge) per developer. For most migration work, 25\u201330 days is enough." },
        { label: "Lock the scope before Day 1",
          body: "Scope creep during a pilot dilutes the ROI story. If a new use case emerges, log it for Phase 2 and protect the original scope." }
      ]
    });
    mount(prose, /Scope and duration are design/i, viz);
  });

  VZ.register(K + "11-delivery-methodology/03-roi-measurement", function (prose) {
    var viz = VZ.nodes({
      title: "Four productivity metrics",
      note: "These four categories come from the Claude Code enablement playbook. Use them to structure both the baseline and the Day 30 scorecard.",
      items: [
        { name: "Developer Productivity", sub: "The core productivity story",
          body: "New feature development time, prototyping velocity, suggested code acceptance rate. Captured from PR analytics, JIRA, or sprint data." },
        { name: "Code Quality", sub: "Did speed cost quality?",
          body: "First-pass review success rate, security fix velocity, code coverage changes. Captured from PR review data and static analysis tools. Signals whether speed came at a quality cost." },
        { name: "Usage and Adoption", sub: "Real or nominal",
          body: "Daily/weekly active users, % using Claude Code after 30 days, hours in tool. Captured from Claude usage analytics. Shows whether adoption is real or nominal." },
        { name: "Sentiment and Culture", sub: "Leading indicator",
          body: "Developer NPS, qualitative feedback, other-team interest. Captured from short surveys (3\u20135 questions)." }
      ]
    });
    mount(prose, /Four productivity metrics/i, viz);
  });

  VZ.register(K + "11-delivery-methodology/04-phased-rollout-and-change-management", function (prose) {
    var viz = VZ.steps({
      title: "From supervised to agentic",
      note: "Every Claude Code adoption follows a three-phase curve. The phases don't vary much by client. The duration and depth of each phase vary a lot.",
      steps: [
        { label: "Week 1: Supervised use",
          body: "Developers run Claude with manual approval for every action. They're building trust in the output and calibrating their prompting style. Velocity is often slower than without Claude. This is expected. <strong>Don't intervene on velocity in Week 1.</strong>" },
        { label: "Weeks 2\u20133: Increasing autonomy",
          body: "Developers begin approving more actions in advance and running Claude on larger task chunks. Plan mode usage increases. Some begin exploring auto-accept mode on low-risk tasks. This is where CLAUDE.md quality starts to matter." },
        { label: "Week 3\u20134: Agentic mode for defined task classes",
          body: "Developers identify specific task types where Claude's output is reliable and hand those off with minimal supervision. PR cycle time improvement becomes visible here." },
        { label: "Day 30+: Institutionalized pattern",
          body: "Usage is routine, not experimental. The team has developed informal norms about what to delegate, how to supervise, and how to brief Claude for new task types. This is the target state. It can't be forced earlier." }
      ]
    });
    mount(prose, /From supervised to agentic/i, viz);
  });

  VZ.register(K + "11-delivery-methodology/05-champion-enablement-and-internal-documentation", function (prose) {
    var viz = VZ.nodes({
      title: "The champion role",
      note: "A named champion with a clear job description outlasts an enthusiastic team with no ownership.",
      items: [
        { name: "What they do", sub: "Active maintenance and growth",
          body: "Maintains and evolves CLAUDE.md files as the codebase and team practices change. Runs weekly office hours or a standing team channel. Onboards new developers. Escalates adoption blockers that need consultant support." },
        { name: "What they don't do", sub: "Be the only expert",
          body: "The champion is not the team's Claude Code help desk. Their job is to build the team's collective capability, not to field every question personally. If they become the sole knowledge holder, the deployment is fragile." },
        { name: "What they need", sub: "Documented handoff and escalation path",
          body: "A populated CLAUDE.md, a custom command catalogue with at least three to five commands, and a clear line to the consultant for issues that exceed their scope. The handoff conversation happens before Day 30, not on it." },
        { name: "What makes a good candidate", sub: "Influence plus intrinsic motivation",
          body: "Senior enough to influence team norms. Technical enough to write CLAUDE.md and evaluate custom commands. Intrinsically motivated, not assigned." }
      ]
    });
    mount(prose, /Being a Claude Code champion/i, viz);
  });

  VZ.register(K + "11-delivery-methodology/06-preempting-common-failure-modes", function (prose) {
    var viz = VZ.nodes({
      title: "Six failure modes. All of them are preemptable.",
      note: "None of these failures are technical. Every one of them is a process gap that appears before Day 30 and compounds after the consultant leaves.",
      items: [
        { name: "Failure 1", sub: "No baseline captured",
          body: "The ROI case falls apart at the Day 30 readout because there is no before state to compare against. The sponsor has no defensible number. Renewal conversation cannot land.<br><strong>Preemption:</strong> baseline sprint in the week before kickoff, non-negotiable." },
        { name: "Failure 2", sub: "Champion not identified",
          body: "Adoption drops sharply 30 to 60 days after the engagement ends. No one owns the CLAUDE.md. New developers don't get onboarded.<br><strong>Preemption:</strong> name the champion by Day 15, begin handoff preparation in Phase 2." },
        { name: "Failure 3", sub: "Use case too marginal",
          body: "Metrics look flat at Day 30 even with high usage. The sponsor expected transformational impact and saw incremental improvement.<br><strong>Preemption:</strong> run the structural vs. marginal qualification from Lesson 1 before scoping the pilot." },
        { name: "Failure 4", sub: "Supervised mode stagnation",
          body: "Usage metrics are low or plateau after week one. Developers report the tool is \u201cslow\u201d or \u201cnot useful.\u201d PR cycle time doesn't change.<br><strong>Preemption:</strong> weekly CoE touchpoint with usage review; workflow-fit coaching for stalled developers in Phase 2." },
        { name: "Failure 5", sub: "CLAUDE.md not maintained",
          body: "Claude reverts to generic behavior as the codebase evolves past what the initial CLAUDE.md describes. Team trust erodes.<br><strong>Preemption:</strong> weekly CLAUDE.md review as a named champion responsibility; include in the champion plan artifact." },
        { name: "Failure 6", sub: "Readout not tied to business outcome",
          body: "The Day 30 readout presents usage metrics and developer testimonials but no business-level translation. The CIO is not engaged. Renewal stalls in procurement.<br><strong>Preemption:</strong> align the CIO narrative with the sponsor in week one using the framework from Lesson 3." }
      ]
    });
    mount(prose, /Six failure modes/i, viz);
  });

  VZ.register(K + "11-delivery-methodology/07-30-day-claude-code-activation", function (prose) {
    var viz = VZ.steps({
      title: "Five phases, each with a clear exit condition",
      note: "The activation arc is not a project plan with tasks. It is a rhythm with phase gates.",
      steps: [
        { label: "Pre-kickoff discovery",
          body: "Use case qualification using the framework from Lesson 1. Cohort selection and availability confirmation. Baseline data collection from version control. Draft CLAUDE.md for the pilot project.<br><strong>Exit condition:</strong> baseline captured, CLAUDE.md drafted, cohort confirmed, kickoff date set." },
        { label: "Week 1: Onboarding sprint",
          body: "All cohort members install Claude Code, connect to the approved deployment configuration, and run their first tasks in supervised mode. First office hours session on Day 3 or 4.<br><strong>Exit condition:</strong> full cohort is active, no installation blockers outstanding." },
        { label: "Weeks 2 to 3: Active pilot",
          body: "Weekly CoE touchpoint on Day 8 and Day 15. Usage data review at each touchpoint. Workflow coaching for stalled developers. Champion candidate identification in week three.<br><strong>Exit condition:</strong> at least half the cohort has moved past supervised mode; champion candidate identified." },
        { label: "Week 4: Ramp and showcase prep",
          body: "Compile metrics against success criteria. Draft Day 30 readout and CIO narrative. Champion conversation and handoff preparation: CLAUDE.md review, command catalogue build, escalation path documented. Readout delivered to sponsor 48 hours before the showcase.<br><strong>Exit condition:</strong> readout sent, champion briefed, four artifacts complete." },
        { label: "Day 30: Showcase and readout",
          body: "Live demo from two or three cohort developers using real code on the pilot use case. Metrics readout against success criteria with headline number first. Renewal conversation: what phase two looks like, who the champion is, what the next 90 days unlock. Sponsor in the room. If the sponsor is not available, reschedule." }
      ]
    });
    mount(prose, /Five phases/i, viz);
  });
})();
