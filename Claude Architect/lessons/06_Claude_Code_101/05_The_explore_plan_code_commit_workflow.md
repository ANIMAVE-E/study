# The explore → plan → code → commit workflow

Source: https://anthropic-partners.skilljar.com/path/claude-architect/claude-code-101/469792

[Online video: The explore → plan → code → commit workflow](https://www.youtube-nocookie.com/embed/xJQuF02NAK8)


If you take one thing away from this course, let it be this workflow:
**Explore, Plan, Code, and Commit**. Without it, most people jump straight
to asking Claude to write code — which means more course-correcting later
on.

## Explore and Plan

The fastest way to handle these first two steps is with **Plan Mode**. In plan mode, Claude can't edit files. It reads files and runs shell commands to explore, gathering information about how it will tackle the implementation.

To enter plan mode, press `Shift + Tab` until the status bar shows `plan mode on`. Then write a prompt like:

![Claude Code status bar showing plan mode on with shift+tab to cycle](assets/9305469e9745ad6ecb6feda6473590ffc03af937f35719fe8b3810086191ebf9.jpg)

I need to add WebP conversion to our image upload pipeline. Figure out where in the pipeline it should happen, whether we need new dependencies, and how to approach it.

[Open in Claude Code](claude://code/new?q=I%20need%20to%20add%20WebP%20conversion%20to%20our%20image%20upload%20pipeline.%20Figure%20out%20where%20in%20the%20pipeline%20it%20should%20happen%2C%20whether%20we%20need%20new%20dependencies%2C%20and%20how%20to%20approach%20it.)

Claude will read relevant files, run some web searches, and give you a plan of action. Review it and decide if it meets your criteria. If not, ask it to revise specific areas.

![Claude Code presenting the plan with options to approve, revise areas, or ask questions](assets/8c9aa778ca4deab716094a243d80ef4788460504f215bc3e6f279adc36cab8ae.jpg)

This is the best place to course-correct because it's before any code is written. You can also run the explore subagent without being in plan mode if you just want a general summary of your codebase without intending to make changes afterward.

## Code

Once the plan looks good, select "approve" to accept it and let Claude work through the list items. Your permission mode determines how Claude proceeds: it can ask you at each step, auto-accept file edits, or run in auto mode with a background safety check screening most actions.

Claude will do its best to troubleshoot before considering the plan "finished," but at times you'll need to step in. This is the benefit of working with Plan Mode — after execution, you also have the context of how you got to the results, which helps guide Claude's next decisions.

A few tips to make the coding phase smoother:

- **Define a success criteria.** For Claude to be confident in its results, it needs to be clear on what "correct" looks like. Make this explicit when writing your plan.
- **Add tools.** Tools that help Claude complete its goals remove a lot of back and forth. For example, if you're building web UIs, install the Claude in Chrome extension so Claude Code can control a browser tab and test the UI directly.

  ![The Claude in Chrome extension page in the Chrome Web Store](assets/bf3b9eb343e3a61fbd3b6a12ad8f99f1ca989cc945977f386cc92771c4c516ff.jpg)
- **Include a test suite.** Give Claude a test suite it can continuously validate against. Claude can even write tests for you. Before handing this off, make sure the tests are a reliable source of truth to avoid false positives.

**Quick tip:** If you find Claude keeps running into the same issues, ask it to save the solution to its CLAUDE.md file.

## Commit

Once you've tested the changes yourself and are happy with the results, it's time to push your code. Before you commit, run a **subagent code reviewer** to look at your work. A subagent gets a fresh pair of eyes on the codebase — it doesn't carry the bias the main agent might have from the session.

![A code-reviewer subagent running in Claude Code, reading files and reviewing recent changes](assets/71eb4af72cb615f1a63b92a46be9b1a37518b35ea2592b1a12e0b8525b929ad5.jpg)

Then get Claude to generate a commit message in your style. Rinse and repeat.

## Recap

To be effective with Claude Code, follow the Explore, Plan, Code, and Commit workflow:

- **Explore** gives Claude the relevant context it needs for your project.
- **Plan** creates a plan of action that Claude uses to measure success.
- **Code** is the back and forth between you and Claude before settling on the final outcome.
- **Commit** helps you review and push your code so you can start on your next feature.
