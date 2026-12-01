/* Study Lab - VZ.lesson step-throughs, path claude-architect, courses 05-07
   (05-claude-platform-101, 06-claude-code-101, 07-introduction-to-model-context-protocol).
   Every label, sentence, example and predict answer is taken (verbatim or lightly trimmed)
   from that lesson's .md. The only added wording is each "Picture it" metaphor.

   Engine notes, applied throughout (see _lib.js / lesson.css):
   - every step lists EVERY box: .lsn-slot is display:flex, so an omitted box is not hidden,
     it only goes stale. "Not yet / removed" is shown with ghost instead.
   - a box's sub line only exists if its FIRST occurrence has sub != null, so step 1 sets sub:"".
   - every tag text used on a box keeps its width in the tag row, so tags stay few and short. */
(function () {
  "use strict";
  if (!window.VZ || !VZ.lesson) return;

  var CHECK = "\u2713";

  /* ================= 05 Claude Platform 101 ================= */

  /* ---- 04 The agent loop explained ---- */
  VZ.register("claude-architect/05-claude-platform-101/04-the-agent-loop-explained", function (prose) {
    function boxes() {
      return [
        { id: "send", label: "Send", tone: "green" },
        { id: "respond", label: "Respond", tone: "violet" },
        { id: "execute", label: "Execute", tone: "orange" },
        { id: "result", label: "Result", tone: "orange" },
        { id: "repeat", label: "Repeat", tone: "mint" }
      ];
    }
    var viz = VZ.lesson({
      title: "The agent loop, end to end",
      eyebrow: "What an agent actually is",
      layout: "chain",
      model: {
        kind: "code",
        head: "The agent loop (lightly trimmed from the lesson)",
        lines: [
          "tools = [{\"name\": \"get_weather\", \"description\": ..., \"input_schema\": ...}]",
          "messages = [{\"role\": \"user\", \"content\": \"What should I wear in Austin today?\"}]",
          "while True:",
          "    response = client.messages.create(..., tools=tools, messages=messages)",
          "    if response.stop_reason == \"end_turn\":",
          "        break  # Claude is done. Print the final text and break.",
          "    if response.stop_reason == \"tool_use\":",
          "        for block in response.content:  # find the tool use blocks",
          "            result = run_tool(block.name, block.input)",
          "            tool_results.append({\"type\": \"tool_result\",",
          "                \"tool_use_id\": block.id, \"content\": result})",
          "        messages.append({\"role\": \"assistant\", \"content\": response.content})",
          "        messages.append({\"role\": \"user\", \"content\": tool_results})"
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "An agent is Claude in a loop",
          body: [
            "An agent is an autonomous version of Claude, running both sides of the messaging loop without a human in the middle.",
            "It receives a task, picks a tool, and executes code in a loop until Claude decides the task is done."
          ],
          callout: {
            label: "Picture it",
            text: "A chef and a runner. The chef (Claude) calls for an ingredient, the runner (your code) fetches it, and they repeat until the chef says the dish is done."
          },
          stage: { boxes: boxes(), arrows: "auto", note: "Observe, decide, act, repeat." },
          model: { highlight: [3] }
        },
        {
          kind: "Step 1",
          title: "Send a message, with tools available",
          body: [
            "Send a message to Claude with tools available.",
            "The tools array tells Claude what's available: a name, a description, and a JSON schema for the inputs."
          ],
          example: "User message: \"What should I wear in Austin today?\"\nTool: get_weather, \"Get the current weather for a city.\"\nModel: claude-sonnet-5, max_tokens=1024",
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["send"], activeArrows: [["send", "respond"]],
            note: "A fake tool called get_weather keeps the demo free of a database or a UI."
          },
          model: { highlight: [1, 2, 4] }
        },
        {
          kind: "Step 2",
          title: "Claude answers, or asks for a tool",
          body: [
            "Claude responds with either a final answer or a request to use a tool you defined.",
            "Claude has no way to know the weather on its own, so it has to call the tool, read the result, and then give you an answer."
          ],
          predict: {
            q: "Turn one comes back. Claude can't know Austin's weather on its own. Which stop reason do you expect?",
            a: "tool_use. Claude requests get_weather for Austin, and your code returns the temperature and conditions."
          },
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["respond"], activeArrows: [["respond", "execute"]],
            tags: [{ on: "respond", text: "tool_use", hot: true }],
            note: "Each iteration switches on the response's stop reason."
          },
          model: { highlight: [5, 7] }
        },
        {
          kind: "Step 3",
          title: "Your code runs the tool, not Claude",
          body: [
            "Your code executes that tool.",
            "run_tool is just a hardcoded lookup. In a real app, this would hit your database, an API, whatever."
          ],
          example: "run_tool(\"get_weather\", {\"city\": \"Austin\"})\n\u2192 \"Weather in Austin: 95F, sunny\"",
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "You own the loop and the tools. Claude owns the reasoning."
          },
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["execute"], activeArrows: [["execute", "result"]],
            note: "Find the tool use blocks in the response and run each one."
          },
          model: { highlight: [8, 9] }
        },
        {
          kind: "Step 4",
          title: "The result goes back into messages",
          body: [
            "You send the result back to Claude.",
            "Push the assistant's response and your tool results back into messages, then loop again so Claude can answer."
          ],
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["result"], activeArrows: [["result", "repeat"]],
            note: "Each tool_result carries the tool_use_id of its tool use block."
          },
          model: { highlight: [10, 11, 12, 13] }
        },
        {
          kind: "Step 5",
          title: "The loop ends on end_turn",
          body: [
            "Repeat until the stop reason is end_turn.",
            "On end_turn, Claude is done: print the final text and break."
          ],
          example: "Turn one: stop reason tool_use. Claude requests get_weather for Austin.\nTurn two: stop reason end_turn. Claude tells you to wear something light and breathable.",
          predict: {
            q: "Count it up. How many API calls and tool executions did the Austin run take?",
            a: "Two API calls, one tool execution, one final answer. That's the entire loop."
          },
          stage: {
            boxes: (function () { var b = boxes(); b[4].badge = CHECK; return b; })(),
            arrows: "auto",
            active: ["repeat"],
            tags: [{ on: "repeat", text: "end_turn", hot: true }],
            note: "Everything you build with the Claude API is going to be similar to this."
          },
          model: { highlight: [5, 6] }
        },
        {
          kind: "Scale",
          title: "The same loop runs in production",
          body: [
            "In a real environment, this same loop powers a compliance agent that reads a structural report, looks up the relevant building codes via a tool, and writes risk findings back to the database.",
            "The shape of the loop is identical to what you just ran."
          ],
          example: "The differences:\n\u2022 Real tools instead of a mock weather lookup.\n\u2022 Results stream back to the UI as server-sent events.\n\u2022 Findings get persisted to a risk-finding table.",
          callout: {
            label: "Notice",
            tone: "notice",
            text: "When you don't want to own the loop, managed agents run this exact loop for you on Anthropic's infrastructure."
          },
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["execute"],
            tags: [{ on: "execute", text: "real tools", hot: true }],
            note: "Only the tools and plumbing change."
          },
          model: { highlight: [9] }
        }
      ]
    });
    VZ.mountAfter(prose, /what an agent actually is/i, viz, { fallbackTop: true });
  });

  /* ---- 05 What is tool use? ---- */
  VZ.register("claude-architect/05-claude-platform-101/05-what-is-tool-use", function (prose) {
    function boxes(badgeDef) {
      return [
        { id: "def", label: "Tool", sub: "JSON schema", tone: "mint", badge: badgeDef || "" },
        { id: "claude", label: "Claude", sub: "requests", tone: "violet" },
        { id: "code", label: "Your code", sub: "executes", tone: "orange" },
        { id: "result", label: "Result", sub: "goes back", tone: "green" }
      ];
    }
    var viz = VZ.lesson({
      title: "Claude requests, your code executes",
      eyebrow: "What a tool is",
      layout: "chain",
      model: {
        kind: "code",
        head: "Two tools, one loop (lightly trimmed from the lesson)",
        lines: [
          "const tools = [{ name: \"get_weather\", ... }, { name: \"get_forecast\", ... }];",
          "function runTool(name, input) {",
          "  switch (name) {",
          "    case \"get_weather\": return getWeather(input.city);",
          "    case \"get_forecast\": return getForecast(input.city);",
          "  }",
          "}",
          "while (true) {",
          "  const response = await client.messages.create({ ..., messages, tools });",
          "  if (response.stop_reason !== \"tool_use\") break;  // Claude is done",
          "  messages.push({ role: \"assistant\", content: response.content });",
          "  const toolResults = response.content",
          "    .filter((block) => block.type === \"tool_use\")",
          "    .map((block) => ({ type: \"tool_result\", tool_use_id: block.id,",
          "      content: runTool(block.name, block.input) }));",
          "  messages.push({ role: \"user\", content: toolResults });",
          "}"
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Claude decides, your code executes",
          body: [
            "A tool is a function you define and expose to Claude. You describe what it does and what inputs it takes, and Claude decides when to call it.",
            "The key thing to internalize: Claude doesn't execute the tool. Your code does."
          ],
          callout: {
            label: "Picture it",
            text: "A doctor ordering a blood test. The doctor (Claude) decides which test to order, the lab (your code) runs it, and the results come back to the doctor's desk."
          },
          stage: { boxes: boxes(), arrows: "auto", note: "Claude requests. Your code executes. The result goes back." },
          model: { highlight: [1] }
        },
        {
          kind: "Define",
          title: "Three parts, and the description matters most",
          body: [
            "Tools are JSON schemas with three parts: a name, a description, and an input schema. You pass them to Claude in the request body as a tools array.",
            "The description is what Claude reads to decide whether to call the tool. Vague descriptions are the number one reason agents misfire."
          ],
          example: "name: \"lookup_building_code\"\ndescription: \"Look up a specific building code section by its identifier. Returns the full text of that code section.\"\ninput_schema: { section: string }, required: [\"section\"]",
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["def"], activeArrows: [["def", "claude"]],
            note: "Be specific."
          },
          model: { highlight: [1] }
        },
        {
          kind: "Step 1",
          title: "Claude requests the call",
          body: [
            "On the first turn, Claude comes back with stop_reason: \"tool_use\". That's our signal.",
            "The response holds a tool_use content block that names the tool and the input Claude wants to call it with."
          ],
          predict: {
            q: "Claude wants lookup_building_code. Who actually runs it?",
            a: "Your code does. Claude doesn't execute the tool: your loop calls lookup_building_code with the parameter Claude requested."
          },
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["claude"], activeArrows: [["claude", "code"]],
            tags: [{ on: "claude", text: "tool_use", hot: true }],
            note: "stop_reason: \"tool_use\" is your signal to run the tool."
          },
          model: { highlight: [10] }
        },
        {
          kind: "Step 2",
          title: "Your code executes the function",
          body: [
            "Your loop calls the tool with the parameter Claude requested.",
            "With several tools, runTool dispatches on the tool name with a switch statement. This block of code is just where your code actually runs."
          ],
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["code"], activeArrows: [["code", "result"]],
            note: "runTool: where your code actually runs."
          },
          model: { highlight: [2, 3, 4, 5, 6, 7] }
        },
        {
          kind: "Step 3",
          title: "The result goes back, and Claude keeps going",
          body: [
            "You feed the result back as a tool result: a user message containing a tool_result block tied to the tool call's id.",
            "Then Claude keeps going. You can keep calling tools and returning results to Claude until it has what it needs."
          ],
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["result"],
            tags: [{ on: "result", text: "tool_result", hot: true }],
            note: "tool_use_id ties each result to its call."
          },
          model: { highlight: [14, 15, 16] }
        },
        {
          kind: "Compare",
          title: "Give it two tools and Claude picks",
          body: [
            "Packing for a three-day trip to Denver, you want both today's weather and the forecast, so you declare two tools.",
            "Claude read the descriptions, mapped your prompt to \"today's weather\" and \"the next few days,\" and picked the right tool for each."
          ],
          example: "get_weather: \"Get today's current weather for a city.\"\nget_forecast: \"Get the weather forecast for the next few days for a city.\"\nAnswer: pack layers, expect snow flurries today, warming through the week.",
          predict: {
            q: "You want a third tool. What do you change?",
            a: "Add it to the array, add a case to the switch, and you're done."
          },
          stage: {
            boxes: boxes("2"), arrows: "auto",
            active: ["claude"], activeArrows: [["def", "claude"]],
            note: "Sometimes both in the same turn, sometimes one after the other."
          },
          model: { highlight: [1, 4, 5] }
        },
        {
          kind: "Shortcut",
          title: "The tool runner handles the loop for you",
          body: [
            "The tool runner ships in beta in the Claude SDKs. You define each tool once, and the runner handles the entire tool use / tool result loop internally.",
            "No while loop, no stop reason switch, no manually pushing tool results back into messages."
          ],
          example: "const weatherTool = betaZodTool({\n  name: \"get_weather\",\n  inputSchema: z.object({ city: z.string() }),\n  run: async ({ city }) => getWeather(city),\n});\nconst finalMessage = await runner;",
          callout: {
            label: "Notice",
            tone: "notice",
            text: "Two red flags in the hand-written version: a lot of code for two simple lookups, and handwriting JSON schemas for every function is like writing your code twice."
          },
          stage: {
            boxes: boxes("2"), arrows: "auto",
            active: ["code"],
            tags: [{ on: "code", text: "tool runner", hot: true }],
            note: "Awaiting the runner returns the final assistant message."
          },
          model: { highlight: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17] }
        }
      ]
    });
    VZ.mountAfter(prose, /what a tool is/i, viz, { fallbackTop: true });
  });

  /* ---- 01 What is the Claude Platform? ---- */
  VZ.register("claude-architect/05-claude-platform-101/01-what-is-the-claude-platform", function (prose) {
    function boxes(subs) {
      subs = subs || {};
      return [
        { id: "prim", label: "Primitives", sub: subs.prim || "", tone: "green" },
        { id: "infra", label: "Infrastructure", sub: subs.infra || "", tone: "violet" },
        { id: "ctrl", label: "Controls", sub: subs.ctrl || "", tone: "orange" }
      ];
    }
    var viz = VZ.lesson({
      title: "The three layers of the platform",
      eyebrow: "Build, scale, run",
      layout: "stack",
      model: {
        kind: "table",
        head: "What lives in each layer",
        headers: ["Layer", "What's in it", "Shorthand"],
        rows: [
          ["Primitives", "Messages API, tool use, files, web search, code execution, MCP servers, skills", "build with primitives"],
          ["Infrastructure", "Managed agents, retries, queues, observability", "scale on infrastructure"],
          ["Controls", "Dashboards and evals", "run with control"]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "The platform is Claude, called from your code",
          body: [
            "The Claude Platform is Anthropic's infrastructure for building with Claude programmatically.",
            "Instead of chatting with Claude in a browser, you send structured requests from your code and get structured responses back."
          ],
          example: "The pieces:\n\u2022 A REST API you can call from any language\n\u2022 SDKs for different programming languages\n\u2022 Command line interfaces\n\u2022 A console to manage API keys, monitor usage, deploy managed agents, and test prompts",
          callout: {
            label: "Picture it",
            text: "Bricks, plumbing and a control panel. You build with the bricks, the plumbing keeps the building working once it fills up, and the control panel is what you adjust day to day."
          },
          stage: { boxes: boxes(), arrows: "auto", note: "Three layers stacked on top of each other." }
        },
        {
          kind: "Layer 1",
          title: "Primitives are what you call from code",
          body: [
            "Primitives are the API building blocks tuned to Claude: the Messages API, tool use, files, web search, code execution, MCP servers, and skills.",
            "These are the pieces you actually call from your code."
          ],
          stage: {
            boxes: boxes({ prim: "the pieces you call" }), arrows: "auto",
            active: ["prim"],
            tags: [{ on: "prim", text: "build", hot: true }],
            note: "Build with primitives."
          },
          model: { row: 1 }
        },
        {
          kind: "Layer 2",
          title: "Infrastructure takes you past a prototype",
          body: [
            "Infrastructure is what you need to build and scale agentic systems past a prototype.",
            "Managed agents, retries, queues, observability: the plumbing that keeps things running when one Claude call becomes a thousand."
          ],
          predict: {
            q: "One Claude call becomes a thousand. Which layer keeps things running?",
            a: "Infrastructure. Managed agents, retries, queues, observability: the plumbing that keeps things running when one Claude call becomes a thousand."
          },
          stage: {
            boxes: boxes({ infra: "the plumbing" }), arrows: "auto",
            active: ["infra"], activeArrows: [["prim", "infra"]],
            tags: [{ on: "infra", text: "scale", hot: true }],
            note: "Scale on infrastructure."
          },
          model: { row: 2 }
        },
        {
          kind: "Layer 3",
          title: "Controls are the dials once it's live",
          body: [
            "Controls are the tools for running those systems in production, like dashboards and evals.",
            "These are the dials your team uses once it's live."
          ],
          callout: {
            label: "The shorthand",
            tone: "rule",
            text: "Build with primitives, scale on infrastructure, run with control."
          },
          stage: {
            boxes: boxes({ ctrl: "the dials" }), arrows: "auto",
            active: ["ctrl"], activeArrows: [["infra", "ctrl"]],
            tags: [{ on: "ctrl", text: "run", hot: true }],
            note: "The Claude Console is where the infrastructure and control layers live."
          },
          model: { row: 3 }
        },
        {
          kind: "Example",
          title: "A help desk reply is one primitive call",
          body: [
            "Say your help desk app needs a button that drafts a reply from a ticket, following your team's tone and guidelines.",
            "This is a perfect use case for the Messages API: define a client, retrieve the ticket, call messages.create, and return the response to the button."
          ],
          example: "client.messages.create(\n    model=\"claude-haiku-4-5\",\n    max_tokens=1024,\n    system=TONE_AND_GUIDELINES,\n    messages=[{\"role\": \"user\", \"content\": ticket_content}],\n)",
          predict: {
            q: "Which model does the lesson pick for drafting the reply, and why?",
            a: "Haiku, since drafting a reply is a simple task."
          },
          stage: {
            boxes: boxes({ prim: "Messages API" }), arrows: "auto",
            active: ["prim"],
            tags: [{ on: "prim", text: "build", hot: true }],
            note: "You're adding Claude into a product that already exists."
          },
          model: { row: 1 }
        },
        {
          kind: "Scale",
          title: "With managed agents, the platform runs your agents",
          body: [
            "The platform is how you go from \"ask Claude a question\" to \"Claude is part of my product\".",
            "And when your product needs agents, the platform doesn't just hand you the model. With managed agents, it runs them for you."
          ],
          stage: {
            boxes: boxes({ infra: "managed agents" }), arrows: "auto",
            active: ["infra"],
            tags: [{ on: "infra", text: "scale", hot: true }],
            note: "Build with primitives, scale on infrastructure, run with control."
          },
          model: { row: 2 }
        }
      ]
    });
    VZ.mountAfter(prose, /the three layers of the platform/i, viz, { fallbackTop: true });
  });

  /* ---- 12 Building your first managed agent ---- */
  VZ.register("claude-architect/05-claude-platform-101/12-building-your-first-managed-agent", function (prose) {
    function boxes(eventsBadge) {
      return [
        { id: "agent", label: "Agent", sub: "persona", tone: "violet" },
        { id: "env", label: "Environment", sub: "sandbox", tone: "green" },
        { id: "session", label: "Session", sub: "unit of work", tone: "orange" },
        { id: "events", label: "Events", sub: "in and out", tone: "mint", badge: eventsBadge || "" }
      ];
    }
    var viz = VZ.lesson({
      title: "Four primitives, in order",
      eyebrow: "The smallest possible managed agent",
      layout: "chain",
      model: {
        kind: "code",
        head: "Line Counter, step by step (lightly trimmed from the lesson)",
        lines: [
          "agent = client.beta.agents.create(name=\"Line Counter\", model=\"claude-opus-5\", ...)",
          "environment = client.beta.environments.create(name=\"line-counter-env\",",
          "    config={\"type\": \"cloud\", \"networking\": {\"type\": \"limited\"}})",
          "session = client.beta.sessions.create(agent=agent.id, environment_id=environment.id)",
          "with client.beta.sessions.events.stream(session_id=session.id) as stream:",
          "    client.beta.sessions.events.send(session_id=session.id,",
          "        events=[{\"type\": \"user.message\", \"content\": [...]}])",
          "    for event in stream:",
          "        if event.type == \"agent.message\":          # Claude's text",
          "            print(...)",
          "        elif event.type == \"agent.tool_use\":       # what tool Claude picked",
          "            print(f\"\\n[tool] {event.name}\")",
          "        elif event.type == \"session.status_idle\":  # stopped, waiting for input",
          "            break"
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "A managed agent is the loop, run for you",
          body: [
            "A managed agent is an agent loop that runs on Anthropic's infrastructure instead of yours.",
            "You describe the agent once, give it an environment to work in, and start a session. Anthropic runs the loop, and you stream the events back out as it works."
          ],
          callout: {
            label: "Picture it",
            text: "Hiring a contractor. You write the job description once (agent), hand over a site (environment), book one job (session), and read the progress reports (events)."
          },
          stage: { boxes: boxes(), arrows: "auto", note: "There are four primitives, and they come in order." }
        },
        {
          kind: "Primitive 1",
          title: "The agent is a reusable persona",
          body: [
            "The agent is the persona: model, system prompt, and toolset.",
            "The agent is reusable. Create it once and run it across many sessions."
          ],
          example: "name=\"Line Counter\"\nmodel=\"claude-opus-5\"\nsystem=\"You are a helpful agent that completes small file tasks.\"\ntools=[{\"type\": \"agent_toolset_20260401\", \"default_config\": {\"enabled\": True}}]",
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["agent"], activeArrows: [["agent", "env"]],
            note: "The agent toolset: Anthropic's bundled file, bash, and web tools."
          },
          model: { highlight: [1] }
        },
        {
          kind: "Primitive 2",
          title: "The environment is where it runs",
          body: [
            "The environment is where the agent runs: cloud or self-hosted, networking config, and so on.",
            "With limited networking, the sandbox and the web tools reach only the hosts you list in allowed_hosts. This task needs no network, so we list none."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "Use unrestricted only when the agent must reach sites you can't list in advance."
          },
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["env"], activeArrows: [["env", "session"]],
            tags: [{ on: "env", text: "limited", hot: true }],
            note: "Cloud, with limited networking."
          },
          model: { highlight: [2, 3] }
        },
        {
          kind: "Primitive 3",
          title: "The session is one run, the unit of work",
          body: [
            "A session is a single run of an agent inside a certain environment. The session is the unit of work.",
            "Each session gets its own sandbox, and that's where the file gets written."
          ],
          example: "session = client.beta.sessions.create(\n    agent=agent.id,\n    environment_id=environment.id,\n    title=\"Count lines demo\",\n)",
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["session"], activeArrows: [["session", "events"]],
            note: "An agent plus an environment, plus an optional title."
          },
          model: { highlight: [4] }
        },
        {
          kind: "Primitive 4",
          title: "Open the stream first, then send the kickoff",
          body: [
            "The stream only delivers events that occur after it opens, so always open it before sending the kickoff message.",
            "Notice it's events, plural. Events are how everything flows in this API."
          ],
          predict: {
            q: "Which comes first: opening the event stream, or sending the kickoff message?",
            a: "Opening the stream. It only delivers events that occur after it opens, so always open it before sending the kickoff message."
          },
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["events"],
            tags: [{ on: "events", text: "open first", hot: true }],
            note: "The kickoff is a user.message event sent into the live stream."
          },
          model: { highlight: [5, 6, 7] }
        },
        {
          kind: "Read",
          title: "Three event types tell you what's happening",
          body: [
            "agent.message is Claude's text, agent.tool_use is what tool Claude picked, and session.status_idle means the agent has stopped and is waiting for input.",
            "In your own app, check event.stop_reason.type: end_turn means the agent finished its turn or you interrupted it, and requires_action means a tool call needs an answer from you."
          ],
          example: "The task: \"Create a file in the temp directory, count its lines, and report back.\"\nRun it: the agent writes the file, runs its tools, and reports that the file contains 3 lines.",
          stage: {
            boxes: boxes("3"), arrows: "auto",
            active: ["events"],
            note: "All of it running inside Anthropic's container, not yours."
          },
          model: { highlight: [8, 9, 10, 11, 12, 13, 14] }
        },
        {
          kind: "The trade",
          title: "You send events and read events",
          body: [
            "Notice the shift: you're not running a while loop. You're sending events and reading events.",
            "The session's event history is stored on the server. If your connection drops, open a new stream, list the past events to see what you missed, and skip any live event the list already returned."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "Reach for managed agents when the loop would run too long, do too much, or need to survive a hiccup. Reach for a manual loop when you want full control."
          },
          stage: {
            boxes: boxes("3"), arrows: "auto",
            active: ["session", "events"], activeArrows: [["session", "events"]],
            note: "You delegate the loop, the sandbox, and the resumability."
          },
          model: { highlight: [5] }
        }
      ]
    });
    VZ.mountAfter(prose, /the four primitives/i, viz, { fallbackTop: true });
  });

  /* ---- 11 What are managed agents? ---- */
  VZ.register("claude-architect/05-claude-platform-101/11-what-are-managed-agents", function (prose) {
    function boxes(subs, badges) {
      subs = subs || {}; badges = badges || {};
      return [
        { id: "ticket", label: "Ticket", sub: subs.ticket || "", tone: "mint", badge: badges.ticket || "" },
        { id: "session", label: "Session", sub: subs.session || "", tone: "orange", badge: badges.session || "" },
        { id: "box", label: "Container", sub: subs.box || "", tone: "green", badge: badges.box || "" },
        { id: "grader", label: "Grader", sub: subs.grader || "", tone: "violet", badge: badges.grader || "" }
      ];
    }
    var ONE = [{ k: "Sessions", v: "1" }, { k: "Containers", v: "1" }];
    var RUBRIC = ONE.concat([{ k: "Target", v: "above 90" }, { k: "Rubric checks", v: "3" }]);
    var viz = VZ.lesson({
      title: "A Kanban board that does the work",
      eyebrow: "Managed agents, example 1",
      layout: "chain",
      model: { kind: "stats", head: "Readout" },
      steps: [
        {
          kind: "Example 1",
          title: "Dragging a ticket fires off a session",
          body: [
            "Picture a Kanban board sitting on top of managed agents. You drag a ticket into the \"in progress\" column, and that fires off a session automatically.",
            "Say the ticket reads \"optimize website performance.\" Your back end creates a session."
          ],
          callout: {
            label: "Picture it",
            text: "A print shop. You drop off an order, it gets its own press, and a proofreader keeps sending it back until it meets your spec."
          },
          stage: {
            boxes: boxes({ ticket: "in progress" }, {}), arrows: "auto",
            active: ["ticket"], activeArrows: [["ticket", "session"]],
            ghost: ["grader"],
            note: "Managed agents host the agent loop on Anthropic's infrastructure, so you don't have to run it."
          },
          model: { stats: [{ k: "Sessions", v: "1" }] }
        },
        {
          kind: "Setup",
          title: "The session runs in an environment you configured",
          body: [
            "The session points to an environment you configured with Lighthouse and Puppeteer pre-installed.",
            "Your GitHub repo gets mounted into the container."
          ],
          stage: {
            boxes: boxes({ box: "Lighthouse, Puppeteer" }, {}), arrows: "auto",
            active: ["box"], activeArrows: [["session", "box"]],
            ghost: ["grader"],
            tags: [{ on: "box", text: "repo mounted", hot: true }],
            note: "An isolated container with full file system access, bash execution, and web search."
          },
          model: { stats: ONE }
        },
        {
          kind: "Rubric",
          title: "A rubric defines what done looks like",
          body: [
            "Now Claude has the codebase, the tools, and a rubric that defines what done looks like.",
            "Outcomes are rubrics and graders that define and check what done looks like."
          ],
          example: "The rubric:\n\u2022 Lighthouse score above 90\n\u2022 No render-blocking resources\n\u2022 All images lazy loaded",
          stage: {
            boxes: boxes({ grader: "rubric" }, {}), arrows: "auto",
            active: ["box"],
            ghost: ["grader"],
            note: "You define what done looks like. Claude works until it gets there."
          },
          model: { stats: RUBRIC }
        },
        {
          kind: "Work",
          title: "Claude works, and every tool call streams back",
          body: [
            "Claude runs the audit, then starts compressing images, inlining CSS, and deferring scripts.",
            "Every tool call streams back to the board in real time through the event stream, so you can watch the work as it happens."
          ],
          stage: {
            boxes: boxes({ box: "compress, inline, defer" }, {}), arrows: "auto",
            active: ["box"],
            ghost: ["grader"],
            tags: [{ on: "session", text: "event stream", hot: true }],
            note: "Claude reasons, calls a tool, reads the result, and repeats."
          },
          model: { stats: RUBRIC }
        },
        {
          kind: "Grade",
          title: "A separate grader checks, and Claude goes back in",
          body: [
            "Then the rubric kicks in. A separate grader, running in its own context window, evaluates the output against your criteria.",
            "Claude reads that feedback, goes back in, fixes what it missed, and resubmits."
          ],
          predict: {
            q: "Claude has finished a first pass. Who decides whether it's done?",
            a: "A separate grader, running in its own context window, evaluates the output against your criteria. Claude reads that feedback, fixes what it missed, and resubmits."
          },
          stage: {
            boxes: boxes({ grader: "own context window" }, {}), arrows: "auto",
            active: ["grader"], activeArrows: [["box", "grader"]],
            note: "It evaluates the output against your criteria."
          },
          model: { stats: RUBRIC }
        },
        {
          kind: "Result",
          title: "The grading loop takes the score to 96",
          body: [
            "In the demo, that loop takes the Lighthouse score up to 96.",
            "Rubrics and separate graders let you define success criteria; Claude iterates until it meets them."
          ],
          stage: {
            boxes: boxes({ grader: "above 90" }, { grader: "96" }), arrows: "auto",
            active: ["grader"],
            note: "Target above 90. Result: 96."
          },
          model: { stats: RUBRIC.concat([{ k: "Lighthouse score", v: "96" }]) }
        },
        {
          kind: "Parallel",
          title: "Two tickets, two sessions, two containers",
          body: [
            "You can drag a second ticket over while the first is still running.",
            "Two sessions, two containers, two separate tasks running in parallel."
          ],
          stage: {
            boxes: boxes({}, { ticket: "2", session: "2", box: "2" }), arrows: "auto",
            active: ["ticket", "session"], activeArrows: [["ticket", "session"]],
            note: "Sessions run in environments you configure, work in parallel, and stream tool calls back."
          },
          model: { stats: [{ k: "Sessions", v: "2" }, { k: "Containers", v: "2" }] }
        }
      ]
    });
    VZ.mountAfter(prose, /example 1: a kanban board/i, viz, { fallbackTop: true });
  });

  /* ---- 03 Choosing the right model ---- */
  VZ.register("claude-architect/05-claude-platform-101/03-choosing-the-right-model", function (prose) {
    function boxes(badges) {
      badges = badges || {};
      return [
        { id: "haiku", label: "Haiku", sub: "volume", tone: "mint", badge: badges.haiku || "" },
        { id: "sonnet", label: "Sonnet", sub: "daily work", tone: "green", badge: badges.sonnet || "" },
        { id: "opus", label: "Opus", sub: "hard problems", tone: "violet", badge: badges.opus || "" },
        { id: "fable", label: "Fable", sub: "above Opus", tone: "orange", badge: badges.fable || "" }
      ];
    }
    var viz = VZ.lesson({
      title: "Work your way up the tiers",
      eyebrow: "The model tiers",
      layout: "chain",
      model: {
        kind: "table",
        head: "Four tiers, picked with the model parameter",
        headers: ["Tier", "Model ID", "Use it for"],
        rows: [
          ["Haiku", "claude-haiku-4-5", "Fastest and lowest cost: high-volume, low-complexity work like classification, extraction, and routing."],
          ["Sonnet", "claude-sonnet-5", "The sweet spot of intelligence, speed, and cost: most production work."],
          ["Opus", "claude-opus-5-5", "Most capable of the three core families, but slowest and highest cost: deep reasoning, complex analysis, multi-step coding, nuanced writing."],
          ["Fable", "claude-fable-5-1", "A new tier above Opus, at a higher cost: your toughest challenges."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "The model you pick sets both quality and cost",
          body: [
            "Default to the smartest model and your API bill will surprise you. Pick the cheapest one, and the output might not hold up.",
            "Anthropic currently offers four model tiers, and you choose between them with the model parameter in your API call."
          ],
          callout: {
            label: "Picture it",
            text: "Staffing a job. You don't send your most senior engineer to rename a file: try the junior first, and escalate only when the work doesn't hold up."
          },
          stage: { boxes: boxes(), arrows: "auto", note: "Each model has different trade-offs." }
        },
        {
          kind: "Evaluate",
          title: "Start with a simple evaluation",
          body: [
            "Before you write production code, set up a simple evaluation: example inputs you run through each model and score against what good output means for your use case.",
            "You don't need anything fancy. 20 or 30 representative examples from your actual workload is enough to start."
          ],
          example: "models = [\"claude-haiku-4-5\", \"claude-sonnet-5\", \"claude-opus-5-5\"]\nSame prompt, same max tokens: only the model changes.\nresponse.usage gives you the input and output tokens, which is what your bill is calculated on.",
          stage: {
            boxes: boxes(), arrows: "auto",
            ghost: ["fable"],
            note: "Then work your way up the tiers."
          }
        },
        {
          kind: "Step 1",
          title: "Run Haiku first",
          body: [
            "Run your examples through Haiku first.",
            "If the quality holds, you're done, and you just saved a lot of money."
          ],
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["haiku"], ghost: ["fable"],
            tags: [{ on: "haiku", text: "first", hot: true }],
            note: "Haiku is optimized for speed and cost efficiency rather than maximum intelligence."
          },
          model: { row: 1 }
        },
        {
          kind: "Step 2",
          title: "If it doesn't hold, step up to Sonnet",
          body: [
            "If Haiku's output doesn't hold up, step up to Sonnet.",
            "Sonnet sits in the sweet spot: a balanced combination of intelligence, speed, and cost that works well for most production work."
          ],
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["sonnet"], activeArrows: [["haiku", "sonnet"]], ghost: ["fable"],
            tags: [{ on: "sonnet", text: "step up", hot: true }],
            note: "Sonnet: daily work."
          },
          model: { row: 2 }
        },
        {
          kind: "Step 3",
          title: "Only reach for Opus when the task needs it",
          body: [
            "Opus is the most capable of the three core model families, but also the slowest and highest cost of the three.",
            "Use it for deep reasoning, complex analysis, multi-step coding, and nuanced writing."
          ],
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["opus"], activeArrows: [["sonnet", "opus"]], ghost: ["fable"],
            tags: [{ on: "opus", text: "needs it", hot: true }],
            note: "Above Opus sits Fable: reserve it for work where that extra capability is worth paying for."
          },
          model: { row: 3 }
        },
        {
          kind: "Compare",
          title: "The right model is the cheapest one you'd ship",
          body: [
            "Send the same prompt through all three: Opus takes the longest and reads the most polished, but for a two-sentence definition that polish is wasted.",
            "Haiku comes back, often in under a second, with a very competent two-sentence answer."
          ],
          predict: {
            q: "Now the task is drafting a regulatory response. Where would the same comparison probably land?",
            a: "Probably on Opus. For a definition, Haiku is plenty. The eval is the same shape every single time."
          },
          stage: {
            boxes: boxes({ haiku: CHECK }), arrows: "auto",
            active: ["haiku"], ghost: ["fable"],
            tags: [{ on: "haiku", text: "ship", hot: true }],
            note: "The right model is the cheapest one whose output you'd actually ship."
          },
          model: { row: 1 }
        },
        {
          kind: "Route",
          title: "Route different work to different models",
          body: [
            "In a real app, you'd route different kinds of work to different models inside the same endpoint.",
            "One queue, three models, picked per task."
          ],
          example: "An operations dashboard's document processing route:\n\u2022 Every incoming file gets classified with Haiku.\n\u2022 Client updates get drafted with Sonnet.\n\u2022 Only RFP responses reach for Opus.",
          stage: {
            boxes: boxes({ haiku: CHECK, sonnet: CHECK, opus: CHECK }), arrows: "auto",
            ghost: ["fable"],
            note: "Instead of picking one model for everything."
          }
        }
      ]
    });
    VZ.mountAfter(prose, /the model tiers/i, viz, { fallbackTop: true });
  });

  /* ================= 06 Claude Code 101 ================= */
  /* 05-the-explore-plan-code-commit-workflow is the reference (lesson-ref.js): not touched here. */

  /* ---- 02 How Claude Code works ---- */
  VZ.register("claude-architect/06-claude-code-101/02-how-claude-code-works", function (prose) {
    function boxes(doneBadge) {
      return [
        { id: "prompt", label: "Prompt", sub: "you enter", tone: "mint" },
        { id: "gather", label: "Gather", sub: "context", tone: "green" },
        { id: "action", label: "Action", sub: "", tone: "orange" },
        { id: "verify", label: "Verify", sub: "results", tone: "violet" },
        { id: "done", label: "Done?", sub: "or loop back", tone: "green", badge: doneBadge || "" }
      ];
    }
    var viz = VZ.lesson({
      title: "The agentic loop",
      eyebrow: "How Claude Code works",
      layout: "chain",
      model: {
        kind: "table",
        head: "One pass through the loop",
        headers: ["Step", "What happens"],
        rows: [
          ["Prompt", "You enter a prompt into Claude Code."],
          ["Gather context", "Claude gathers the context it needs by interacting with the model, which returns text or a tool call that Claude Code can execute."],
          ["Take action", "It takes action, for example editing a file or running a command."],
          ["Verify results", "It verifies the results and determines whether they achieve what your prompt set out to do."],
          ["Finish or loop back", "If they do, Claude finishes and waits for the next prompt. If they don't, it loops back and tries again."],
          ["You, at any point", "Add context, interrupt, or steer the model to help guide it toward your goal."]
        ]
      },
      steps: [
        {
          kind: "Step 1",
          title: "It starts with your prompt",
          body: [
            "Claude Code is different from typical chat applications. It is best explained through the agentic loop.",
            "Step one: you enter a prompt into Claude Code."
          ],
          callout: {
            label: "Picture it",
            text: "A mechanic with a noisy car: listen to the complaint, look under the hood, fix something, take it for a test drive, and go back under the hood if the noise is still there."
          },
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["prompt"], activeArrows: [["prompt", "gather"]],
            note: "Your prompt flows into the loop."
          },
          model: { row: 1 }
        },
        {
          kind: "Step 2",
          title: "Claude gathers the context it needs",
          body: [
            "Claude gathers the context it needs by interacting with the model, which returns text or a tool call that Claude Code can execute.",
            "Tools let Claude Code determine when to execute code to get closer to completing a task: a file-reading tool, a web search tool, or any number of other capabilities."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "Claude has a context window. Once you reach that limit, Claude Code compacts your conversation, automatically determining what it can remove or summarize."
          },
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["gather"], activeArrows: [["gather", "action"]],
            tags: [{ on: "gather", text: "tool call", hot: true }],
            note: "Claude Code uses semantic understanding to determine when to call a tool."
          },
          model: { row: 2 }
        },
        {
          kind: "Step 3",
          title: "It takes action",
          body: [
            "It takes action: for example, editing a file or running a command.",
            "Claude Code has several permission modes. In Manual mode, Claude asks for explicit permission before editing a file or running a shell command."
          ],
          example: "The permission modes:\n\u2022 Manual: asks before editing a file or running a shell command.\n\u2022 Auto-accept: edits files, and runs mkdir, mv, and rm, without asking. Other commands still require approval.\n\u2022 Plan mode: reads files and runs shell commands to explore, without editing your source files.\n\u2022 Auto mode: no routine permission prompts, while a classifier checks most actions in the background.",
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["action"], activeArrows: [["action", "verify"]],
            tags: [{ on: "action", text: "permission", hot: true }],
            note: "Which mode a new session starts in depends on your Claude Code version and settings."
          },
          model: { row: 3 }
        },
        {
          kind: "Step 4",
          title: "It checks its own work",
          body: [
            "It verifies the results and determines whether they achieve what your prompt set out to do.",
            "It can read your codebase, take action, and verify its own work. That's what makes it fundamentally different from a chat window."
          ],
          predict: {
            q: "Claude edited a file, but the result doesn't achieve what your prompt set out to do. What happens next?",
            a: "It loops back and tries again until the results are complete and verifiable."
          },
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["verify"], activeArrows: [["verify", "done"]],
            note: "Verify results."
          },
          model: { row: 4 }
        },
        {
          kind: "Step 5",
          title: "Done, or loop back and try again",
          body: [
            "If the results achieve what your prompt set out to do, Claude finishes and waits for the next prompt.",
            "If they don't, it loops back and tries again until the results are complete and verifiable."
          ],
          stage: {
            boxes: boxes(CHECK), arrows: "auto",
            active: ["done"],
            tags: [{ on: "done", text: "loop back", hot: true }],
            note: "Then it waits for the next prompt."
          },
          model: { row: 5 }
        },
        {
          kind: "You",
          title: "You can steer at any point",
          body: [
            "Throughout this loop, you can add context, interrupt, or steer the model to help guide it toward your goal.",
            "Be cautious when skipping permissions: giving Claude Code free rein to run commands means a mistake could be harder to catch before it happens."
          ],
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["prompt"],
            tags: [{ on: "prompt", text: "steer", hot: true }],
            note: "Interrupt, steer, or add context at any point."
          },
          model: { row: 6 }
        }
      ]
    });
    VZ.mountAfter(prose, /the agentic loop/i, viz, { fallbackTop: true });
  });

  /* ---- 06 Context management ---- */
  VZ.register("claude-architect/06-claude-code-101/06-context-management", function (prose) {
    function boxes(sumSub) {
      return [
        { id: "prompt", label: "Your prompt", sub: "", tone: "mint" },
        { id: "file", label: "File read", sub: "", tone: "green" },
        { id: "call", label: "Tool call", sub: "", tone: "orange" },
        { id: "res", label: "Tool result", sub: "", tone: "orange" },
        { id: "sum", label: "Summary", sub: sumSub || "", tone: "violet" },
        { id: "md", label: "CLAUDE.md", sub: "", tone: "green" }
      ];
    }
    var viz = VZ.lesson({
      title: "What fills the context window, and how to clear it",
      eyebrow: "The context window",
      layout: "grid",
      model: {
        kind: "table",
        head: "When to use which",
        headers: ["Move", "When, and what it does"],
        rows: [
          ["Automatic compaction", "Near the limit: summarizes important details and removes unnecessary tool call results."],
          ["/compact", "You're on a specific feature, running up against the limit, but need to continue."],
          ["/clear", "You want to start a new feature. Removes everything."],
          ["Be specific", "A vague prompt costs more context in the long run."],
          ["Use subagents", "A completely separate context window; only a summary comes back."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Everything Claude does takes up space",
          body: [
            "Context is Claude's working memory. Every file it reads, every command it runs, every message you send takes up space in the context window.",
            "Since there's a finite amount of space, it becomes important to optimize how you use it."
          ],
          callout: {
            label: "Picture it",
            text: "A desk. Every file you open and every note you take covers a bit more of it, until you have to tidy up or clear it off."
          },
          stage: {
            boxes: boxes(),
            ghost: ["sum", "md"],
            note: "To check the state of your context, run /context."
          }
        },
        {
          kind: "Automatic",
          title: "Near the limit, Claude compacts automatically",
          body: [
            "When you approach the limit, the context window is automatically compacted.",
            "Compaction summarizes important details and removes unnecessary tool call results to free up space. Note that this process can potentially lose details."
          ],
          stage: {
            boxes: boxes(),
            active: ["sum"], ghost: ["res", "md"],
            note: "Compacting conversation..."
          },
          model: { row: 1 }
        },
        {
          kind: "/compact",
          title: "/compact when you're mid-feature",
          body: [
            "You can run compaction manually with the /compact command. This compacts everything up to that point.",
            "Use it when you're working on a specific feature and running up against the context limit but need to continue."
          ],
          example: "Deep in one feature and near the limit: run /compact.\nIt frees up context space while keeping a memory of what you previously worked on.",
          stage: {
            boxes: boxes(),
            active: ["sum"], ghost: ["prompt", "file", "call", "res", "md"],
            tags: [{ on: "sum", text: "/compact", hot: true }],
            note: "Keeping the context relevant to your current feature is important."
          },
          model: { row: 2 }
        },
        {
          kind: "/clear",
          title: "/clear when you start something new",
          body: [
            "If you want to completely start from scratch with no memory of the previous session, run /clear. This removes everything.",
            "Use it when you want to start a new feature: you don't want the previous conversation to introduce bias into something new."
          ],
          predict: {
            q: "You run /clear to start a new feature. Where do the things you want Claude to remember across sessions go?",
            a: "In your CLAUDE.md file, so it doesn't have to rediscover things from scratch."
          },
          stage: {
            boxes: boxes(),
            active: ["md"], ghost: ["prompt", "file", "call", "res", "sum"],
            tags: [{ on: "md", text: "across sessions", hot: true }],
            note: "/clear removes everything."
          },
          model: { row: 3 }
        },
        {
          kind: "Tip",
          title: "A specific prompt costs less context",
          body: [
            "A vague prompt might seem smaller, but it actually costs more context in the long run.",
            "Without clear instructions, Claude is forced to explore your codebase more and do its own reasoning, which takes up far more context space than a detailed prompt would."
          ],
          stage: {
            boxes: boxes(),
            active: ["file", "call"], ghost: ["sum"],
            tags: [{ on: "prompt", text: "vague", hot: true }],
            note: "Be specific."
          },
          model: { row: 4 }
        },
        {
          kind: "Tip",
          title: "Subagents keep your main context clean",
          body: [
            "Subagents run in parallel with your main agent but have a completely separate context window.",
            "For tasks where you only need the answer, a subagent does the work and returns just a summary to your main agent."
          ],
          example: "\"Where are the authentication endpoints located?\"\nA subagent does the work and returns just a summary, keeping your primary context clean.",
          stage: {
            boxes: boxes("from a subagent"),
            active: ["sum"], ghost: ["file", "call", "res"],
            note: "Keeping your primary context clean."
          },
          model: { row: 5 }
        }
      ]
    });
    VZ.mountAfter(prose, /what is the context window/i, viz, { fallbackTop: true });
  });

  /* ---- 12 Hooks ---- */
  VZ.register("claude-architect/06-claude-code-101/12-hooks", function (prose) {
    function boxes(badges) {
      badges = badges || {};
      return [
        { id: "claude", label: "Claude", sub: "", tone: "violet" },
        { id: "pre", label: "PreToolUse", sub: "runs before", tone: "orange", badge: badges.pre || "" },
        { id: "tool", label: "Edit|Write", sub: "tool call", tone: "mint" },
        { id: "post", label: "PostToolUse", sub: "runs after", tone: "green", badge: badges.post || "" }
      ];
    }
    var viz = VZ.lesson({
      title: "Hooks always run",
      eyebrow: "Claude Code's lifecycle",
      layout: "chain",
      model: {
        kind: "table",
        head: "Configured in settings.json",
        headers: ["Piece", "What it does"],
        rows: [
          ["PostToolUse + \"Edit|Write\"", "Fires after Claude uses the Edit or Write tool, and runs your formatter."],
          ["PreToolUse", "Runs before a tool call. Receives the tool name and input as JSON on stdin."],
          ["Exit code 0", "Proceed normally."],
          ["Exit code 2", "Block the action. The stderr message is fed back to Claude so it can adjust."],
          [".claude/settings.json", "Project-level hooks, checked into your repo for the whole team."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "A prompt suggests; a hook guarantees",
          body: [
            "You can tell Claude in your CLAUDE.md to run Prettier after every file edit. Most of the time it will. But sometimes it won't.",
            "A hook makes it happen every single time, no exceptions. Hooks are deterministic: they always run."
          ],
          callout: {
            label: "Picture it",
            text: "A sticky note asking someone to lock the door, versus a door that locks itself every time it closes."
          },
          stage: { boxes: boxes(), arrows: "auto", note: "Hooks run commands at specific points in Claude Code's lifecycle." }
        },
        {
          kind: "After",
          title: "PostToolUse formats every edit",
          body: [
            "Hooks are configured in your settings.json. You pick an event, optionally set a matcher for which tools it applies to, and provide a command to run.",
            "The most common hook is auto-formatting after edits: a PostToolUse hook with a matcher of \"Edit|Write\", so it fires after Claude uses the Edit or Write tool."
          ],
          example: "event: PostToolUse\nmatcher: \"Edit|Write\"\ncommand: checks the file extension and runs the appropriate formatter: Prettier for TypeScript, gofmt for Go",
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["post"], activeArrows: [["tool", "post"]],
            tags: [{ on: "post", text: "Prettier", hot: true }],
            note: "The /hooks command opens a read-only list of your configured hooks."
          },
          model: { row: 1 }
        },
        {
          kind: "Before",
          title: "PreToolUse runs first, and can block",
          body: [
            "PreToolUse hooks can block tool calls before they execute.",
            "Your hook receives the tool name and input as JSON on stdin. The exit code determines the behavior."
          ],
          predict: {
            q: "Your PreToolUse hook spots a bash command that contains rm -rf. Which exit code blocks it?",
            a: "Exit code 2: block the action. The stderr message gets fed back to Claude as feedback, so it knows why it was blocked and can adjust."
          },
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["pre"], activeArrows: [["claude", "pre"]],
            note: "PreToolUse runs before a tool call."
          },
          model: { row: 2 }
        },
        {
          kind: "Exit 0",
          title: "Exit code 0: the tool call goes ahead",
          body: [
            "Exit code 0 means proceed normally.",
            "The tool call runs, and PostToolUse runs after the tool call completes."
          ],
          stage: {
            boxes: boxes({ pre: "0" }), arrows: "auto",
            active: ["tool"], activeArrows: [["pre", "tool"]],
            note: "Any other exit code is a non-blocking error: shown to you, but it doesn't stop anything."
          },
          model: { row: 3 }
        },
        {
          kind: "Exit 2",
          title: "Exit code 2: the action is blocked",
          body: [
            "Exit code 2 blocks the action. The stderr message gets fed back to Claude as feedback, so it knows why it was blocked and can adjust.",
            "This is how you enforce hard rules: whatever your team needs to be guaranteed, not suggested."
          ],
          example: "\u2022 Block writes to a production config directory.\n\u2022 Block bash commands that contain rm -rf.\n\u2022 Block commits to main.",
          stage: {
            boxes: boxes({ pre: "2" }), arrows: "auto",
            active: ["pre"], ghost: ["tool"],
            tags: [{ on: "tool", text: "blocked", hot: true }],
            note: "stderr goes back to Claude as feedback."
          },
          model: { row: 4 }
        },
        {
          kind: "Team",
          title: "Check hooks into the repo for the whole team",
          body: [
            "Hooks configured in .claude/settings.json are project-level and can be checked into your repo, so your entire team gets the same hooks automatically.",
            "Use the CLAUDE_PROJECT_DIR environment variable to reference scripts stored in your project, so they work regardless of Claude's current working directory."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "If something needs to happen every time without fail, don't put it in a prompt. Put it in a hook."
          },
          stage: {
            boxes: boxes({ pre: CHECK, post: CHECK }), arrows: "auto",
            active: ["pre", "post"],
            note: "View them with /hooks."
          },
          model: { row: 5 }
        }
      ]
    });
    VZ.mountAfter(prose, /why use hooks/i, viz, { fallbackTop: true });
  });

  /* ================= 07 Introduction to Model Context Protocol ================= */

  /* ---- 02 Introducing MCP ---- */
  VZ.register("claude-architect/07-introduction-to-model-context-protocol/02-introducing-mcp", function (prose) {
    function boxes(serverSub) {
      return [
        { id: "client", label: "MCP Client", sub: "your server", tone: "orange" },
        { id: "server", label: "MCP Server", sub: serverSub || "", tone: "violet" },
        { id: "github", label: "GitHub", sub: "", tone: "mint" }
      ];
    }
    var viz = VZ.lesson({
      title: "Who writes the GitHub tools?",
      eyebrow: "MCP architecture",
      layout: "chain",
      model: {
        kind: "table",
        head: "Who does the work",
        headers: ["Piece", "What it does"],
        rows: [
          ["MCP Client", "Your server. Connects to an MCP server instead of implementing everything from scratch."],
          ["MCP Server", "An interface to an outside service. Exposes tools, prompts, and resources in a standardized way."],
          ["Tools", "Schemas and functions already defined for you, like get_repos()."],
          ["Outside service", "GitHub's API, which the MCP Server for GitHub connects to directly."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "MCP moves the tool burden off your server",
          body: [
            "Model Context Protocol (MCP) is a communication layer that provides Claude with context and tools without requiring you to write a bunch of tedious integration code.",
            "It shifts the burden of tool definitions and execution away from your server to specialized MCP servers."
          ],
          callout: {
            label: "Picture it",
            text: "A translator who already speaks GitHub fluently. Your server talks to the translator instead of learning the whole language itself."
          },
          stage: { boxes: boxes(), arrows: "auto", note: "Each MCP Server acts as an interface to some outside service." }
        },
        {
          kind: "The problem",
          title: "Without MCP, you write every GitHub tool yourself",
          body: [
            "Say users can ask Claude about their GitHub data. To handle that, Claude needs tools to access GitHub's API.",
            "GitHub has repositories, pull requests, issues, projects, and tons more. Without MCP, you'd need to create an incredible number of tool schemas and functions."
          ],
          example: "A user asks: \"What open pull requests are there across all my repositories?\"",
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["client"], ghost: ["server"],
            tags: [{ on: "client", text: "tool schemas", hot: true }],
            note: "Writing, testing, and maintaining all that integration code yourself."
          },
          model: { row: 1 }
        },
        {
          kind: "The shift",
          title: "An MCP server handles it instead",
          body: [
            "MCP shifts this burden by moving tool definitions and execution from your server to dedicated MCP servers.",
            "Instead of you authoring all those GitHub tools, an MCP Server for GitHub handles it."
          ],
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["server"], activeArrows: [["client", "server"]],
            note: "Your application connects to this MCP server instead of implementing everything from scratch."
          },
          model: { row: 2 }
        },
        {
          kind: "Server",
          title: "A server exposes tools, prompts, and resources",
          body: [
            "MCP Servers provide access to data or functionality implemented by outside services.",
            "They act as specialized interfaces that expose tools, prompts, and resources in a standardized way."
          ],
          stage: {
            boxes: boxes(), arrows: "auto",
            active: ["server"],
            tags: [
              { on: "server", text: "tools", hot: true },
              { on: "server", text: "prompts" },
              { on: "server", text: "resources" }
            ],
            note: "A standardized set of tools, wrapped around GitHub."
          },
          model: { row: 3 }
        },
        {
          kind: "Example",
          title: "get_repos() connects straight to GitHub",
          body: [
            "In our GitHub example, the MCP Server for GitHub contains tools like get_repos() and connects directly to GitHub's API.",
            "Your server communicates with the MCP server, which handles all the GitHub-specific implementation details."
          ],
          stage: {
            boxes: boxes("get_repos()"), arrows: "auto",
            active: ["github"], activeArrows: [["server", "github"]],
            note: "It connects directly to GitHub's API."
          },
          model: { row: 4 }
        },
        {
          kind: "Compare",
          title: "MCP and tool use are complementary",
          body: [
            "MCP servers provide tool schemas and functions already defined for you, while tool use is about how Claude actually calls those tools.",
            "The key difference is who does the work: with MCP, someone else has already implemented the tools for you."
          ],
          predict: {
            q: "Who authors MCP servers?",
            a: "Anyone can create an MCP server implementation. Often, service providers themselves make their own official MCP implementations: AWS might release an official MCP server with tools for their various services."
          },
          stage: {
            boxes: boxes("get_repos()"), arrows: "auto",
            active: ["server"],
            tags: [{ on: "server", text: "tools", hot: true }],
            note: "Instead of maintaining a complex set of integrations yourself."
          },
          model: { row: 3 }
        }
      ]
    });
    VZ.mountAfter(prose, /the problem mcp solves/i, viz, { fallbackTop: true });
  });

  /* ---- 03 MCP clients: the 12-step flow, two steps per card ---- */
  VZ.register("claude-architect/07-introduction-to-model-context-protocol/03-mcp-clients", function (prose) {
    function boxes(subs, badges) {
      subs = subs || {}; badges = badges || {};
      return [
        { id: "claude", label: "Claude", sub: subs.claude || "", tone: "violet" },
        { id: "srv", label: "Your server", sub: subs.srv || "", tone: "orange", badge: badges.srv || "" },
        { id: "client", label: "MCP client", sub: subs.client || "", tone: "green" },
        { id: "mcp", label: "MCP server", sub: subs.mcp || "", tone: "mint" }
      ];
    }
    var viz = VZ.lesson({
      title: "\"What repositories do I have?\" in 12 steps",
      eyebrow: "How it all works together",
      layout: "grid",
      model: {
        kind: "code",
        head: "The 12-step flow",
        lines: [
          "User Query: The user submits their question to your server",
          "Tool Discovery: Your server needs to know what tools are available to send to Claude",
          "List Tools Exchange: Your server asks the MCP client for available tools",
          "MCP Communication: MCP client sends ListToolsRequest, receives ListToolsResult",
          "Claude Request: Your server sends the user's query plus the available tools to Claude",
          "Tool Use Decision: Claude decides it needs to call a tool to answer the question",
          "Tool Execution Request: Your server asks the MCP client to run the tool Claude specified",
          "External API Call: MCP client sends CallToolRequest; MCP server makes the GitHub API call",
          "Results Flow Back: GitHub's data flows back through the MCP server as a CallToolResult",
          "Tool Result to Claude: Your server sends the tool results back to Claude",
          "Final Response: Claude formulates a final answer using the repository data",
          "User Gets Answer: Your server delivers Claude's response back to the user"
        ]
      },
      steps: [
        {
          kind: "Steps 1-2",
          title: "A question arrives, and Claude will need tools",
          body: [
            "A user asks \"What repositories do I have?\" The user submits their question to your server.",
            "Your server needs to know what tools are available to send to Claude."
          ],
          callout: {
            label: "Picture it",
            text: "A receptionist routing a call. The receptionist (your server) never fixes the problem, but knows who to ask and passes each answer along."
          },
          stage: {
            boxes: boxes(),
            active: ["srv"],
            tags: [{ on: "srv", text: "user", hot: true }],
            note: "From your server, through the MCP client, to GitHub, and back to Claude."
          },
          model: { highlight: [1, 2] }
        },
        {
          kind: "Steps 3-4",
          title: "The MCP client fetches the tool list",
          body: [
            "Your server asks the MCP client for available tools.",
            "The MCP client sends a ListToolsRequest to the MCP server and receives a ListToolsResult."
          ],
          example: "ListToolsRequest / ListToolsResult: the client asks the server \"what tools do you provide?\" and gets back a list of available tools.\nCallToolRequest / CallToolResult: the client asks the server to run a specific tool with given arguments, then receives the results.",
          stage: {
            boxes: boxes({ client: "ListToolsRequest", mcp: "ListToolsResult" }),
            active: ["client", "mcp"],
            note: "The client handles the message exchange and protocol details."
          },
          model: { highlight: [3, 4] }
        },
        {
          kind: "Steps 5-6",
          title: "Claude gets the query and the tools, and picks one",
          body: [
            "Your server sends the user's query plus the available tools to Claude.",
            "Claude decides it needs to call a tool to answer the question."
          ],
          predict: {
            q: "Claude wants a tool. Who actually asks the MCP server to run it?",
            a: "Your server asks the MCP client to run the tool Claude specified, and the MCP client sends a CallToolRequest to the MCP server."
          },
          stage: {
            boxes: boxes(),
            active: ["srv", "claude"],
            tags: [{ on: "claude", text: "call a tool", hot: true }],
            note: "Claude Request, then Tool Use Decision."
          },
          model: { highlight: [5, 6] }
        },
        {
          kind: "Steps 7-8",
          title: "The MCP client runs the tool on the MCP server",
          body: [
            "Your server asks the MCP client to run the tool Claude specified.",
            "The MCP client sends a CallToolRequest to the MCP server, which makes the actual GitHub API call."
          ],
          stage: {
            boxes: boxes({ client: "CallToolRequest", mcp: "GitHub API call" }),
            active: ["client", "mcp"],
            tags: [{ on: "mcp", text: "GitHub", hot: true }],
            note: "The MCP server makes the actual GitHub API call."
          },
          model: { highlight: [7, 8] }
        },
        {
          kind: "Steps 9-10",
          title: "Results flow back to Claude",
          body: [
            "GitHub responds with repository data, which flows back through the MCP server as a CallToolResult.",
            "Your server sends the tool results back to Claude."
          ],
          stage: {
            boxes: boxes({ mcp: "CallToolResult" }),
            active: ["srv", "claude"],
            note: "Results Flow Back, then Tool Result to Claude."
          },
          model: { highlight: [9, 10] }
        },
        {
          kind: "Steps 11-12",
          title: "Claude answers, and the user gets it",
          body: [
            "Claude formulates a final answer using the repository data.",
            "Your server delivers Claude's response back to the user."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "Yes, this flow involves many steps, but each component has a clear responsibility. The MCP client abstracts away the complexity of server communication."
          },
          stage: {
            boxes: boxes({}, { srv: CHECK }),
            active: ["srv"],
            tags: [{ on: "srv", text: "user", hot: true }],
            note: "You'll see all these pieces when you build your own MCP clients and servers."
          },
          model: { highlight: [11, 12] }
        }
      ]
    });
    VZ.mountAfter(prose, /how it all works together/i, viz, { fallbackTop: true });
  });

  /* ---- 14 MCP review: who controls each primitive ---- */
  VZ.register("claude-architect/07-introduction-to-model-context-protocol/14-mcp-review", function (prose) {
    var SUB = { tools: "Model-Controlled", res: "App-Controlled", prompts: "User-Controlled" };
    function boxes(show, badge) {
      show = show || {};
      return [
        { id: "tools", label: "Tools", sub: show.tools ? SUB.tools : "", tone: "violet", badge: badge || "" },
        { id: "res", label: "Resources", sub: show.res ? SUB.res : "", tone: "green", badge: badge || "" },
        { id: "prompts", label: "Prompts", sub: show.prompts ? SUB.prompts : "", tone: "orange", badge: badge || "" }
      ];
    }
    var ALL = { tools: 1, res: 1, prompts: 1 };
    var viz = VZ.lesson({
      title: "Who controls each primitive",
      eyebrow: "Three core server primitives",
      layout: "grid",
      model: {
        kind: "table",
        head: "Choosing the right primitive",
        headers: ["Primitive", "Controlled by", "Use it when"],
        rows: [
          ["Tools", "Model", "You need to give Claude new capabilities"],
          ["Resources", "App", "You need to get data into your app for UI or context"],
          ["Prompts", "User", "You want to create predefined workflows for users"]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Each primitive answers to a different part of your stack",
          body: [
            "Now that we've built our MCP server, let's review the three core server primitives and when to use each one.",
            "The key insight is that each primitive is controlled by a different part of your application stack."
          ],
          callout: {
            label: "Picture it",
            text: "A music app. Shuffle picks the next song on its own (tools: the model decides), the app decides which album art to load (resources: the app decides), and you tap a saved playlist to start it (prompts: the user decides)."
          },
          stage: { boxes: boxes(), note: "Tools, resources, and prompts." }
        },
        {
          kind: "Tools",
          title: "Tools: Claude decides when to call them",
          body: [
            "Tools are controlled entirely by Claude. The AI model decides when to call these functions, and the results are used directly by Claude to accomplish tasks.",
            "Tools are perfect for giving Claude additional capabilities it can use autonomously."
          ],
          example: "Ask Claude to \"calculate the square root of 3 using JavaScript\": it's Claude that decides to use a JavaScript execution tool to run the calculation.",
          stage: {
            boxes: boxes({ tools: 1 }),
            active: ["tools"],
            tags: [{ on: "tools", text: "model", hot: true }],
            note: "Model-controlled."
          },
          model: { row: 1 }
        },
        {
          kind: "Resources",
          title: "Resources: your app decides when to fetch",
          body: [
            "Resources are controlled by your application code. Your app decides when to fetch resource data and how to use it, typically for UI elements or to add context to conversations.",
            "In our project, resources populated autocomplete options in the UI and retrieved content to augment prompts with additional context."
          ],
          stage: {
            boxes: boxes({ tools: 1, res: 1 }),
            active: ["res"],
            tags: [{ on: "res", text: "app", hot: true }],
            note: "App-controlled."
          },
          model: { row: 2 }
        },
        {
          kind: "Prompts",
          title: "Prompts: the user decides when to run them",
          body: [
            "Prompts are triggered by user actions. Users decide when to run these predefined workflows through UI interactions like button clicks, menu selections, or slash commands.",
            "Prompts are ideal for implementing workflows that users can trigger on demand."
          ],
          stage: {
            boxes: boxes(ALL),
            active: ["prompts"],
            tags: [{ on: "prompts", text: "user", hot: true }],
            note: "User-controlled."
          },
          model: { row: 3 }
        },
        {
          kind: "Choose",
          title: "Pick the primitive by who is in control",
          body: [
            "Need to give Claude new capabilities? Use tools. Need to get data into your app for UI or context? Use resources.",
            "Want to create predefined workflows for users? Use prompts."
          ],
          predict: {
            q: "Think of the \"Add from Google Drive\" feature in Claude's interface. Which primitive is that?",
            a: "Resources. The application code determines which documents to show and handles injecting their content into the chat context."
          },
          stage: { boxes: boxes(ALL), note: "These are high-level guidelines." }
        },
        {
          kind: "In the wild",
          title: "All three show up in Claude's own interface",
          body: [
            "The workflow buttons demonstrate prompts, the Google Drive integration shows resources in action, and when Claude executes code or performs calculations, it's using tools behind the scenes.",
            "Tools serve the model, resources serve your app, and prompts serve your users."
          ],
          stage: { boxes: boxes(ALL, CHECK), note: "Each serves a different part of your application stack." }
        }
      ]
    });
    VZ.mountAfter(prose, /choosing the right primitive/i, viz, { fallbackTop: true });
  });
})();
