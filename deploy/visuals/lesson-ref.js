/* REFERENCE VZ.lesson conversion — the pattern every agent copies.
   Lesson: Claude Code 101 · "The explore -> plan -> code -> commit workflow".
   Every claim, step name, tip and recap line below is taken from that lesson.
   The only added wording is the PICTURE IT metaphor, which is labelled as one. */
(function () {
  "use strict";

  VZ.register("claude-architect/06-claude-code-101/05-the-explore-plan-code-commit-workflow", function (prose) {
    var viz = VZ.lesson({
      title: "Explore \u2192 Plan \u2192 Code \u2192 Commit",
      eyebrow: "The workflow",
      layout: "chain",
      model: {
        kind: "table",
        head: "What each step gives you",
        headers: ["Step", "What it gives you"],
        rows: [
          ["Explore", "Gives Claude the relevant context it needs for your project."],
          ["Plan", "Creates a plan of action that Claude uses to measure success."],
          ["Code", "The back and forth between you and Claude before settling on the final outcome."],
          ["Commit", "Helps you review and push your code so you can start on your next feature."]
        ]
      },
      steps: [
        {
          kind: "Concept",
          title: "Four steps, in order",
          body: [
            "If you take one thing away from this course, let it be this workflow: Explore, Plan, Code, and Commit.",
            "Without it, most people jump straight to asking Claude to write code."
          ],
          callout: {
            label: "Picture it",
            text: "Walk the site, draw the blueprint, then build, then sign it off. Nobody pours concrete first."
          },
          predict: {
            q: "Most people jump straight to asking Claude to write code. What does that cost them?",
            a: "More course-correcting later on."
          },
          stage: {
            boxes: [
              { id: "explore", label: "Explore", tone: "green" },
              { id: "plan", label: "Plan", tone: "green" },
              { id: "code", label: "Code", tone: "violet" },
              { id: "commit", label: "Commit", tone: "orange" }
            ],
            arrows: "auto",
            note: "The whole loop. Then you start on the next feature."
          }
        },
        {
          kind: "Step 1",
          title: "Explore",
          body: [
            "The fastest way to handle the first two steps is with Plan Mode. In plan mode, Claude can't edit files.",
            "It reads files and runs shell commands to explore, gathering information about how it will tackle the implementation."
          ],
          example: "Press Shift + Tab until the status bar shows \"plan mode on\".",
          stage: {
            boxes: [
              { id: "explore", label: "Explore", sub: "reads files, runs commands", tone: "green" },
              { id: "plan", label: "Plan", tone: "green" },
              { id: "code", label: "Code", tone: "violet" },
              { id: "commit", label: "Commit", tone: "orange" }
            ],
            arrows: "auto",
            activeArrows: [["explore", "plan"]],
            active: ["explore"],
            tags: [{ on: "explore", text: "plan mode", hot: true }],
            note: "Plan Mode covers the first two steps: no file edits."
          },
          model: { row: 1 }
        },
        {
          kind: "Step 2",
          title: "Plan",
          body: [
            "Claude will read relevant files, run some web searches, and give you a plan of action.",
            "Review it and decide if it meets your criteria. If not, ask it to revise specific areas."
          ],
          callout: {
            label: "Notice",
            tone: "notice",
            text: "This is the best place to course-correct, because it is before any code is written."
          },
          stage: {
            boxes: [
              { id: "explore", label: "Explore", tone: "green", },
              { id: "plan", label: "Plan", sub: "a plan you approve or revise", tone: "green" },
              { id: "code", label: "Code", tone: "violet" },
              { id: "commit", label: "Commit", tone: "orange" }
            ],
            arrows: "auto",
            activeArrows: [["plan", "code"]],
            active: ["plan"],
            tags: [{ on: "plan", text: "plan mode", hot: true }],
            note: "Cheapest place to change your mind."
          },
          model: { row: 2 }
        },
        {
          kind: "Step 3",
          title: "Code",
          body: [
            "Once the plan looks good, select \"approve\" to accept it and let Claude work through the list items.",
            "Your permission mode determines how Claude proceeds: ask at each step, auto-accept file edits, or auto mode with a background safety check."
          ],
          example: "Three things that smooth this phase:\n\u2022 Define a success criteria \u2014 be clear what \"correct\" looks like.\n\u2022 Add tools \u2014 e.g. Claude in Chrome, so it can test the UI directly.\n\u2022 Include a test suite it can continuously validate against.",
          stage: {
            boxes: [
              { id: "explore", label: "Explore", tone: "green" },
              { id: "plan", label: "Plan", tone: "green" },
              { id: "code", label: "Code", sub: "works through the list", tone: "violet", badge: "\u2713" },
              { id: "commit", label: "Commit", tone: "orange" }
            ],
            arrows: "auto",
            activeArrows: [["code", "commit"]],
            active: ["code"],
            tags: [{ on: "code", text: "approved", hot: true }],
            note: "If Claude keeps hitting the same issue, ask it to save the fix to CLAUDE.md."
          },
          model: { row: 3 }
        },
        {
          kind: "Step 4",
          title: "Commit",
          body: [
            "Once you have tested the changes yourself and are happy, it is time to push your code.",
            "Before you commit, run a subagent code reviewer. A subagent gets a fresh pair of eyes, without the bias the main agent picked up during the session."
          ],
          callout: {
            label: "Rule of thumb",
            tone: "rule",
            text: "Then get Claude to generate a commit message in your style. Rinse and repeat."
          },
          stage: {
            boxes: [
              { id: "explore", label: "Explore", tone: "green" },
              { id: "plan", label: "Plan", tone: "green" },
              { id: "code", label: "Code", tone: "violet" },
              { id: "commit", label: "Commit", sub: "reviewed, then pushed", tone: "orange", badge: "\u2713" }
            ],
            arrows: "auto",
            active: ["commit"],
            tags: [{ on: "commit", text: "subagent review", hot: true }],
            note: "Then start the next feature: the loop runs again."
          },
          model: { row: 4 }
        }
      ]
    });

    VZ.mountAfter(prose, /explore and plan/i, viz, { fallbackTop: true });
  });
})();
