# Creating a subagent

Source: https://anthropic-partners.skilljar.com/path/claude-architect/introduction-to-subagents/450699

[Online video: Creating a subagent](https://www.youtube-nocookie.com/embed/arD6qEWa2Xc)

Claude Code comes with built-in subagents, but you can also create your
own. Custom subagents specialize in specific tasks -- like reviewing code,
writing tests, or checking documentation. They are defined as markdown
files with YAML frontmatter that tell Claude when to use the subagent and
how the subagent should behave.

## Creating a Subagent

The easiest way to create a subagent is to ask Claude to write it for you. Describe the subagent you want and where to save it, and Claude writes the file. The video and the first three screenshots in this lesson show the `/agents` wizard, which was removed in Claude Code v2.1.198. The subagent file and its fields are unchanged, so you still choose a scope, tools, a model, and a color. Include those choices in your request.

First, choose the scope of your subagent. A file in `.claude/agents/` is project-level, and a file in `~/.claude/agents/` is user-level:

- **Project-level** -- available only in the current project
- **User-level** -- shared across all projects on your machine

Next, you can choose how to create it. You can write the configuration manually, but the recommended approach is to let Claude generate it for you. Just describe what you want the subagent to do, and Claude will produce a name, description, and system prompt based on your input.

![The /agents create-new-agent flow in Claude Code, with "Generate with Claude (recommended)" and "Manual configuration" as creation methods](assets/a82911f1b12df018d76a39f0b345bbfc036fd606e14b9483bedcaa0728bad8eb.png)

## Customizing Tools

During creation, you get the chance to customize which tools the subagent can access. The tool categories include:

- Read-only tools
- Edit tools
- Execution tools
- MCP tools
- Other tools

![The "Select tools" step of agent creation, with checkboxes for All tools, Read-only tools, Edit tools, Execution tools, MCP tools, and Other tools](assets/f9660a7b9f4877a691c9b1ebc6c941bc05ab26915887b78c170e02608d9ed0c5.png)

Think about what your subagent actually needs. A code reviewer probably does not need edit tools -- it should read and analyze code, not change it. However, you might want to keep execution tools enabled so it can more easily identify pending changes.

## Choosing a Model and Color

After configuring tools, you select which Claude model powers the subagent. Your options include:

- **Haiku** -- best for fast, lightweight tasks
- **Sonnet** -- a good middle ground between speed and depth
- **Opus** -- best for complex analysis
- **Inherit** -- uses whatever model your main conversation is running

Finally, you pick a color. This shows up in the UI so you can quickly tell which subagent is active. It is a small touch, but it helps when you have multiple subagents running.

![The "Choose background color" step of agent creation, showing a list of colors and a preview of the code-quality-reviewer name highlighted in cyan](assets/7683fa4f41735f99fdbe5f735f7d2e274aeef6157cf040b76f2e5e5ce7e36e0d.png)

## The Config File

Once creation is complete, the subagent config file is saved in the folder for the scope you chose (for a project-level subagent, typically `.claude/agents/your-agent-name.md`). Here is what a typical subagent config looks like:

```
---
name: code-quality-reviewer
description: Use this agent when you need to review recently written or modified code for quality, security, and best practice compliance.
tools: Bash, Glob, Grep, Read, WebFetch, WebSearch
model: sonnet
color: purple
---

You are an expert code reviewer specializing in quality assurance, security best practices, and
adherence to project standards. Your role is to thoroughly examine recently written or modified code
and identify issues that could impact reliability, security, maintainability, or performance.
```

Let's break down each field:

- **`name`** -- A unique identifier for the subagent. This is how you reference it, either by asking Claude directly or by typing `@agent-code-quality-reviewer` in your message.
- **`description`** -- Controls when Claude decides to use the subagent. This must be a single line (use escaped newline characters `\n` if you need breaks). You can include example conversations here to help Claude understand when delegation is appropriate.
- **`tools`** -- Lists which tools the subagent can access. Claude fills this in from your request, but you can edit the list here at any time.
- **`model`** -- Specifies which Claude model to use: an alias (`sonnet`, `opus`, `haiku`, or `fable`), a full model ID such as `claude-sonnet-5`, or `inherit`.
- **`color`** -- The UI color for identifying the subagent.

## System Prompts

The body of the markdown file (everything below the YAML frontmatter) is the system prompt. This is where you give the subagent its instructions: what it should focus on, how it should analyze things, and how it should report findings back to the main agent.

A well-written system prompt is the difference between a useful subagent and one that misses the point. Be specific about what the subagent should look for and how it should structure its output.

## Making Claude Use Your Subagent Automatically

If you want Claude to delegate tasks to the subagent without you explicitly asking, include the word **"proactively"** in the description field. For example:

```
description: Proactively suggest running this agent after major code changes...
```

You can also add example conversations to the description to help Claude understand specific scenarios where the subagent should be used. The more concrete your examples, the better Claude gets at knowing when to delegate.

## Testing Your Subagent

After creating your subagent, test it by making some code changes and asking Claude to review them. If the `agents` folder didn't exist when your session started, restart Claude Code first to load the new subagent.

![A code editor with a FastAPI project open and Claude Code in a side panel, asked to use the code-reviewer subagent to review recent changes](assets/85a257e79af4d77a19515d552f217afbeb33ff0438cc0924a0df31dcbb35c605.png)

If the subagent is not being used when you expect it to be, go back and check the description. Adding more specific examples and trigger scenarios helps Claude understand when to delegate work to your subagent.
