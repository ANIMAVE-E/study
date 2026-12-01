# MCP

Source: https://anthropic-partners.skilljar.com/path/claude-architect/claude-code-101/469797

[Online video: MCP](https://www.youtube-nocookie.com/embed/kkBFmwkDzdo)


Model Context Protocol (MCP) is an open standard that lets Claude Code
connect to external tools and data sources. When you ask a question, Claude
automatically understands when it should use those tools to better handle
your query.

A lot of your context lives outside your codebase — in databases, productivity apps, or public repositories. MCP bridges that gap.

## What Can You Do With It?

First, it's important to understand the concept of "tools" in agentic AI. Tools give agents like Claude Code the ability to perform actions that help them complete tasks more effectively. This is different from typical AI, where you just get a text response back.

For example, if your team uses Linear for project management, you can add a Linear MCP server to bring in the details of your specific issues. If you need up-to-date documentation for a dependency, a docs MCP server like Context7 can provide that to Claude Code.

![Claude Code querying a Linear MCP server to retrieve issue details for a ticket](assets/9545fe7bf32af537692fdce0f7976beec41704e25cb7331717ba4e24a2f7cc3e.jpg)

![Claude Code using the Context7 MCP server to look up the latest shadcn/ui documentation](assets/512be14fb76997a5f69f3c1db90636b2e7a424390fb0e0e96685aecdb6aef0aa.jpg)

## Adding an MCP Server

You can add MCP servers with the `claude mcp add` command. There are two main types:

![Running claude mcp add to add an HTTP Linear MCP server from the terminal](assets/1ea8559fe4df7c8929b66903a721dfc8aa5bdcb3b7636be7106c20e03ed75e55.jpg)

- **HTTP servers** are for remote services. These are hosted by the service provider and connect over the network.
- **Stdio servers** are for local processes that run on your machine.

![Running claude mcp add to add a local stdio MCP server with a Python script](assets/87e84009c9b73b365b0bedcbd2cdaaf90f44bf1c674df0210105348f94f060d4.jpg)

You can manage your servers with `/mcp` inside a Claude Code session to see what's connected, check status, and disable servers you don't need.

![The /mcp command showing connected MCP servers and their status](assets/0c88203902f435dce76711f898a32263be12d2877c2c1b466d5fe24d0cef7eea.jpg)

## Scoping Servers

MCP servers can be scoped in three ways:

1. **Local** — only available in the current project, just for you.
2. **User** — available across all your projects.
3. **Project** — uses a `.mcp.json` file that you check into version control so anyone on the codebase gets the exact same servers automatically.

## Context Costs

MCP servers add their tool names and instructions to your context window, even when you're not actively using them. Each connected server takes some space, so run `/mcp` to see what's connected and disable anything you're not actively using.

![The /mcp server detail view with options to view tools, reconnect, or disable a server](assets/0b59a0ace894a2644b4929dc381f30f8d10b6c06d491940c14c8945de692fd26.jpg)

If a tool has a CLI equivalent (like `gh` for GitHub or `aws` for AWS), the CLI is more context-efficient because it doesn't add a listing for each tool.

You might also benefit from pairing an MCP server with a **Skill** that teaches Claude how to use the server's tools well. A Skill has a name and description loaded into context, and Claude only loads the full skill contents when it determines it needs to use it.

Tool search is on by default, so Claude Code keeps the full definition of each MCP tool out of your context until Claude needs it.

## Recap

MCP connects Claude Code to your external tools and data sources. Add servers with `claude mcp add`. Scope them to your project with `.mcp.json` so your team gets them automatically. And keep an eye on context usage by disabling servers you're not actively using.
