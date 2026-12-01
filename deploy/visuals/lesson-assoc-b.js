/* VZ.lesson upgrades: Claude Associate, courses 06-10 (assoc-b slice).
   Every box label, tag, number, body sentence, example and predict answer below is taken
   (verbatim or lightly trimmed) from that lesson's .md. The only added wording is each
   PICTURE IT metaphor, which is labelled as one. Course 10 (use-case recipes and UI setup
   checklists) is deliberately left on its existing visual.

   Engine note: every step lists EVERY box, in the same order, through boxes(). An omitted box
   is not hidden by the current CSS (.lsn-slot sets display:flex over [hidden]), and a box only
   gets a sub line if its first appearance carries `sub`, so the base lists below set sub:"". */
(function () {
  "use strict";
  if (!window.VZ || !VZ.lesson) { return; }

  var P6 = "claude-associate/06-evaluating-and-validating-claudes-output/";
  var P7 = "claude-associate/07-introduction-to-claude-cowork/";
  var P8 = "claude-associate/08-workflow-integration-and-solution-design/";
  var P9 = "claude-associate/09-governance-risk-and-responsible-use/";

  /* The full box list for one step: the base boxes, with `over[id]` fields applied on top. */
  function boxes(base, over) {
    over = over || {};
    return base.map(function (b) {
      var o = over[b.id] || {}, r = {}, k;
      for (k in b) { if (Object.prototype.hasOwnProperty.call(b, k)) { r[k] = b[k]; } }
      for (k in o) { if (Object.prototype.hasOwnProperty.call(o, k)) { r[k] = o[k]; } }
      return r;
    });
  }

  /* ------------------------------------------------------------------ Course 06 */

  /* Discernment: three references, then one of three verdicts (a decision gate). */
  VZ.register(P6 + "02-discernment-evaluating-accuracy-completeness-and-fitness", function (prose) {
    var B = [
      { id: "ready", label: "Ready to use", sub: "", tone: "green" },
      { id: "revise", label: "Needs revision", sub: "", tone: "orange" },
      { id: "override", label: "Needs human override", sub: "", tone: "violet" }
    ];
    var viz = VZ.lesson({
      title: "Three references \u2192 one of three verdicts",
      eyebrow: "The discernment protocol",
      layout: "grid",
      model: {
        kind: "table",
        head: "A three-way triage",
        headers: ["Verdict", "When it applies"],
        rows: [
          ["Ready to use", "Meets requirements, matches sources, clears professional standards. Ship it."],
          ["Needs revision", "Close, but a specific gap remains. Note the gap and iterate."],
          ["Needs human override", "The stakes, the errors, or the uncertainty mean this should not go out on Claude's draft alone. Escalate to a person."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "A check, not a feeling",
          body: [
            "Evaluation is not a feeling about whether output looks good. It is a check against three fixed references: the requirements you set, the source material, and the professional standards of your field.",
            "After review, sort each output into one of three states, with documented reasoning."
          ],
          callout: {
            label: "Picture it",
            text: "A pilot's pre-flight checklist: the same items, in the same order, on every flight, whether the pilot is early or running late."
          },
          predict: {
            q: "Why run the check the same way every time, even on a busy day?",
            a: "So quality does not depend on how rushed you happen to be."
          },
          stage: {
            boxes: boxes(B),
            note: "Sort each output into one of three states."
          }
        },
        {
          kind: "Reference 1",
          title: "Requirements: every part, not just the easy ones",
          body: [
            "Does the output reflect what you asked for?",
            "Re-read your own request and confirm each part is addressed, not just the easy parts."
          ],
          stage: {
            boxes: boxes(B, { ready: { sub: "meets requirements", badge: "1" } }),
            active: ["ready"],
            note: "Reference 1 of 3: requirements."
          },
          model: { row: 1 }
        },
        {
          kind: "Reference 2",
          title: "Source material: trace the claims back",
          body: [
            "Where the output relies on documents you supplied, does it match them?",
            "Trace specific claims back to the source rather than trusting that Claude read carefully."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "Completeness is a separate review. Missing elements are harder to spot than wrong ones, because nothing on the screen draws your eye to them."
          },
          stage: {
            boxes: boxes(B, { ready: { sub: "meets requirements, matches sources", badge: "2" } }),
            active: ["ready"],
            note: "Reference 2 of 3: source material."
          },
          model: { row: 1 }
        },
        {
          kind: "Reference 3",
          title: "Professional standards: fluent can still fail",
          body: [
            "Would this pass in your field? A number without units, a recommendation without reasoning, a citation you cannot locate.",
            "These fail professional standards even when they read fluently."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "Determine the stakes before you decide the depth of review. In zero-tolerance work (legal analysis, financial figures, compliance reporting), every claim gets verified."
          },
          stage: {
            boxes: boxes(B, { ready: { sub: "meets requirements, matches sources, clears professional standards", badge: "3" } }),
            active: ["ready"],
            note: "Reference 3 of 3: professional standards."
          },
          model: { row: 1 }
        },
        {
          kind: "Output 1",
          title: "Pricing summary: one omission, so revise",
          body: [
            "You asked Claude to summarize three competitors' published pricing from PDFs you uploaded. Requirements met (it covers all three competitors), but the source review fails.",
            "The fix is a source-restricted re-prompt, not a rewrite."
          ],
          example: "One price is listed as        \"$40/user\"\nwhen the uploaded PDF says     \"$40/user, minimum 10 seats.\"\nThe omission changes the comparison.",
          stage: {
            boxes: boxes(B, { revise: { sub: "source review fails" } }),
            active: ["revise"],
            ghost: ["ready", "override"],
            note: "Verdict: needs revision."
          },
          model: { row: 2 }
        },
        {
          kind: "Output 2",
          title: "Process options: ready to use",
          body: [
            "You asked for three options to reduce invoice-processing time. Requirements met, no sources to check against, professional standards cleared, low stakes (internal discussion starter).",
            "Over-verifying this one wastes the time the tool saved."
          ],
          stage: {
            boxes: boxes(B, { ready: { sub: "low stakes, internal" } }),
            active: ["ready"],
            ghost: ["revise", "override"],
            note: "Verdict: ready to use."
          },
          model: { row: 1 }
        },
        {
          kind: "Output 3",
          title: "Compliance gaps: needs a human",
          body: [
            "You asked Claude to compare your data-handling policy against a regulation and flag gaps. It flags four gaps confidently.",
            "Requirements appear met, but the regulation was not uploaded, so Claude worked from training-data recall of a rule that may have changed, and the stakes are regulatory.",
            "The output is a useful prompt for a compliance expert, not a substitute for one."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "Same protocol, three verdicts. The difference is never how polished the output looks; it is what the three references and the stakes return."
          },
          stage: {
            boxes: boxes(B, { override: { sub: "regulation was not uploaded" } }),
            active: ["override"],
            ghost: ["ready", "revise"],
            note: "Verdict: needs human override."
          },
          model: { row: 3 }
        }
      ]
    });
    VZ.mountAfter(prose, /three evaluation references/i, viz, { fallbackTop: true });
  });

  /* Diligence: four thresholds set in advance, then three escalation scenarios. */
  VZ.register(P6 + "05-diligence-when-human-review-is-non-negotiable", function (prose) {
    var B = [
      { id: "stakes", label: "Stakes", sub: "" },
      { id: "rev", label: "Reversibility", sub: "" },
      { id: "aud", label: "Audience", sub: "" },
      { id: "reg", label: "Regulatory exposure", sub: "" }
    ];
    var viz = VZ.lesson({
      title: "Four thresholds, decided in advance",
      eyebrow: "When human review is non-negotiable",
      layout: "grid",
      model: {
        kind: "code",
        head: "Four risk thresholds: what to ask",
        lines: [
          "Stakes               What is the cost if this is wrong?",
          "Reversibility        Can the action be undone?",
          "Audience             Who sees it?",
          "Regulatory exposure  Does a rule, contract, or law govern this?"
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Escalation is decided by policy",
          body: [
            "Some outputs must never go out as a Claude draft alone, no matter how good they look.",
            "Diligence means knowing those thresholds in advance, so the decision to escalate is made by policy, not in the moment after something has already gone wrong."
          ],
          callout: {
            label: "Picture it",
            text: "The height line at a fairground ride is painted on the post before the queue forms, so nobody has to argue about it at the gate."
          },
          stage: {
            boxes: boxes(B),
            note: "Decide these in advance and treat them as fixed."
          }
        },
        {
          kind: "Threshold 1",
          title: "Stakes: costly errors get human review",
          body: [
            "What is the cost if this is wrong?",
            "High-cost errors demand human review regardless of how confident the output appears."
          ],
          stage: {
            boxes: boxes(B),
            active: ["stakes"],
            note: "Regardless of how confident the output appears."
          },
          model: { highlight: [1] }
        },
        {
          kind: "Threshold 2",
          title: "Irreversible steps clear a higher bar",
          body: [
            "Can the action be undone?",
            "An irreversible step (a sent client deliverable, a filed report) clears a higher bar than a draft you can revise."
          ],
          stage: {
            boxes: boxes(B),
            active: ["rev"],
            note: "An irreversible step clears a higher bar."
          },
          model: { highlight: [2] }
        },
        {
          kind: "Thresholds 3 + 4",
          title: "Audience and regulation raise the bar",
          body: [
            "Who sees it? External, executive, and regulatory audiences raise the review requirement above internal working drafts.",
            "Does a rule, contract, or law govern this? Regulated content carries obligations that AI assistance does not remove."
          ],
          example: "The do-not-ship-without-review list. Decide these in advance and treat them as fixed:\n\u2022 Final client deliverables\n\u2022 Audit-critical or financially material calculations\n\u2022 Anything involving regulated, confidential, or highly sensitive data\n\u2022 Public or legal communications where a misstatement carries lasting consequence",
          stage: {
            boxes: boxes(B),
            active: ["aud", "reg"],
            note: "Obligations that AI assistance does not remove."
          },
          model: { highlight: [3, 4] }
        },
        {
          kind: "Scenario 1",
          title: "The fast \"yes\": all four say ship",
          body: [
            "Claude drafts an internal meeting agenda. Low stakes, reversible, internal audience, no regulatory exposure.",
            "All four thresholds say ship. No escalation; this is the routine case you can move quickly on."
          ],
          stage: {
            boxes: boxes(B),
            tags: [
              { on: "stakes", text: "ship" }, { on: "rev", text: "ship" },
              { on: "aud", text: "ship" }, { on: "reg", text: "ship" }
            ],
            note: "No escalation."
          }
        },
        {
          kind: "Scenario 2",
          title: "The deceptive \"looks fine\": three tripped",
          body: [
            "Claude produces a board-deck financial summary that reads cleanly.",
            "The stakes are high, there's an executive audience, and the result will be partly irreversible once presented, tripping three of the risk thresholds."
          ],
          predict: {
            q: "The summary reads cleanly. What happens to it next?",
            a: "The clean appearance is irrelevant; this goes to a human reviewer and the figures get recomputed with code execution."
          },
          stage: {
            boxes: boxes(B),
            active: ["stakes", "rev", "aud"],
            ghost: ["reg"],
            tags: [
              { on: "stakes", text: "tripped", hot: true }, { on: "rev", text: "tripped", hot: true },
              { on: "aud", text: "tripped", hot: true }
            ],
            note: "Tripping three of the risk thresholds."
          },
          model: { highlight: [1, 2, 3] }
        },
        {
          kind: "Scenario 3",
          title: "The slow creep: a flat curve means escalate",
          body: [
            "Productive iteration improves the output each round. When rounds stop improving it, you have diminishing returns, and the right move is not another prompt; it is a human expert.",
            "Diminishing returns plus a high-stakes external deliverable: stop prompting, escalate to a colleague for a fresh read."
          ],
          example: "You have iterated a client proposal five times.\nRounds three through five changed almost nothing.",
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "The accountability does not transfer to the tool. Work produced with Claude is your work when you ship it."
          },
          stage: {
            boxes: boxes(B, { stakes: { sub: "high-stakes" }, aud: { sub: "external" } }),
            active: ["stakes", "aud"],
            ghost: ["rev", "reg"],
            tags: [
              { on: "stakes", text: "tripped", hot: true }, { on: "aud", text: "tripped", hot: true }
            ],
            note: "The signal to escalate is the flat improvement curve, not a visible error."
          },
          model: { highlight: [1, 3] }
        }
      ]
    });
    VZ.mountAfter(prose, /four risk thresholds/i, viz, { fallbackTop: true });
  });

  /* Editing: pick the base draft, then Clarity -> Tone -> Formatting, then cut per audience. */
  VZ.register(P6 + "06-editing-and-adapting-output-for-your-audience", function (prose) {
    var B = [
      { id: "draft", label: "Raw draft", sub: "", tone: "violet" },
      { id: "clarity", label: "Clarity", sub: "", tone: "green" },
      { id: "tone", label: "Tone", sub: "", tone: "green" },
      { id: "fmt", label: "Formatting", sub: "", tone: "orange" }
    ];
    var viz = VZ.lesson({
      title: "Raw draft \u2192 Clarity \u2192 Tone \u2192 Formatting",
      eyebrow: "From raw output to deliverable",
      layout: "chain",
      model: {
        kind: "table",
        head: "What each pass does",
        headers: ["Pass", "What it does"],
        rows: [
          ["Compare outputs", "Choose the strongest base to edit from, rather than committing to the first response."],
          ["Clarity", "Cut hedging, tighten loose sentences, remove anything that does not earn its place."],
          ["Tone", "Match the register to the relationship and the occasion."],
          ["Formatting", "Shape the output for how it will be read."],
          ["Audience", "The underlying facts hold steady; the selection, depth, and tone change with who is reading."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Claude drafts; you deliver",
          body: [
            "The gap between a raw draft and a finished deliverable is the editing pass, and that pass is where your professional standards and your knowledge of the audience get applied.",
            "A draft that is accurate is still not finished."
          ],
          callout: {
            label: "Picture it",
            text: "A tailor's fitting: the suit is already cut, but it is not ready to wear until it is taken in and pressed for the person who will wear it."
          },
          stage: {
            boxes: boxes(B),
            note: "Three passes turn a draft into something you would put your name on."
          }
        },
        {
          kind: "Before you edit",
          title: "Start from the strongest draft",
          body: [
            "When quality matters, generate more than one draft (across runs or across models) and choose the strongest base to edit from, rather than committing to the first response.",
            "Comparing candidates is cheaper than rescuing a weak draft, and it invites framing you might not have prompted for."
          ],
          stage: {
            boxes: boxes(B, { draft: { sub: "strongest base" } }),
            activeArrows: [["draft", "clarity"]],
            active: ["draft"],
            note: "Comparing outputs before you edit."
          },
          model: { row: 1 }
        },
        {
          kind: "Pass 1",
          title: "Clarity: cut what does not earn its place",
          body: [
            "Cut hedging, tighten loose sentences, remove anything that does not earn its place."
          ],
          example: "Raw output (excerpt):\n\"The analysis indicates that processing time increased by approximately 18 percent in Q3, which may be attributable to a combination of higher volume and the onboarding of three new staff members who were still onboarding during the period, and it is recommended that the team consider whether additional process documentation might help mitigate similar effects in future onboarding cycles.\"",
          predict: {
            q: "Claude tends toward thoroughness. Which way does editing tend?",
            a: "Toward precision. Claude tends toward thoroughness; editing tends toward precision."
          },
          stage: {
            boxes: boxes(B, { clarity: { sub: "cut hedging" } }),
            activeArrows: [["clarity", "tone"]],
            active: ["clarity"],
            note: "Cut hedging, tighten loose sentences."
          },
          model: { row: 2 }
        },
        {
          kind: "Pass 2",
          title: "Tone: match the register",
          body: [
            "Match the register to the relationship and the occasion.",
            "The same content reads differently to a peer, a client, and a regulator."
          ],
          stage: {
            boxes: boxes(B, { tone: { sub: "the register" } }),
            activeArrows: [["tone", "fmt"]],
            active: ["tone"],
            note: "A peer, a client, and a regulator."
          },
          model: { row: 3 }
        },
        {
          kind: "Pass 3",
          title: "Formatting: shape it for how it is read",
          body: [
            "Shape the output for how it will be read: scannable for an executive, detailed for a working team, clean for an external recipient."
          ],
          stage: {
            boxes: boxes(B, { fmt: { sub: "how it will be read" } }),
            active: ["fmt"],
            note: "One analysis often needs to become several deliverables."
          },
          model: { row: 4 }
        },
        {
          kind: "Audience 1",
          title: "Executive cut: lead with the number",
          body: [
            "One analysis often needs to become several deliverables.",
            "An executive summary leads with the decision and the impact."
          ],
          example: "Executive version:\n\"Q3 processing time rose 18 percent, driven by volume plus onboarding three new hires. Recommend standardized onboarding docs to limit the effect next time.\"\nLeads with the number and the decision; one sentence.",
          stage: {
            boxes: boxes(B, { fmt: { sub: "scannable" } }),
            active: ["fmt"],
            tags: [{ on: "fmt", text: "executive", hot: true }],
            note: "Scannable for an executive."
          },
          model: { row: 5 }
        },
        {
          kind: "Audience 2",
          title: "Working-team cut: keep the method, add the action",
          body: [
            "A working-team version keeps the detail and the method.",
            "Neither cut is a raw draft, which would not serve either audience."
          ],
          example: "Working-team version:\n\"Processing time was up ~18% in Q3. Two drivers: higher volume and three new staff still onboarding. Action: draft onboarding documentation so the next cohort ramps faster (owner and timeline to confirm in standup).\"",
          predict: {
            q: "Both cuts came from the same raw draft. What stayed the same, and what changed?",
            a: "Same facts, same 18 percent. The executive cut strips method and leads with impact; the working cut keeps detail and assigns action."
          },
          stage: {
            boxes: boxes(B, { fmt: { sub: "detailed" } }),
            active: ["fmt"],
            tags: [{ on: "fmt", text: "working team", hot: true }],
            note: "Detailed for a working team."
          },
          model: { row: 5 }
        }
      ]
    });
    VZ.mountAfter(prose, /from raw output to deliverable/i, viz, { fallbackTop: true });
  });

  /* ------------------------------------------------------------------ Course 07 */

  /* Setting up Cowork: folder -> connectors -> permission mode. */
  VZ.register(P7 + "02-setting-up-claude-cowork", function (prose) {
    var B = [
      { id: "folder", label: "Folder", sub: "", tone: "green" },
      { id: "conn", label: "Connectors", sub: "", tone: "violet" },
      { id: "perm", label: "Permissions", sub: "", tone: "orange" }
    ];
    var viz = VZ.lesson({
      title: "Folder \u2192 Connectors \u2192 Permissions",
      eyebrow: "Setting up Claude Cowork",
      layout: "chain",
      model: {
        kind: "table",
        head: "What each setup choice does",
        headers: ["Choice", "What it does"],
        rows: [
          ["Folder", "Where Cowork has read AND write access: it can open your files, edit them, create new ones, and organize them."],
          ["Connectors", "How Claude reaches into the apps where your work already happens."],
          ["Ask before acting", "The default: Claude pauses for your okay before each action that touches the outside world."],
          ["Act without asking", "It doesn't pause for those, so only switch to it for tools and tasks you trust."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Three setup choices before you delegate",
          body: [
            "Give Claude a place to work: a folder on your computer in the desktop app, or a project.",
            "Connect the apps where your work lives, and know what Claude asks before doing, and what it doesn't, so you can hand off work with confidence."
          ],
          callout: {
            label: "Picture it",
            text: "Setting up a new colleague: a desk with the right files on it, logins to the tools they need, and a rule about what needs your sign-off first."
          },
          stage: {
            boxes: boxes(B),
            note: "Delegating, not just chatting."
          }
        },
        {
          kind: "Step 1",
          title: "The folder is where the work lives",
          body: [
            "This is the single most important setup choice you'll make for each new task, because the folder is where the work lives.",
            "Claude reads every file inside (Word docs, Excel files, PDFs, PowerPoints, whatever's there) and saves finished outputs back to the same location."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "That's what makes a working folder different from attaching files to a message: Claude doesn't only read what's there, it saves finished work back to the same place."
          },
          stage: {
            boxes: boxes(B),
            activeArrows: [["folder", "conn"]],
            active: ["folder"],
            tags: [{ on: "folder", text: "read and write", hot: true }],
            note: "The folder is where Cowork has read AND write access."
          },
          model: { row: 1 }
        },
        {
          kind: "Step 1",
          title: "Scope it to one stream of work",
          body: [
            "Choose a folder that's scoped to one project or stream of work.",
            "Cowork works best when the folder has the context for what you're doing: the source materials, the relevant documents, the templates."
          ],
          predict: {
            q: "Should Claude get your whole documents folder, just in case it needs something?",
            a: "No. Claude doesn't need access to your entire documents folder, just the one that includes the files it needs for the task."
          },
          stage: {
            boxes: boxes(B, { folder: { sub: "one project or stream of work" } }),
            activeArrows: [["folder", "conn"]],
            active: ["folder"],
            tags: [{ on: "folder", text: "read and write", hot: true }],
            note: "Pick a real folder with the right context."
          },
          model: { row: 1 }
        },
        {
          kind: "Step 2",
          title: "Connectors reach the apps where work happens",
          body: [
            "Connectors are how Claude reaches into the apps where your work already happens: your email, your calendar, your team messaging tool, your CRM, your cloud storage.",
            "You set them up once in the Customize area and then you can toggle off/on the connectors you need for each task."
          ],
          example: "Once a connector is on, you reference it naturally in your prompts:\n\u2022 \"Check what the team said in Slack about the launch\"\n\u2022 \"find the customer follow-up email from last quarter\"\nClaude knows where to look.",
          stage: {
            boxes: boxes(B, { conn: { sub: "set up once, toggle per task" } }),
            activeArrows: [["conn", "perm"]],
            active: ["conn"],
            note: "Email, calendar, messaging, CRM, cloud storage."
          },
          model: { row: 2 }
        },
        {
          kind: "Step 2",
          title: "Cloud files behave differently",
          body: [
            "What a cloud connector lets Claude do varies. Many, like the default Google Drive and M365 connectors, are read-and-search only. Others can also create or edit.",
            "Your working folder is where Claude edits your files directly, so that's where documents get built and revised."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "When the files live on your computer, start the task from the desktop app; a task started from the web or your phone can reach your connectors but not your local folders."
          },
          stage: {
            boxes: boxes(B),
            activeArrows: [["conn", "perm"]],
            active: ["conn"],
            tags: [{ on: "conn", text: "read-and-search", hot: true }],
            note: "Check each connector's description when you enable it."
          },
          model: { row: 2 }
        },
        {
          kind: "Step 3",
          title: "\"Ask before acting\" is the default",
          body: [
            "When you pick a folder, you're automatically authorizing Claude to read and write in it.",
            "In the default, \"Ask before acting\", Claude pauses for your okay before each action that touches the outside world: sending an email, posting a message, sharing a file."
          ],
          stage: {
            boxes: boxes(B, { perm: { sub: "Ask before acting" } }),
            active: ["perm"],
            tags: [{ on: "perm", text: "default", hot: true }],
            note: "Sending, posting, sharing: Claude pauses for your okay."
          },
          model: { row: 3 }
        },
        {
          kind: "Step 3",
          title: "One prompt that is never skipped",
          body: [
            "In \"Act without asking,\" it doesn't pause for those, so only switch to it for tools and tasks you trust.",
            "The point of all of this: you can hand Claude a substantial piece of work, knowing it won't take an action that surprises you."
          ],
          predict: {
            q: "You switch to \"Act without asking.\" Will Claude still stop before permanently deleting a file?",
            a: "Yes. One thing is constant in both modes: Claude always asks before permanently deleting a file, and that prompt can't be skipped."
          },
          stage: {
            boxes: boxes(B, { perm: { sub: "Act without asking" } }),
            active: ["perm"],
            note: "Only for tools and tasks you trust."
          },
          model: { row: 4 }
        }
      ]
    });
    VZ.mountAfter(prose, /pointing claude at a folder/i, viz, { fallbackTop: true });
  });

  /* First task: delegate -> clarifying questions -> steer mid-task -> review the deliverable. */
  VZ.register(P7 + "04-hand-claude-cowork-your-first-task", function (prose) {
    var B = [
      { id: "del", label: "Delegate", sub: "", tone: "green" },
      { id: "qs", label: "Questions", sub: "", tone: "violet" },
      { id: "steer", label: "Steer", sub: "", tone: "orange" },
      { id: "review", label: "Review", sub: "", tone: "green" }
    ];
    var viz = VZ.lesson({
      title: "Delegate \u2192 Questions \u2192 Steer \u2192 Review",
      eyebrow: "One task, end to end",
      layout: "chain",
      model: {
        kind: "table",
        head: "Your move at each stage",
        headers: ["Stage", "Your move"],
        rows: [
          ["Delegate", "Name the deliverable, the inputs, and any nuance."],
          ["Questions", "Answer the clarifying questions specifically."],
          ["Steer", "Steer if it drifts."],
          ["Review", "Review the result with your discernment on."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Brief a colleague, not a chatbot",
          body: [
            "The rhythm is less like prompting a chatbot and more like briefing a smart colleague who's about to disappear into a task and come back with something done.",
            "You walk one task end-to-end: through delegation, mid-task steering, and final review."
          ],
          callout: {
            label: "Picture it",
            text: "Hiring a decorator: you brief them, they ask a couple of questions, you look in partway through, and you inspect the finished room."
          },
          stage: {
            boxes: boxes(B),
            note: "Most of the back-and-forth happens upfront, before Claude starts."
          }
        },
        {
          kind: "Step 1",
          title: "A good prompt names three things",
          body: [
            "A good Cowork prompt names the deliverable, names the inputs, and names the additional specifics or nuances Claude would need to get the job done.",
            "Specifics about format and length save you a regenerate."
          ],
          example: "Deliverable: \"A one-page brief,\" \"a slide for the QBR\"\nInputs: which folder, which channels, which date range, which application\nNuance: \"I want to see base, best, and worst case scenarios that also account for the 3 new locations we opened in Q3 last year.\"",
          callout: {
            label: "Notice",
            tone: "notice",
            text: "If you're used to prompting a chatbot, this will feel like more upfront work. It is. The trade is that more of the back-and-forth happens upfront, before Claude starts, instead of across five rounds of \"actually, can you also...\""
          },
          stage: {
            boxes: boxes(B, { del: { sub: "the prompt" } }),
            activeArrows: [["del", "qs"]],
            active: ["del"],
            note: "Cowork is only as good as the context you point it at."
          },
          model: { row: 1 }
        },
        {
          kind: "Step 2",
          title: "Claude asks before it commits",
          body: [
            "Most non-trivial tasks start with a clarifying question or two. The questions are how Claude closes context gaps before the work starts, not friction in the way.",
            "Most are easy: Claude presents a couple of options and you click the one that fits. If none of the options fit, you can answer in your own words."
          ],
          stage: {
            boxes: boxes(B, { qs: { sub: "closes context gaps" } }),
            activeArrows: [["qs", "steer"]],
            active: ["qs"],
            note: "Any gaps in its understanding come up through the questions before it dives in."
          },
          model: { row: 2 }
        },
        {
          kind: "Step 3",
          title: "Steer mid-task instead of regenerating",
          body: [
            "Watch Cowork's plan and progress as it works. If it's going off-track (wrong source, wrong format, wrong tone), interrupt.",
            "You can also stop the run if it's substantially off, refine the prompt, and start again with what you've learned."
          ],
          predict: {
            q: "Claude is heading the wrong way. The chat instinct is to wait for it to finish, then regenerate. Should you?",
            a: "Resist that. Cowork is built for course corrections, and the cost of a redirect is low."
          },
          stage: {
            boxes: boxes(B),
            activeArrows: [["steer", "review"]],
            active: ["steer"],
            tags: [{ on: "steer", text: "interrupt", hot: true }],
            note: "Wrong source, wrong format, wrong tone: jump in."
          },
          model: { row: 3 }
        },
        {
          kind: "Step 4",
          title: "Review the file like a colleague's draft",
          body: [
            "The finished deliverable is the artifact, not the chat: Claude makes changes to the files on your computer.",
            "Review it the way you'd read a draft from someone you trust but don't yet fully know, with your discernment turned on."
          ],
          example: "Things to check, especially the first few times:\n\u2022 Does it meet the actual objective?\n\u2022 Are the facts accurate? Ask Claude to identify the docs it pulled from, then check them yourself.\n\u2022 Does anything sound made up? A date, name, or quote you can't trace to an input is a flag, not a feature.",
          stage: {
            boxes: boxes(B, { review: { sub: "the artifact" } }),
            active: ["review"],
            note: "The file is also in your folder."
          },
          model: { row: 4 }
        },
        {
          kind: "Step 4",
          title: "Mostly right? Edit, don't start over",
          body: [
            "If the draft is mostly right, tell Claude what to change rather than starting over. Claude remembers the conversation and edits faster than it regenerates.",
            "If the draft is wrong in a load-bearing way, the prompt was missing the load-bearing piece of context. Point Claude to the new context and ask it to make adjustments."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "The first run is the one that teaches you the most."
          },
          stage: {
            boxes: boxes(B, { review: { sub: "mostly right" } }),
            active: ["review"],
            tags: [{ on: "review", text: "edit", hot: true }],
            note: "Wrong in a load-bearing way? Point Claude to the new context."
          },
          model: { row: 4 }
        }
      ]
    });
    VZ.mountAfter(prose, /delegate your first task/i, viz, { fallbackTop: true });
  });

  /* Claude for Microsoft 365: the brief travels Outlook -> Word -> Excel -> PowerPoint -> Outlook. */
  VZ.register(P7 + "10-claude-for-microsoft-365", function (prose) {
    var B = [
      { id: "brief", label: "Brief", sub: "Outlook", tone: "violet" },
      { id: "memo", label: "Memo", sub: "Word", tone: "green" },
      { id: "model", label: "Model", sub: "Excel", tone: "green" },
      { id: "deck", label: "Deck", sub: "PowerPoint", tone: "orange" },
      { id: "invite", label: "Invite", sub: "Outlook", tone: "violet" }
    ];
    var viz = VZ.lesson({
      title: "Outlook \u2192 Word \u2192 Excel \u2192 PowerPoint \u2192 Outlook",
      eyebrow: "One conversation across the apps",
      layout: "chain",
      model: {
        kind: "table",
        head: "What Claude does inside each app",
        headers: ["App", "What Claude does there"],
        rows: [
          ["Outlook", "Triage incoming mail with context from the rest of your work. Draft replies that reflect prior threads, calendar context, and recent decisions."],
          ["Word", "Draft, revise, and reformat in place. Work with comments and tracked changes. Pull context from connected sources to ground the draft."],
          ["Excel", "Analyze data, write formulas, debug #REF! errors and circular references, run scenario tests without breaking the model, cite back to specific cells."],
          ["PowerPoint", "Read your slide master, fonts, and color scheme, then build slides that match. Generate native, editable charts (not pasted images)."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "One conversation carries the context",
          body: [
            "Claude shows up as an add-in inside Word, Excel, PowerPoint, and Outlook, working on the files and spaces you have open.",
            "You're not just working on one document; you're carrying its context into the next one."
          ],
          callout: {
            label: "Picture it",
            text: "A relay baton: each runner picks it up exactly where the last one let go, so nothing is dropped between legs."
          },
          stage: {
            boxes: boxes(B),
            note: "One conversation can carry context across the apps."
          }
        },
        {
          kind: "Move 1",
          title: "Outlook \u2192 Word: the brief becomes a memo",
          body: [
            "A client brief lands in your inbox.",
            "Word launches with the attachment open and the email thread already loaded in the sidebar. Claude already knows what the sender asked for."
          ],
          example: "\"Open the brief in Word and start the memo from our firm template.\"",
          stage: {
            boxes: boxes(B),
            activeArrows: [["brief", "memo"]],
            active: ["memo"],
            note: "The email thread is already loaded in the sidebar."
          },
          model: { row: 2 }
        },
        {
          kind: "Move 2",
          title: "Word \u2192 Excel: the model is built from the brief",
          body: [
            "Partway through the memo you need the numbers behind it.",
            "Excel opens, pulls the assumptions from the brief Claude just read in Word, and builds a multi-tab model with formulas you can inspect."
          ],
          example: "\"Build the market-sizing model behind option 2.\"",
          stage: {
            boxes: boxes(B),
            activeArrows: [["memo", "model"]],
            active: ["model"],
            note: "It pulls the assumptions from the brief."
          },
          model: { row: 3 }
        },
        {
          kind: "Move 3",
          title: "Excel \u2192 PowerPoint: the model becomes a deck",
          body: [
            "The deck builds in your slide master with native, editable charts with the updated numbers from Excel."
          ],
          example: "\"Turn this into the steering-committee deck in the client template.\"",
          stage: {
            boxes: boxes(B),
            activeArrows: [["model", "deck"]],
            active: ["deck"],
            note: "With the updated numbers from Excel."
          },
          model: { row: 4 }
        },
        {
          kind: "Move 4",
          title: "The round trip ends back in Outlook",
          body: [
            "The cross-app move is where M365 plus Claude starts to feel different from working in any single app."
          ],
          example: "\"Find 30 minutes with the team before Thursday.\"",
          predict: {
            q: "The invite is drafted with the attendees. Does Claude send it?",
            a: "No. The invite drafts with the attendees and waits for you to click Send."
          },
          stage: {
            boxes: boxes(B),
            activeArrows: [["deck", "invite"]],
            active: ["invite"],
            note: "Back to Outlook."
          },
          model: { row: 1 }
        },
        {
          kind: "Choose",
          title: "Cowork or M365: pick by the moment",
          body: [
            "Reach for Cowork when the work pulls from many sources and ends in a deliverable. Reach for Claude inside M365 when you're working in the Office files themselves: editing in place and carrying context from one app to the next.",
            "Most real work uses both. The two surfaces hand off cleanly, and the file is the file in both cases."
          ],
          example: "Claude builds the first draft of the deck; you open it in PowerPoint and refine it with Claude in the slide.",
          stage: {
            boxes: boxes(B, {
              brief: { badge: "\u2713" }, memo: { badge: "\u2713" }, model: { badge: "\u2713" },
              deck: { badge: "\u2713" }, invite: { badge: "\u2713" }
            }),
            note: "Most real work uses both."
          }
        }
      ]
    });
    VZ.mountAfter(prose, /move work across the apps/i, viz, { fallbackTop: true });
  });

  /* Validating skills: prompts -> pairs -> feedback -> revise -> re-run, as a loop. */
  VZ.register(P7 + "12-validating-skills-for-plugins", function (prose) {
    var B = [
      { id: "prompts", label: "Prompts", sub: "", tone: "violet" },
      { id: "pairs", label: "Pairs", sub: "", tone: "violet" },
      { id: "feedback", label: "Feedback", sub: "", tone: "orange" },
      { id: "revise", label: "Revise", sub: "", tone: "green" },
      { id: "rerun", label: "Re-run", sub: "", tone: "green" }
    ];
    var viz = VZ.lesson({
      title: "Prompts \u2192 Pairs \u2192 Feedback \u2192 Revise \u2192 Re-run",
      eyebrow: "The eval loop in skill-creator",
      layout: "chain",
      model: {
        kind: "table",
        head: "What happens at each stage",
        headers: ["Stage", "What happens"],
        rows: [
          ["Prompts", "Skill-creator comes up with two or more realistic prompts someone might use with your skill."],
          ["Pairs", "For each prompt, a pair of outputs: one where Claude uses your skill, one where Claude answers the same prompt without your skill."],
          ["Feedback", "Review each pair and give feedback in plain English, right on the review page."],
          ["Revise", "Claude updates the skill: rewriting the instructions, adjusting the examples, tightening what it asks for."],
          ["Re-run", "Run the same prompts again to see if the change stuck."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "An eval is just a try-out",
          body: [
            "A realistic request goes in, you look at what comes out, and you tell Claude what to fix.",
            "No code, no test scripts: just your judgment about whether the result is good enough to put your name on."
          ],
          callout: {
            label: "Picture it",
            text: "A test drive before you lend a friend your car: you know its quirks and they don't, so you take it round the block first."
          },
          predict: {
            q: "The skill works every time you use it. Why might it stumble for a teammate?",
            a: "They might phrase the request a little differently, hand it slightly different inputs, or hit an edge case. That's where skills tend to stumble, and the person using it won't know why."
          },
          stage: {
            boxes: boxes(B),
            note: "Don't let the word intimidate you."
          }
        },
        {
          kind: "Stage 1",
          title: "It starts with two or more realistic prompts",
          body: [
            "When you build a skill with skill-creator, Claude's built-in helper for creating skills, it walks you through evals as part of the process.",
            "Skill-creator comes up with two or more realistic prompts someone might use with your skill."
          ],
          stage: {
            boxes: boxes(B, { prompts: { badge: "2+" } }),
            activeArrows: [["prompts", "pairs"]],
            active: ["prompts"],
            note: "Realistic prompts someone might use with your skill."
          },
          model: { row: 1 }
        },
        {
          kind: "Stage 2",
          title: "Each prompt runs with and without the skill",
          body: [
            "For each prompt, it produces a pair of outputs: one where Claude uses your skill, and one where Claude answers the same prompt without your skill."
          ],
          predict: {
            q: "Why produce an output that doesn't use your skill at all?",
            a: "It's the comparison point, so you can see side by side what difference your skill is actually making: not just \"is this output okay,\" but \"is this output better than what Claude would have done on its own.\""
          },
          stage: {
            boxes: boxes(B),
            activeArrows: [["pairs", "feedback"]],
            active: ["pairs"],
            tags: [{ on: "pairs", text: "baseline", hot: true }],
            note: "The same prompt, with and without your skill."
          },
          model: { row: 2 }
        },
        {
          kind: "Stage 3",
          title: "Feedback in plain English, and specific",
          body: [
            "As you read each pair, you're really just answering two questions. Is the skill version the one I'd use? If not, what's missing or off?"
          ],
          example: "Gives Claude something to act on:\n\u2022 \"The tone is too formal\"\n\u2022 \"it skipped the executive summary\"\nDoesn't:\n\u2022 \"this isn't quite right\"",
          stage: {
            boxes: boxes(B),
            activeArrows: [["feedback", "revise"]],
            active: ["feedback"],
            tags: [{ on: "feedback", text: "plain English", hot: true }],
            note: "If yes, note what made it better so the skill keeps doing that."
          },
          model: { row: 3 }
        },
        {
          kind: "Stage 4",
          title: "Your feedback is the fix",
          body: [
            "Once you submit it, Claude updates the skill: rewriting the instructions, adjusting the examples, tightening what it asks for."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "Change one thing at a time. If the first round showed the skill was too wordy and missing a section, pick the one that matters more, fix it, re-run, then come back for another review."
          },
          stage: {
            boxes: boxes(B),
            activeArrows: [["revise", "rerun"]],
            active: ["revise"],
            tags: [{ on: "revise", text: "one thing", hot: true }],
            note: "You'll be able to tell what actually moved the needle."
          },
          model: { row: 4 }
        },
        {
          kind: "Stage 5",
          title: "Re-run the same prompts to see if it stuck",
          body: [
            "Run the same prompts again to see if the change stuck.",
            "If you're still not happy with the outputs after the revision, run it again: it's a loop, not a one-time gate. Most skills are ready after one or two rounds."
          ],
          stage: {
            boxes: boxes(B),
            active: ["rerun", "prompts"],
            note: "Back to the same prompts: a loop, not a one-time gate."
          },
          model: { row: 5 }
        },
        {
          kind: "Ship",
          title: "Better than baseline, not perfect",
          body: [
            "The bar for shipping a skill, to yourself or to a teammate, isn't perfect evals. It's that the cases you care about pass meaningfully better than the baseline, and that you've named the cases you don't yet handle.",
            "And if the outputs already look great on the first pass? You're done."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "Evals aren't a hoop to jump through; they're there for when you need confidence, not ceremony."
          },
          stage: {
            boxes: boxes(B, { rerun: { badge: "\u2713" } }),
            note: "Confidence, not ceremony."
          },
          model: { row: 5 }
        }
      ]
    });
    VZ.mountAfter(prose, /how the eval system works/i, viz, { fallbackTop: true });
  });

  /* ------------------------------------------------------------------ Course 08 */

  /* Solution design: ideate -> prototype -> gather feedback -> refine, three cycles, then escalate. */
  VZ.register(P8 + "04-solution-design-development-iteration", function (prose) {
    var B = [
      { id: "ideate", label: "Ideate", sub: "", tone: "violet" },
      { id: "proto", label: "Prototype", sub: "", tone: "green" },
      { id: "feedback", label: "Gather feedback", sub: "", tone: "orange" },
      { id: "refine", label: "Refine", sub: "", tone: "green" }
    ];
    var viz = VZ.lesson({
      title: "Ideate \u2192 Prototype \u2192 Gather feedback \u2192 Refine",
      eyebrow: "The iteration loop",
      layout: "chain",
      model: {
        kind: "table",
        head: "What each stage of the loop does",
        headers: ["Stage", "What it does"],
        rows: [
          ["Ideate", "Ideation produces options."],
          ["Prototype", "A prototype makes one concrete."],
          ["Gather feedback", "Feedback exposes what is wrong."],
          ["Refine", "Refinement fixes it, and the loop repeats until the solution holds."],
          ["Escalate", "Belongs with Developer or Architect expertise."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "A loop, not a vending machine",
          body: [
            "Claude is a design collaborator, not a vending machine.",
            "The value shows up in an explicit loop: ideate, prototype, gather feedback, refine."
          ],
          callout: {
            label: "Picture it",
            text: "A potter at the wheel: shape it, look at it, adjust, look again, until the bowl holds its form."
          },
          predict: {
            q: "What do you end up with if every request starts over instead of building on the last?",
            a: "A pile of one-off drafts. Treating it as a loop, and keeping the design context stable across iterations, is what produces a solution."
          },
          stage: {
            boxes: boxes(B),
            note: "The loop repeats until the solution holds."
          }
        },
        {
          kind: "Stage 1",
          title: "Ideation produces options",
          body: [
            "Ideation produces options; a prototype makes one concrete."
          ],
          example: "Worked example: an internal process tool.\nA business analytics team needed a small internal tool to track and visualize a maintained set of metrics. Rather than commission a build, they had Claude produce it as a web artifact and iterated by asking.",
          stage: {
            boxes: boxes(B),
            activeArrows: [["ideate", "proto"]],
            active: ["ideate"],
            note: "Rather than commission a build, they iterated by asking."
          },
          model: { row: 1 }
        },
        {
          kind: "Stage 2",
          title: "Cycle 1: a working artifact",
          body: [
            "A prototype makes one concrete.",
            "Claude produces a working artifact."
          ],
          example: "Cycle 1 \u00b7 Build\n\"Build a simple dashboard artifact that shows these five metrics from the attached data, with a chart for each.\"",
          stage: {
            boxes: boxes(B, { proto: { sub: "Build", badge: "1" } }),
            activeArrows: [["proto", "feedback"]],
            active: ["proto"],
            note: "Cycle 1 of 3."
          },
          model: { row: 2 }
        },
        {
          kind: "Stage 3",
          title: "Feedback exposes what is wrong",
          body: [
            "Feedback exposes what is wrong; refinement fixes it."
          ],
          stage: {
            boxes: boxes(B, { proto: { sub: "Build", badge: "1" } }),
            activeArrows: [["feedback", "refine"]],
            active: ["feedback"],
            note: "Then refinement fixes it."
          },
          model: { row: 3 }
        },
        {
          kind: "Stage 4",
          title: "Refine, and run the loop again",
          body: [
            "Refinement fixes it, and the loop repeats until the solution holds.",
            "Running this inside a Project keeps the context, constraints, and prior decisions stable, so each iteration builds on the last instead of restarting."
          ],
          example: "Three iterations, no code written:\n1 Build  \u2192  2 Filter & totals  \u2192  3 Color & print",
          stage: {
            boxes: boxes(B, { proto: { sub: "Color & print", badge: "3" } }),
            active: ["refine"],
            tags: [{ on: "refine", text: "in a Project", hot: true }],
            note: "Each iteration builds on the last instead of restarting."
          },
          model: { row: 4 }
        },
        {
          kind: "Escalate",
          title: "Dependency is the escalation signal",
          body: [
            "The artifact worked because it served a small team's internal need.",
            "When a solution becomes a system others depend on, with uptime, security, or integration requirements, it has outgrown Associate scope and belongs with Developer or Architect expertise."
          ],
          predict: {
            q: "The dashboard works and the team loves it. What tells you it has outgrown prompt-and-iterate?",
            a: "Dependency. The moment people rely on it as infrastructure, the build is no longer a prompt-and-iterate exercise."
          },
          stage: {
            boxes: boxes(B, { proto: { sub: "Color & print" } }),
            ghost: ["ideate", "proto", "feedback", "refine"],
            tags: [{ on: "proto", text: "escalate", hot: true }],
            note: "Uptime, security, or integration requirements."
          },
          model: { row: 5 }
        }
      ]
    });
    VZ.mountAfter(prose, /the iteration loop/i, viz, { fallbackTop: true });
  });

  /* Delegation mapping: each contract-review step lands in one of three owners (a gate per step). */
  VZ.register(P8 + "05-delegation-mapping-redesigning-workflows-with-claude-inside", function (prose) {
    var B = [
      { id: "ai", label: "AI-appropriate", sub: "", tone: "green" },
      { id: "collab", label: "Collaborative", sub: "", tone: "violet" },
      { id: "human", label: "Human-retained", sub: "", tone: "orange" }
    ];
    var viz = VZ.lesson({
      title: "AI-appropriate, collaborative, or human-retained",
      eyebrow: "Contract review, mapped step by step",
      layout: "grid",
      model: {
        kind: "table",
        head: "Contract review: the worked map",
        headers: ["Workflow step", "Delegation", "Why"],
        rows: [
          ["Extract clauses from the contract", "AI-appropriate", "Reversible, low stakes, mechanical"],
          ["Flag departures from the company playbook", "AI-appropriate", "Reversible; a Skill carries the playbook rules"],
          ["Draft the redline and rationale", "Collaborative", "AI drafts, human judges each edit"],
          ["Approve or reject each change", "Human-retained", "High stakes, accountability does not delegate"],
          ["Compute financial exposure of a penalty clause", "AI-appropriate (code execution)", "Numeric; must be computed, not estimated"],
          ["Sign and send", "Human-retained", "Irreversible, external, legally binding"]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Decide who owns each step",
          body: [
            "Before you redesign a workflow around Claude, map it step by step and decide, for each step, who owns it: AI, a human, or both together.",
            "The mapping is judged on three criteria: reversibility, stakes, and accountability."
          ],
          callout: {
            label: "Picture it",
            text: "A restaurant kitchen: the prep cook chops on their own, the sous-chef and head chef taste the sauce together, and only the head chef sends a plate out."
          },
          stage: {
            boxes: boxes(B),
            note: "Contract review is a common first-win workflow for business teams."
          }
        },
        {
          kind: "Step 1",
          title: "Extract clauses: AI-appropriate",
          body: [
            "Can the step be undone if Claude gets it wrong? Reversible steps tolerate more delegation; irreversible ones demand human involvement.",
            "Extract clauses from the contract: reversible, low stakes, mechanical."
          ],
          stage: {
            boxes: boxes(B, { ai: { sub: "Extract clauses from the contract", badge: "1" } }),
            active: ["ai"],
            ghost: ["collab", "human"],
            note: "Reversible, low stakes, mechanical."
          },
          model: { row: 1 }
        },
        {
          kind: "Step 2",
          title: "Flag playbook departures: a Skill carries the rules",
          body: [
            "Once mapped, embed the right feature at each AI step: a Skill for repeatable procedure steps.",
            "Consistency from a configured Skill beats heroic prompting that depends on remembering the right wording every time."
          ],
          stage: {
            boxes: boxes(B, { ai: { sub: "Flag departures from the company playbook", badge: "2" } }),
            active: ["ai"],
            ghost: ["collab", "human"],
            tags: [{ on: "ai", text: "Skill", hot: true }],
            note: "Reversible; a Skill carries the playbook rules."
          },
          model: { row: 2 }
        },
        {
          kind: "Step 3",
          title: "Draft the redline: collaborative",
          body: [
            "AI drafts, human judges each edit.",
            "Note that the AI does real work here, including the redline draft, not just a summary."
          ],
          predict: {
            q: "\"AI drafts, human reviews\" is on the map, but no one is ever actually staffed to review. What has the step become?",
            a: "An automated step. \"AI drafts, human reviews\" quietly becomes \"AI drafts\" when the review gate is never actually staffed. A collaborative step with no real reviewer is an automated step."
          },
          stage: {
            boxes: boxes(B, { ai: { badge: "2" }, collab: { sub: "Draft the redline and rationale", badge: "1" } }),
            active: ["collab"],
            ghost: ["ai", "human"],
            note: "AI drafts, human judges each edit."
          },
          model: { row: 3 }
        },
        {
          kind: "Step 4",
          title: "Approve each change: human-retained",
          body: [
            "What is the cost of an error at this step? High-cost steps stay human-owned or human-reviewed.",
            "Who is answerable for this step's outcome? Accountability does not delegate, even when the drafting does."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "Halo delegation: a step gets handed to AI because the previous step went well. Each step is judged on its own. Drafting quality is not a license to delegate the decision."
          },
          stage: {
            boxes: boxes(B, { ai: { badge: "2" }, collab: { badge: "1" }, human: { sub: "Approve or reject each change", badge: "1" } }),
            active: ["human"],
            ghost: ["ai", "collab"],
            note: "High stakes, accountability does not delegate."
          },
          model: { row: 4 }
        },
        {
          kind: "Step 5",
          title: "Compute the exposure: AI, by code execution",
          body: [
            "Code execution for data steps.",
            "Compute financial exposure of a penalty clause: numeric; must be computed, not estimated."
          ],
          stage: {
            boxes: boxes(B, { ai: { sub: "Compute financial exposure of a penalty clause", badge: "3" }, collab: { badge: "1" }, human: { badge: "1" } }),
            active: ["ai"],
            ghost: ["collab", "human"],
            tags: [{ on: "ai", text: "code execution", hot: true }],
            note: "Numeric; must be computed, not estimated."
          },
          model: { row: 5 }
        },
        {
          kind: "Step 6",
          title: "Sign and send: human-retained",
          body: [
            "Irreversible, external, legally binding.",
            "The human owns the decisions and the irreversible steps. That split is the redesign."
          ],
          example: "A People team generates offer letters and onboarding packets from templates:\n\u2022 Pull new-hire details from the HRIS export \u2192 AI-appropriate (code execution)\n\u2022 Draft the offer letter from the approved template \u2192 AI-appropriate\n\u2022 Personalize the welcome note \u2192 Collaborative\n\u2022 Confirm compensation figures match the approved req \u2192 Human-retained\n\u2022 Send the signed offer \u2192 Human-retained\nThe pattern is identical to contract review even though the work is unrelated.",
          stage: {
            boxes: boxes(B, { ai: { badge: "3" }, collab: { badge: "1" }, human: { sub: "Sign and send", badge: "2" } }),
            active: ["human"],
            ghost: ["ai", "collab"],
            note: "The criteria decide the split."
          },
          model: { row: 6 }
        }
      ]
    });
    VZ.mountAfter(prose, /two worked maps/i, viz, { fallbackTop: true });
  });

  /* ------------------------------------------------------------------ Course 09 */

  /* Skill trust: Source -> Reach -> Appropriateness, then Enable / Escalate / Decline (a gate). */
  VZ.register(P9 + "03-skill-trust-and-feature-level-risk", function (prose) {
    var B = [
      { id: "check", label: "Trust check", sub: "", tone: "violet" },
      { id: "enable", label: "Enable", sub: "", tone: "green" },
      { id: "escalate", label: "Escalate", sub: "", tone: "orange" },
      { id: "decline", label: "Decline", sub: "" }
    ];
    var OUT = {
      enable: { sub: "all three clear" },
      escalate: { sub: "route it for review" },
      decline: { sub: "no review would change that" }
    };
    var viz = VZ.lesson({
      title: "Source \u2192 Reach \u2192 Appropriateness \u2192 a call",
      eyebrow: "Trust evaluation before enabling",
      layout: "grid",
      model: {
        kind: "table",
        head: "Three checks, three outcomes",
        headers: ["Part", "The question, or when it applies"],
        rows: [
          ["Source", "Who published this Skill? Anthropic-provided and internally-approved Skills are the lower-risk starting point."],
          ["Reach", "What could this Skill reach in the sessions where it will run, and is that exposure proportional to the task?"],
          ["Appropriateness", "Is this Skill the right tool for the task at all, or is it more capability than the job needs?"],
          ["Enable", "Source, permissions, and appropriateness all clear."],
          ["Escalate", "Useful, but the source is unknown or the permissions look broad: route it to your admin or security function for review."],
          ["Decline", "The permissions are clearly disproportionate or the source cannot be established, and no review would change that."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "A Skill is software",
          body: [
            "A Skill is software. It can access what you give Claude access to during a session and can take actions through code execution.",
            "The practical answer to that risk is a source-and-permissions check before you enable it."
          ],
          callout: {
            label: "Picture it",
            text: "Lending someone your house keys: you want to know who is asking, which doors the keys open, and whether they need a key at all."
          },
          predict: {
            q: "\"Skills are a black box\" is a common worry. Is the answer to trust them, or to ban them?",
            a: "Neither. The answer is not blind trust or blanket bans; it is a repeatable trust evaluation."
          },
          stage: {
            boxes: boxes(B, { check: { sub: "before you enable it" } }),
            ghost: ["enable", "escalate", "decline"],
            note: "A Skill from an untrusted source is therefore a real risk."
          }
        },
        {
          kind: "Check 1",
          title: "Source: who published it matters",
          body: [
            "Anthropic-provided and internally-approved Skills are the lower-risk starting point; an unknown third-party Skill demands more scrutiny."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "Internal does not mean vetted. The team that built it may have given it broad permission for their own convenience or built it against an older policy."
          },
          stage: {
            boxes: boxes(B, { check: { sub: "Who published this Skill?" } }),
            active: ["check"],
            ghost: ["enable", "escalate", "decline"],
            note: "Source is not a simple trusted-or-untrusted switch."
          },
          model: { row: 1 }
        },
        {
          kind: "Check 2",
          title: "Reach: check what it could touch",
          body: [
            "Ask: what could this Skill reach in the sessions where it will run, and is that exposure proportional to the task?",
            "Audit the bundle's contents (instructions, dependencies, bundled files) before enabling; a formatting Skill whose instructions roam far beyond formatting is a red flag."
          ],
          predict: {
            q: "Does a Skill ask for the permissions it needs, the way an app might?",
            a: "No. Skills do not request permissions; a Skill inherits whatever access the session it runs in already has."
          },
          stage: {
            boxes: boxes(B, { check: { sub: "What could this Skill reach?" } }),
            active: ["check"],
            ghost: ["enable", "escalate", "decline"],
            note: "Proportional to the task?"
          },
          model: { row: 2 }
        },
        {
          kind: "Check 3",
          title: "Appropriateness: no more than the job needs",
          body: [
            "Is this Skill the right tool for the task at all, or is it more capability than the job needs?"
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "The trust question is \"do I know what it does and does its access match the job?\""
          },
          stage: {
            boxes: boxes(B, { check: { sub: "The right tool for the task at all?" } }),
            active: ["check"],
            ghost: ["enable", "escalate", "decline"],
            note: "Or more capability than the job needs?"
          },
          model: { row: 3 }
        },
        {
          kind: "Outcomes",
          title: "Three outcomes, not trust-or-ban",
          body: [
            "Failing the trust check does not always mean \"never use it.\" It means do not enable it to your authority alone.",
            "The judgment is identifying which of the three applies."
          ],
          predict: {
            q: "A third-party \"analytics booster\" from an unknown publisher requests broad data access. Which outcome?",
            a: "Unknown source, disproportionate permissions for the stated purpose. Do not enable without your organization's review."
          },
          stage: {
            boxes: boxes(B, OUT),
            note: "Enable, escalate, or decline."
          }
        },
        {
          kind: "Skill 1",
          title: "A document formatter: enable it",
          body: [
            "Enable when source, permissions, and appropriateness all clear.",
            "The rule generalizes: evaluate a Skill's source and permissions like you would any software you were about to install on a work machine."
          ],
          example: "An Anthropic-provided document formatter:\n\u2022 Source is trusted\n\u2022 Permissions match the task (document handling)\n\u2022 Appropriate for the need\nEnable it.",
          stage: {
            boxes: boxes(B, { check: { sub: "document formatter", badge: "\u2713" }, enable: OUT.enable, escalate: OUT.escalate, decline: OUT.decline }),
            active: ["enable"],
            ghost: ["escalate", "decline"],
            note: "All three clear."
          },
          model: { row: 4 }
        },
        {
          kind: "Skill 2",
          title: "An unknown \"analytics booster\": escalate",
          body: [
            "Unknown source, disproportionate permissions for the stated purpose. Do not enable without your organization's review.",
            "Treat it the way you would any unvetted installed software."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "Least privilege: grant the narrowest access that lets the job get done and revisit it when the job changes."
          },
          stage: {
            boxes: boxes(B, { check: { sub: "analytics booster" }, enable: OUT.enable, escalate: OUT.escalate, decline: OUT.decline }),
            active: ["escalate"],
            ghost: ["enable", "decline"],
            tags: [{ on: "escalate", text: "org review", hot: true }],
            note: "Route it to your admin or security function."
          },
          model: { row: 5 }
        }
      ]
    });
    VZ.mountAfter(prose, /trust evaluation before enabling/i, viz, { fallbackTop: true });
  });

  /* Data sensitivity: classify Green / Yellow / Red first, then pick the control that matches. */
  VZ.register(P9 + "04-data-sensitivity-privacy-feature-controls", function (prose) {
    var B = [
      { id: "green", label: "Green", sub: "Safe to use", tone: "green" },
      { id: "yellow", label: "Yellow", sub: "Review first", tone: "orange" },
      { id: "red", label: "Red", sub: "Keep out unless an approved path exists" }
    ];
    var viz = VZ.lesson({
      title: "Green, Yellow, Red: classify before you upload",
      eyebrow: "Data sensitivity tiers",
      layout: "grid",
      model: {
        kind: "table",
        head: "Three tiers, and the control that matches",
        headers: ["Tier", "What goes here", "Control"],
        rows: [
          ["Green: Safe to use", "Published material, anonymized or aggregated data, internal documents already cleared for wide sharing.", "No special control."],
          ["Yellow: Review first", "Internal documents not meant to leave the company, names or contact details, drafts tied to a deal or product not yet announced.", "A deliberate check against policy; Incognito if it should not persist."],
          ["Red: Keep out unless an approved path exists", "Regulated data, credentials and secrets, anything covered by a confidentiality obligation to a third party.", "An approved entry point confirmed before anything is uploaded."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Know the sensitivity before any upload",
          body: [
            "Before any data enters any feature, you should know its sensitivity.",
            "Sort data into what is safe to use, what needs review first, and what stays out entirely. Most teams need three tiers they can apply in seconds."
          ],
          callout: {
            label: "Picture it",
            text: "Traffic lights: green means go, yellow means slow down and check, red means stop unless someone waves you through."
          },
          stage: {
            boxes: boxes(B),
            note: "When you are unsure, the safe default is to ask before uploading."
          }
        },
        {
          kind: "Tier 1",
          title: "Green: safe to use",
          body: [
            "Published material, anonymized or aggregated data, or internal documents already cleared for wide sharing.",
            "Green data needs no special control."
          ],
          stage: {
            boxes: boxes(B),
            active: ["green"],
            note: "Public and internal-low-sensitivity material is generally fine."
          },
          model: { row: 1 }
        },
        {
          kind: "Tier 2",
          title: "Yellow: review first",
          body: [
            "Internal documents not meant to leave the company, anything with names or contact details, or draft material tied to a deal or product not yet announced."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "When you are unsure between two tiers, treat the data as the more sensitive one until you can confirm otherwise."
          },
          stage: {
            boxes: boxes(B),
            active: ["yellow"],
            note: "A deliberate check against policy before it goes anywhere near a feature."
          },
          model: { row: 2 }
        },
        {
          kind: "Tier 3",
          title: "Red: keep out unless a path is approved",
          body: [
            "Regulated data (health, financial, government), credentials and secrets, or anything covered by a confidentiality obligation to a third party.",
            "Red data needs an approved entry point confirmed before anything is uploaded, regardless of Memory settings."
          ],
          stage: {
            boxes: boxes(B),
            active: ["red"],
            note: "Regardless of Memory settings."
          },
          model: { row: 3 }
        },
        {
          kind: "Decision 1",
          title: "Anonymized survey data: green",
          body: [
            "The controls are only useful if you reach for the right one at the right moment.",
            "The habit is: classify first, then pick the control that matches."
          ],
          example: "Anonymized survey data for trend analysis.\nGreen. Safe to upload; use code execution for verified counts.\nNo personal identifiers present.",
          stage: {
            boxes: boxes(B),
            active: ["green"],
            ghost: ["yellow", "red"],
            tags: [{ on: "green", text: "safe to upload", hot: true }],
            note: "Classify first."
          },
          model: { row: 1 }
        },
        {
          kind: "Decision 2",
          title: "A confidential M&A document: yellow, in Incognito",
          body: [
            "Needs review against policy first, and Incognito so it does not enter Memory or chat history (it remains subject to organizational data retention).",
            "If policy prohibits the entry point, it stays out."
          ],
          predict: {
            q: "Incognito handled the M&A document. Would it make patient records safe to upload too?",
            a: "No. Incognito controls whether something gets remembered; it does not confirm whether the data was allowed here in the first place. For regulated data, that second question comes first."
          },
          stage: {
            boxes: boxes(B),
            active: ["yellow"],
            ghost: ["green", "red"],
            tags: [{ on: "yellow", text: "Incognito", hot: true }],
            note: "Memory exclusion and data retention are separate controls."
          },
          model: { row: 2 }
        },
        {
          kind: "Decision 3",
          title: "Patient records: red, so stop and escalate",
          body: [
            "This is red and it is the case Incognito does not solve. The data is regulated, so the first question is whether this entry point is approved for protected health information at all.",
            "If your organization has not confirmed an approved, compliant path for that data, the correct action is to stop and escalate to your admin."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "For regulated data, \"is this allowed here\" is settled before \"how do I handle it here.\""
          },
          stage: {
            boxes: boxes(B),
            active: ["red"],
            ghost: ["green", "yellow"],
            tags: [{ on: "red", text: "stop and escalate", hot: true }],
            note: "Incognito does not make red data safe."
          },
          model: { row: 3 }
        }
      ]
    });
    VZ.mountAfter(prose, /classify before you upload/i, viz, { fallbackTop: true });
  });

  /* Ethics: four questions for an ambiguous case, then decide with documented reasoning or escalate. */
  VZ.register(P9 + "06-ethical-implications-bias-fairness-transparency", function (prose) {
    var B = [
      { id: "who", label: "Who is affected", sub: "", tone: "violet" },
      { id: "wrong", label: "What could go wrong", sub: "", tone: "orange" },
      { id: "fair", label: "Fair outcome", sub: "", tone: "green" },
      { id: "disclose", label: "Disclosure", sub: "", tone: "green" }
    ];
    var viz = VZ.lesson({
      title: "Four questions for an ambiguous case",
      eyebrow: "Reasoning through ambiguous cases",
      layout: "grid",
      model: {
        kind: "table",
        head: "Worked case: performance-review summaries",
        headers: ["Question", "In the worked case"],
        rows: [
          ["Who is affected?", "The employees."],
          ["What could go wrong?", "A generated phrasing introduces an unfair or inconsistent tone across reviews."],
          ["What does the fair outcome look like?", "The manager verifies each summary reflects the actual notes and applies a consistent standard."],
          ["What disclosure does the situation call for?", "The setting may call for disclosing that AI assisted the drafting."],
          ["Escalate rather than decide alone", "The affected population is large, the potential harm is significant, or the question touches areas your team does not have standing to resolve."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Ethical risk hides in ordinary outputs",
          body: [
            "A summary that quietly favors one group, a recommendation built on a biased framing, an AI-assisted document presented as fully human-authored: these are routine outputs with ethical weight.",
            "Evaluating for bias, fairness, and transparency belongs in routine review, not a separate ethics exercise."
          ],
          callout: {
            label: "Picture it",
            text: "A referee's video review: who was involved, what went wrong, what the fair call is, and announcing the decision to the crowd."
          },
          stage: {
            boxes: boxes(B),
            note: "Many ethical questions have no rule that settles them cleanly."
          }
        },
        {
          kind: "Question 1",
          title: "Name who is affected",
          body: [
            "A structured approach helps: name who is affected, what could go wrong, what the fair outcome looks like, and what disclosure the situation calls for.",
            "The risk is highest where the stakes for individuals are highest."
          ],
          example: "Worked case: a manager uses Claude to draft performance-review summaries from their own notes. Is this appropriate?\nThose affected are the employees.",
          stage: {
            boxes: boxes(B, { who: { sub: "the employees" } }),
            active: ["who"],
            note: "Those affected are the employees."
          },
          model: { row: 1 }
        },
        {
          kind: "Question 2",
          title: "Name what could go wrong",
          body: [
            "AI-assisted work products can carry bias from the prompt, the framing, or the underlying patterns in how language is generated."
          ],
          stage: {
            boxes: boxes(B, { who: { sub: "the employees" }, wrong: { sub: "unfair or inconsistent tone" } }),
            active: ["wrong"],
            note: "Bias from the prompt, the framing, or the patterns."
          },
          model: { row: 2 }
        },
        {
          kind: "Question 3",
          title: "Name what the fair outcome looks like",
          body: [
            "In people-facing work (hiring, evaluation, communications to specific groups), check whether the output treats people fairly and whether a framing has tilted the result."
          ],
          stage: {
            boxes: boxes(B, { who: { sub: "the employees" }, wrong: { sub: "unfair or inconsistent tone" }, fair: { sub: "reflects the actual notes" } }),
            active: ["fair"],
            note: "Applies a consistent standard."
          },
          model: { row: 3 }
        },
        {
          kind: "Question 4",
          title: "Name the disclosure it calls for",
          body: [
            "Know when to disclose AI assistance. Some contexts and some organizational policies require it; others treat it as routine tooling.",
            "The obligation depends on the setting and the audience."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "The responsible default, when unsure, is to disclose rather than to conceal."
          },
          stage: {
            boxes: boxes(B, { who: { sub: "the employees" }, wrong: { sub: "unfair or inconsistent tone" }, fair: { sub: "reflects the actual notes" }, disclose: { sub: "AI assisted the drafting" } }),
            active: ["disclose"],
            note: "Disclose rather than conceal."
          },
          model: { row: 4 }
        },
        {
          kind: "Decide",
          title: "The reasoning makes it defensible",
          body: [
            "Reasoning it through, and documenting the reasoning, is the professional standard when no policy gives a direct answer.",
            "The reasoning, not the verdict alone, is what makes the decision defensible."
          ],
          predict: {
            q: "So: may the manager draft performance-review summaries with Claude, yes or no?",
            a: "Appropriate with human review and a fairness check, not a blanket yes or no."
          },
          stage: {
            boxes: boxes(B, {
              who: { sub: "the employees", badge: "\u2713" },
              wrong: { sub: "unfair or inconsistent tone", badge: "\u2713" },
              fair: { sub: "reflects the actual notes", badge: "\u2713" },
              disclose: { sub: "AI assisted the drafting", badge: "\u2713" }
            }),
            note: "Reasoning it through, and documenting the reasoning."
          }
        },
        {
          kind: "Escalate",
          title: "When reasoning alone is not enough",
          body: [
            "If the affected population is large, the potential harm is significant, or the ethical question touches areas your team does not have standing to resolve, the right move is to escalate rather than decide alone.",
            "Escalating the question with documented reasoning is more useful than bringing a verdict."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "Your organization's AI governance or ethics function exists for exactly these cases."
          },
          stage: {
            boxes: boxes(B, { who: { sub: "population is large" }, wrong: { sub: "harm is significant" } }),
            active: ["who", "wrong"],
            ghost: ["fair", "disclose"],
            tags: [{ on: "who", text: "escalate", hot: true }, { on: "wrong", text: "escalate", hot: true }],
            note: "You applied the framework, identified where it ran out, and flagged the gap."
          },
          model: { row: 5 }
        }
      ]
    });
    VZ.mountAfter(prose, /reasoning through ambiguous cases/i, viz, { fallbackTop: true });
  });
})();
