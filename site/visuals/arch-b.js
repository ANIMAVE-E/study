/* Study Lab - live visuals, path claude-architect, courses 05-07
   (05-claude-platform-101, 06-claude-code-101, 07-introduction-to-model-context-protocol).
   Every label/body is taken verbatim from the lesson text. Built on window.VZ (_lib.js). */
(function () {
  "use strict";
  if (!window.VZ) return;

  var HEAD = /^H[1-6]$/;

  /* first heading in prose whose text matches re */
  function findHeading(prose, re) {
    var hs = prose.querySelectorAll("h1,h2,h3,h4,h5,h6"), i;
    for (i = 0; i < hs.length; i++) { if (re.test(hs[i].textContent || "")) return hs[i]; }
    return null;
  }
  function isImgOnly(n) {
    return n.tagName === "IMG" || (n.querySelector && n.querySelector("img") && !(n.textContent || "").trim());
  }

  /* Put viz where the lesson's own list sits (the list is what the viz restates):
     inserted just before the first <ul>/<ol> under the heading, list hidden.
     opts.imgs hides image-only blocks in the same section (the flat diagram). */
  function replaceList(prose, re, viz, opts) {
    opts = opts || {};
    var h = findHeading(prose, re);
    if (!h) { VZ.prepend(prose, viz); return; }
    var n = h.nextElementSibling, list = null, imgs = [];
    while (n && !HEAD.test(n.tagName)) {
      if (!list && /^(UL|OL)$/.test(n.tagName)) list = n;
      if (isImgOnly(n)) imgs.push(n);
      n = n.nextElementSibling;
    }
    if (list) { list.insertAdjacentElement("beforebegin", viz); list.classList.add("viz-hidden"); }
    else { h.insertAdjacentElement("afterend", viz); }
    if (opts.imgs) imgs.forEach(function (im) { im.classList.add("viz-hidden"); });
  }

  /* Put viz right before a heading (end of the previous section / intro).
     opts.prevImg hides the nearest image-only block above it (the flat diagram). */
  function beforeHeading(prose, re, viz, opts) {
    opts = opts || {};
    var h = re ? findHeading(prose, re) : prose.querySelector("h1,h2,h3,h4,h5,h6");
    if (!h) { VZ.prepend(prose, viz); return; }
    h.insertAdjacentElement("beforebegin", viz);
    if (opts.prevImg) {
      var p = viz.previousElementSibling;
      while (p && !HEAD.test(p.tagName)) {
        if (isImgOnly(p)) { p.classList.add("viz-hidden"); break; }
        p = p.previousElementSibling;
      }
    }
  }

  /* ---------- 05 Claude Platform 101 ---------- */

  VZ.register("claude-architect/05-claude-platform-101/01-what-is-the-claude-platform", function (prose) {
    var viz = VZ.nodes({
      title: "The three layers of the platform",
      note: "The shorthand: <strong>build with primitives, scale on infrastructure, run with control.</strong>",
      items: [
        { name: "Primitives", sub: "build with primitives",
          body: "The API building blocks tuned to Claude. This is the Messages API, tool use, files, web search, code execution, MCP servers, and skills. These are the pieces you actually call from your code." },
        { name: "Infrastructure", sub: "scale on infrastructure",
          body: "What you need to build and scale agentic systems past a prototype. Managed agents, retries, queues, observability - the plumbing that keeps things running when one Claude call becomes a thousand." },
        { name: "Controls", sub: "run with control",
          body: "The tools for running those systems in production, like dashboards and evals. These are the dials your team uses once it's live." }
      ]
    });
    replaceList(prose, /three layers of the platform/i, viz, { imgs: true });
  });

  VZ.register("claude-architect/05-claude-platform-101/03-choosing-the-right-model", function (prose) {
    var viz = VZ.nodes({
      title: "The model tiers",
      note: "You choose between them with the <code>model</code> parameter in your API call. The right model is the cheapest one whose output you'd actually ship.",
      items: [
        { name: "Fable", sub: "highest available capability",
          body: "Claude Fable is our most capable model yet - a new tier that sits above Opus, built for your toughest challenges. It comes at a higher cost than Opus, so reserve it for work where that extra capability is worth paying for." },
        { name: "Opus", sub: "hard problems",
          body: "Claude Opus is the most capable of the three core model families, but also the slowest and highest cost of the three. Use it for deep reasoning, complex analysis, multi-step coding, and nuanced writing." },
        { name: "Sonnet", sub: "daily work",
          body: "Claude Sonnet sits in the sweet spot: a balanced combination of intelligence, speed, and cost that works well for most production work." },
        { name: "Haiku", sub: "volume",
          body: "Claude Haiku is the fastest and lowest cost, optimized for speed and cost efficiency rather than maximum intelligence. Use it for high-volume, low-complexity work like classification, extraction, and routing." }
      ]
    });
    replaceList(prose, /the model tiers/i, viz, { imgs: true });
  });

  VZ.register("claude-architect/05-claude-platform-101/04-the-agent-loop-explained", function (prose) {
    var viz = VZ.steps({
      title: "The agent loop",
      note: "An agent is <strong>Claude in a loop</strong>: observe, decide, act, repeat. You own the loop and the tools. Claude owns the reasoning.",
      steps: [
        { label: "Send a message", body: "Send a message to Claude with tools available." },
        { label: "Claude responds", body: "Claude responds with either a final answer or a request to use a tool you defined." },
        { label: "Run the tool", body: "Your code executes that tool." },
        { label: "Send the result back", body: "You send the result back to Claude." },
        { label: "Repeat until end_turn", body: "Repeat until the <strong>stop reason</strong> is <code>end_turn</code>." }
      ]
    });
    replaceList(prose, /what an agent actually is/i, viz);
  });

  VZ.register("claude-architect/05-claude-platform-101/05-what-is-tool-use", function (prose) {
    var viz = VZ.steps({
      title: "What a tool call looks like",
      note: "<strong>Claude doesn't execute the tool - your code does.</strong>",
      steps: [
        { label: "Claude requests", body: "<strong>Claude requests</strong> a tool call. On the first turn, Claude comes back with <code>stop_reason: \"tool_use\"</code> - that's our signal." },
        { label: "Your code executes", body: "<strong>Your code executes</strong> the function." },
        { label: "Result goes back", body: "<strong>The result goes back to Claude</strong>, and it keeps going. You feed it back as a <strong>tool result</strong> - a user message containing a <code>tool_result</code> block tied to the tool call's id." }
      ]
    });
    replaceList(prose, /what a tool is/i, viz);
  });

  VZ.register("claude-architect/05-claude-platform-101/07-built-in-tools", function (prose) {
    var viz = VZ.nodes({
      title: "Server tools vs. client tools",
      note: "Server tools: declared by you, run by Anthropic. Client tools run where your code runs.",
      items: [
        { name: "Web search", sub: "Server tool", body: "Searches the internet and returns results with citations." },
        { name: "Code execution", sub: "Server tool", body: "Writes and runs Python in a sandbox." },
        { name: "Web fetch", sub: "Server tool", body: "Retrieves full content from URLs." },
        { name: "Memory", sub: "Client tool", body: "Claude reads and writes memory across sessions." },
        { name: "Bash", sub: "Client tool", body: "A persistent bash shell so Claude can execute commands." }
      ]
    });
    replaceList(prose, /server tools: declared by you/i, viz);
  });

  VZ.register("claude-architect/05-claude-platform-101/09-mcp", function (prose) {
    var viz = VZ.nodes({
      title: "Tools vs. skills vs. MCP",
      note: "These three features do different jobs.",
      items: [
        { name: "Tools", sub: "for your stuff",
          body: "Connect Claude to your internal systems - your database, your project tracker, your proprietary APIs. You own the code, so you also own the maintenance." },
        { name: "Skills", sub: "for your processes",
          body: "Teach Claude a procedure - your report template, your review checklist. Skills are instructions, not necessarily integrations." },
        { name: "MCP", sub: "for everyone else's stuff",
          body: "Connects Claude to third-party services, where the service provider maintains the integration. You don't write the Asana wrapper - Asana did." }
      ]
    });
    replaceList(prose, /tools vs\. skills vs\. mcp/i, viz, { imgs: true });
  });

  VZ.register("claude-architect/05-claude-platform-101/10-context-management", function (prose) {
    var viz = VZ.nodes({
      title: "Four patterns, one goal",
      note: "Anthropic publishes <strong>four patterns</strong> for managing context in long-running agents. Three are first-class API features, and one is a design pattern.",
      items: [
        { name: "Just-in-time context", sub: "load what the agent needs now",
          body: "Don't load everything upfront. Load what the agent needs <em>now</em>, and let it pull more in via tools when it asks. This is the design pattern of the four." },
        { name: "Server-side compaction", sub: "summarizes old turns",
          body: "When a conversation runs long, Anthropic's server-side compaction summarizes old turns into a single block. You opt in by adding a <code>context_management</code> key to your request." },
        { name: "Prompt caching", sub: "reuse at a fraction of the cost",
          body: "Mark the stable parts of a request - the system prompt, the tool definitions, a long document - and reuse them across calls at a fraction of the cost." },
        { name: "The memory tool", sub: "survives across sessions",
          body: "Claude reads and writes to a memory directory via tool calls. You implement the storage backend client-side - a file system, a database, an encrypted store, whatever you want." }
      ]
    });
    beforeHeading(prose, /pattern 1/i, viz, { prevImg: true });
  });

  VZ.register("claude-architect/05-claude-platform-101/11-what-are-managed-agents", function (prose) {
    var viz = VZ.nodes({
      title: "The building blocks",
      note: "A fully managed, stateful agent experience built on:",
      items: [
        { name: "Agents", sub: "definitions with specific tools, personas, and capabilities" },
        { name: "Sessions", sub: "individual runs you fire off from your own application" },
        { name: "Environments", sub: "sandboxes with the right packages and network controls" },
        { name: "Tools", sub: "including custom tools on your back end" },
        { name: "MCP", sub: "connections to services like Slack and Asana" },
        { name: "Memory", sub: "a store the agent reads before starting and writes to when done" },
        { name: "Outcomes", sub: "rubrics and graders that define and check what done looks like" },
        { name: "Multi-agent coordination", sub: "coordinators delegating to specialists" }
      ]
    });
    replaceList(prose, /the building blocks/i, viz);
  });

  VZ.register("claude-architect/05-claude-platform-101/12-building-your-first-managed-agent", function (prose) {
    var viz = VZ.steps({
      title: "The four primitives",
      note: "There are four primitives, and they come in order. You're not running a while loop. You're sending events and reading events.",
      steps: [
        { label: "Agent", body: "The persona: model, system prompt, and toolset. This is reusable across many runs." },
        { label: "Environment", body: "Where the agent runs: cloud or self-hosted, networking config, and so on." },
        { label: "Session", body: "A single run of an agent inside a certain environment. The session is the unit of work." },
        { label: "Events", body: "The messages flowing in and out: the agent's actions, the tool calls, the results, the replies." }
      ]
    });
    replaceList(prose, /the four primitives/i, viz);
  });

  /* ---------- 06 Claude Code 101 ---------- */

  VZ.register("claude-architect/06-claude-code-101/02-how-claude-code-works", function (prose) {
    var viz = VZ.steps({
      title: "The Agentic Loop",
      note: "Throughout this loop, you can add context, interrupt, or steer the model to help guide it toward your goal.",
      steps: [
        { label: "You enter a prompt", body: "You enter a prompt into Claude Code." },
        { label: "Gathers context", body: "Claude gathers the context it needs by interacting with the model, which returns text or a tool call that Claude Code can execute." },
        { label: "Takes action", body: "It takes action - for example, editing a file or running a command." },
        { label: "Verifies the results", body: "It verifies the results and determines whether they achieve what your prompt set out to do." },
        { label: "Finish or loop back", body: "If they do, Claude finishes and waits for the next prompt. If they don't, it loops back and tries again until the results are complete and verifiable." }
      ]
    });
    replaceList(prose, /the agentic loop/i, viz, { imgs: true });
  });

  VZ.register("claude-architect/06-claude-code-101/05-the-explore-plan-code-commit-workflow", function (prose) {
    var viz = VZ.steps({
      title: "Explore, Plan, Code, and Commit",
      note: "The fastest way to handle the first two steps is with <strong>Plan Mode</strong>.",
      steps: [
        { label: "Explore", body: "Explore gives Claude the relevant context it needs for your project." },
        { label: "Plan", body: "Plan creates a plan of action that Claude uses to measure success." },
        { label: "Code", body: "Code is the back and forth between you and Claude before settling on the final outcome.<br><em>Define a success criteria. Add tools. Include a test suite.</em>" },
        { label: "Commit", body: "Commit helps you review and push your code so you can start on your next feature.<br><em>Before you commit, run a subagent code reviewer to look at your work.</em>" }
      ]
    });
    beforeHeading(prose, null, viz);
  });

  VZ.register("claude-architect/06-claude-code-101/11-mcp", function (prose) {
    var viz = VZ.nodes({
      title: "Scoping Servers",
      note: "MCP servers can be scoped in three ways:",
      items: [
        { name: "Local", sub: "just for you", body: "Only available in the current project, just for you." },
        { name: "User", sub: "across all your projects", body: "Available across all your projects." },
        { name: "Project", sub: ".mcp.json", body: "Uses a <code>.mcp.json</code> file that you check into version control so anyone on the codebase gets the exact same servers automatically." }
      ]
    });
    replaceList(prose, /scoping servers/i, viz);
  });

  /* ---------- 07 Introduction to Model Context Protocol ---------- */

  VZ.register("claude-architect/07-introduction-to-model-context-protocol/02-introducing-mcp", function (prose) {
    var viz = VZ.nodes({
      title: "MCP architecture",
      note: "An MCP Client (your server) connecting to MCP Servers that contain tools, prompts, and resources. Each MCP Server acts as an interface to some outside service.",
      items: [
        { name: "MCP Client", sub: "your server",
          body: "Your application connects to this MCP server instead of implementing everything from scratch." },
        { name: "MCP Server", sub: "an interface to an outside service",
          body: "MCP Servers provide access to data or functionality implemented by outside services. They act as specialized interfaces that expose tools, prompts, and resources in a standardized way." },
        { name: "Tools", sub: "exposed by the server",
          body: "In our GitHub example, the MCP Server for GitHub contains tools like <code>get_repos()</code> and connects directly to GitHub's API." },
        { name: "Prompts", sub: "exposed by the server" },
        { name: "Resources", sub: "exposed by the server" },
        { name: "Outside service", sub: "GitHub, in the example",
          body: "The MCP Server wraps up tons of functionality around GitHub and exposes it as a standardized set of tools." }
      ]
    });
    beforeHeading(prose, null, viz, { prevImg: true });
  });

  VZ.register("claude-architect/07-introduction-to-model-context-protocol/03-mcp-clients", function (prose) {
    var viz = VZ.steps({
      title: "How It All Works Together",
      note: "A user asks \"What repositories do I have?\" Here's the step-by-step flow.",
      steps: [
        { label: "User Query", body: "The user submits their question to your server" },
        { label: "Tool Discovery", body: "Your server needs to know what tools are available to send to Claude" },
        { label: "List Tools Exchange", body: "Your server asks the MCP client for available tools" },
        { label: "MCP Communication", body: "The MCP client sends a <code>ListToolsRequest</code> to the MCP server and receives a <code>ListToolsResult</code>" },
        { label: "Claude Request", body: "Your server sends the user's query plus the available tools to Claude" },
        { label: "Tool Use Decision", body: "Claude decides it needs to call a tool to answer the question" },
        { label: "Tool Execution Request", body: "Your server asks the MCP client to run the tool Claude specified" },
        { label: "External API Call", body: "The MCP client sends a <code>CallToolRequest</code> to the MCP server, which makes the actual GitHub API call" },
        { label: "Results Flow Back", body: "GitHub responds with repository data, which flows back through the MCP server as a <code>CallToolResult</code>" },
        { label: "Tool Result to Claude", body: "Your server sends the tool results back to Claude" },
        { label: "Final Response", body: "Claude formulates a final answer using the repository data" },
        { label: "User Gets Answer", body: "Your server delivers Claude's response back to the user" }
      ]
    });
    replaceList(prose, /how it all works together/i, viz, { imgs: true });
  });

  VZ.register("claude-architect/07-introduction-to-model-context-protocol/08-implementing-a-client", function (prose) {
    var viz = VZ.steps({
      title: "Here's what happens behind the scenes",
      steps: [
        { label: "Get available tools", body: "Your application uses the client to get available tools" },
        { label: "Send to Claude", body: "These tools are sent to Claude along with your question" },
        { label: "Claude picks a tool", body: "Claude decides to use the <code>read_doc_contents</code> tool" },
        { label: "Execute the tool", body: "Your application uses the client to execute that tool" },
        { label: "Result returned", body: "The result is returned to Claude, who then responds to you" }
      ]
    });
    replaceList(prose, /putting it all together/i, viz);
  });

  VZ.register("claude-architect/07-introduction-to-model-context-protocol/14-mcp-review", function (prose) {
    var viz = VZ.nodes({
      title: "Choosing the Right Primitive",
      note: "Tools serve the model, resources serve your app, and prompts serve your users.",
      items: [
        { name: "Tools", sub: "Model-Controlled",
          body: "The AI model decides when to call these functions, and the results are used directly by Claude to accomplish tasks. Need to give Claude new capabilities? Use tools." },
        { name: "Resources", sub: "App-Controlled",
          body: "Your app decides when to fetch resource data and how to use it - typically for UI elements or to add context to conversations. Need to get data into your app for UI or context? Use resources." },
        { name: "Prompts", sub: "User-Controlled",
          body: "Users decide when to run these predefined workflows through UI interactions like button clicks, menu selections, or slash commands. Want to create predefined workflows for users? Use prompts." }
      ]
    });
    beforeHeading(prose, null, viz, { prevImg: true });
  });
})();
