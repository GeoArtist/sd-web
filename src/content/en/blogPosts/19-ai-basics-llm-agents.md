---
id: 19
title: AI basics - LLM, chatbot, agent, harness, MCP and other key terms
seoTitle: "AI basics: LLM, agent, harness and MCP"
addDate: 2026-12-07
modifyDate: 2026-12-07
keywords:
    - artificial intelligence
    - ai
    - llm
    - ai agent
    - harness
    - mcp
    - acp
    - a2a
    - skills
    - hooks
    - plugins
    - agents.md
    - claude code
    - agi
    - second brain
    - guide
summary: "The first part of our guide for people just starting out with AI. We begin with the theory: how a model differs from a chatbot, a chatbot from an agent and an agent from a harness, and what tools, MCP, ACP, A2A, skills, hooks, plugins and similar terms mean."
seoDescription: "AI basics for beginners: how a model differs from a chatbot, a chatbot from an agent and an agent from a harness, and what MCP, ACP, A2A and skills mean."
thumbnail: /images/blog/thumbnails/ai-basics-llm-agents-thumbnail.jpg
thumbnailAlt: "AI robot surrounded by glowing cards with the terms LLM, model, agent, harness, skills, hooks, MCP and ACP, thumbnail"
---

**The vocabulary of artificial intelligence 🤖** is growing faster than anyone can learn it. Model, chatbot, agent, harness, MCP, skill, hook, plugin: articles and announcements use each of these words as if everyone already knew them.

This post opens our guide to the world of AI. We start with the basics: we explain the terms and show how they differ from one another. In later posts we will cover specific models and their providers, orchestration and much, much more.

---
![AI robot in the centre, surrounded by glowing cards with the terms LLM, Model, Agent, Harness, Skills, Hooks, MCP and ACP - illustration](/images/blog/images/19/ai-basics-hero.jpg "full")
________________________________________

### 🧠 The model, or LLM
An **LLM** (Large Language Model) is a program trained on an enormous amount of text. It does one thing: given some text, it predicts which fragment should come next. It repeats this until the whole answer is ready.

A few terms come up straight away:
- **Token** - a piece of text the model works on. It can be a whole word, part of a word or a single character. Input length, answer length and usually the price are all counted in tokens.
- **Context window** - everything the model sees at a given moment: the rules, your messages, its own answers and tool results. Its size is limited and measured in tokens.
- **Prompt** - the instruction or question you send. The **system prompt** is a set of rules added by the application's developer, which you usually do not see.
- **Training and inference** - training is the one-off, expensive process of teaching the model. Inference is every later use of it, that is, generating answers.
- **Knowledge cutoff** - the model only knows the world up to the day its training data was collected. About anything newer it knows only what you give it or what it finds with a tool.
- **Hallucination** - an answer that sounds confident but is made up: a function that does not exist, a wrong date, an invented source. That is why you should always check a model's output.
- **Provider and API** - the provider is the company that makes the model available, and the API is programmatic access to it, usually billed per token. We will devote a separate post to models and providers.

For the rest of this post, one thing is enough to remember: **the model itself does not run anything**. It cannot open a file, send an email or remember your previous conversation. It takes text in and gives text back. Everything that looks like “doing something” is done by the program around the model.


![first the sentence “The surveyor measures the parcel” split into seven tokens, then a context window bar divided into the system prompt, project instructions, tool and skill descriptions, conversation history, tool results and free space - for illustration only, the split and proportions are examples](/images/blog/images/19/ai-tokens-context-window.jpg "full invert")
________________________________________

### 💬 Chatbot and agent
A **chatbot** is an application for talking to a model: ChatGPT, Claude or Gemini in the browser. You ask a question and get an answer. If the answer is code or a set of instructions, you copy it, run it and check it yourself.

An **agent** goes a step further. Simon Willison puts it in one sentence: an agent is a model that **uses tools in a loop to achieve a goal**. It is given a task, such as “fix the error in the report”, and decides for itself what to do: it reads files, runs a command, looks at the result, makes a correction and tries again. It stops when the goal is achieved or when it needs your approval.

Anthropic divides such systems into two groups:
- **Workflow** - the steps are programmed in advance and the model carries them out one by one.
- **Agent** - the model chooses the next steps and tools itself.

The line between a chatbot and an agent is getting blurred, because chatbots can also search the web or run code. The difference lies in who is driving: in a chatbot you take the next step, in an agent the model does.

![comparison: in a chatbot the question goes to the model and the answer comes back as text to the user, who acts on it; in an agent the goal enters a loop inside the harness, where the model calls a tool, the result returns to the context and the loop repeats until the changes are ready, with a report - for illustration only](/images/blog/images/19/ai-chat-vs-agent-loop.jpg "full invert")
________________________________________

### 🛠️ The harness: the program around the model
Since the model only generates text, something has to turn that text into actions. That is the job of the **harness** (the word literally means the straps used to control a horse). It is a program that:
- runs the agent loop: sends the context to the model, receives the answer, executes the requested tool and returns the result,
- enforces **permissions**: asks for your approval before the agent deletes a file or runs a command,
- manages the context window: adds project instructions and, when the window fills up, summarizes the older part of the conversation.

![diagram of three layers: in the middle the LLM, which only predicts the next tokens, around it the harness with the context window, project instructions and permissions, and on the outside the application (chatbot, terminal, editor); on the right the extensions connected to the harness: tools, MCP servers, skills, hooks and subagents, several of which can be packed into a plugin - for illustration only](/images/blog/images/19/ai-layers-model-harness-app.jpg "full invert")

Claude Code is a good example. Its documentation puts it plainly: Claude Code is the harness and Claude is the model inside it. Anthropic offers the same harness to developers as the Claude Agent SDK. Other well-known harnesses are Codex CLI from OpenAI, Gemini CLI from Google, Cursor and GitHub Copilot.

The same model can behave noticeably differently in different harnesses, because each one assembles the context, describes the tools and runs the loop in its own way. So when you compare “AI for coding”, you are always comparing a pair: a model and a harness.

The harness reaches you through an **interface**:
- **CLI** - an application in the terminal, where you type commands as text.
- **IDE** - a code editor, such as VS Code, with the agent in a side panel.
- **Desktop application or browser** - the same thing, but in a window with buttons.

![the same agent in three interfaces: on the left a terminal (CLI) with a command, the agent's successive steps, a code change and a request for approval, in the middle a code editor (IDE) with a file tree, a highlighted change and an agent panel with Accept and Reject buttons, on the right a browser chatbot with a question and an answer - for illustration only, not a screenshot of a specific program](/images/blog/images/19/ai-interfaces-cli-ide-web.jpg "full")
________________________________________

### 🧩 Extensions: tools, skills, hooks, subagents, plugins
A harness can be extended. This is where most of the similar-sounding names appear. The main difference between extensions is **who decides when they run**.

- **Tool** - a function the model can “request”: reading a file, searching the web, running a command. The model writes what it wants and the harness does it. This mechanism is called **tool calling** or **function calling**.
- **MCP server** - a separate program that gives the agent ready-made tools from outside, such as access to a database, GitHub or QGIS. More about it in the section on protocols.
- **Skill** - a folder with a `SKILL.md` file: a description, step-by-step instructions and, optionally, scripts for one kind of task. At the start the model sees only the name and a short description of each skill. It loads the full instructions only when a task matches. The format was created by Anthropic, which published it in December 2025 as the open Agent Skills standard, also used by Codex and Cursor, among others.
- **Hook** - a command that the harness **always** runs on a specific event, without consulting the model. In Claude Code these include events before and after a tool is used, at the start of a session and after an answer is finished. Examples: formatting code after every edit, blocking dangerous commands, a notification when the agent is waiting for your decision.
- **Subagent** - a helper agent with its own clean context window. The main agent hands it a subtask, such as searching a large repository, and gets back only the result, not the whole process.
- **Slash command** - a shortcut you type yourself, e.g. `/review`, to run a ready-made prompt or a skill.
- **AGENTS.md** - a file in the repository with the project rules: how to run the tests, what the conventions are, what not to touch. The harness loads it at the start of a session. The format is supported by more than 20 tools, and its website cites over 60,000 open source projects that use it. Claude Code reads a similar file, `CLAUDE.md`.
- **Plugin** - a package that combines several extensions: skills, hooks, subagents and MCP servers. You install it with a single command from a **marketplace**, that is, a catalogue of plugins.

The easiest way to remember it: **a skill is knowledge the model reaches for when it sees fit. A hook is an automatic action that always runs. A plugin simply packs it all together.** Remember, too, that plugins and MCP servers run code with your permissions, so install them only from sources you trust.

![table: tool, MCP server, skill, hook, subagent, command, AGENTS.md and plugin - what they are, who decides when they are used (the model, the harness every time, or the user) and an example of each - summary based on documentation, as of 30 November 2026](/images/blog/images/19/ai-agent-extensions-table.jpg "full invert")
________________________________________

### 🔌 Protocols: MCP, ACP and A2A
A protocol is an agreement on how two programs should talk to each other. Thanks to it, one tool works with many agents without a separate integration for each. Three of them matter in the world of agents today:

- **MCP** (Model Context Protocol) - connects an agent to tools and data. Its creators compare it to a USB-C port: one standard connector instead of a separate cable for every device. An **MCP server** is a program that provides tools, such as access to a database, GitHub or QGIS. Anthropic published MCP in November 2024 and in December 2025 handed it over to the new Agentic AI Foundation, which operates under the Linux Foundation. MCP is supported by ChatGPT, Gemini, Cursor, VS Code and Microsoft Copilot, among others. We described a GIS example in our [overview of AI plugins for QGIS](/blog/11-ai-plugins-qgis): the QGIS MCP plugin lets an AI assistant control QGIS.
- **ACP** (Agent Client Protocol) - connects an agent to a code editor. Thanks to it, the same agent, such as Gemini CLI, Codex or Claude, works in Zed, in JetBrains IDEs and in Neovim. It was created by Zed in August 2025, and JetBrains joined its development in October 2025.
- **A2A** (Agent2Agent) - connects two agents, including agents from different companies, so that they can delegate tasks to each other. Google announced it in April 2025, and today it is developed by a group of companies under the Linux Foundation.

**A note on the abbreviation ACP.** In 2025 there was also IBM's Agent Communication Protocol, designed for agents to talk to one another. In August 2025 it was merged into A2A. When someone writes about ACP in the context of editors today, they mean the Agent Client Protocol.

**ACP and MCP: what is the difference?** Both protocols concern the agent, but they handle two different sides of its work:
- **ACP** handles the conversation between the editor and the agent: sessions, successive prompts (turns), live progress updates, requests for approval, reading and writing files, the terminal and the preview of changes (diff) in the editor.
- **MCP** gives the agent tools, resources and prompt templates (prompts) from external servers, in a client–server arrangement.

The protocols complement each other: when creating a session over ACP, the editor can give the agent a list of MCP servers to connect to. Where possible, ACP also uses the same data formats as MCP.

**Side note: is there an “MCP 2.0”?** No. Successive versions of the MCP specification are named after dates. The latest, from 28 July 2026, is according to its creators the most important change since remote MCP servers appeared. In simple terms:
- **No more sessions** - the server no longer has to remember the “conversation” with the client. Every request carries everything the server needs, so it is easier to run it in the cloud on many machines at once.
- **Asking about capabilities** - the client can first ask the server what it can do (but does not have to).
- **Extensions** - additional features, such as MCP Apps, now have a formal way of being added to the protocol.
- **Safer sign-in** - the rules for authorization, that is, checking who is connecting to the server and with what permissions, have been tightened.


![diagram: in the centre the agent (harness and model); on the left an editor connected to it through ACP, on the right another agent connected through A2A, at the bottom files, databases, QGIS, GitHub and services connected through MCP, and at the top a repository with AGENTS.md and skills, which the agent loads as files, without a protocol - for illustration only, as of 30 November 2026](/images/blog/images/19/ai-protocols-mcp-acp-a2a.jpg "full invert")
________________________________________

### 📚 Other terms worth knowing
- **Multimodality** - the model understands not only text but also images, and sometimes sound. You can show it a screenshot or a map and ask what is on it.
- **Reasoning model** (“thinking”) - a model that writes out its reasoning for itself before answering. It responds more slowly and uses more tokens, but copes better with tasks that take many steps.
- **Open and closed models** - the weights of an open model (open-weight) can be downloaded and run on your own computer. A closed model is available only through the provider's application or API. More about this in later posts.
- **Embedding and RAG** - an embedding turns text into numbers that describe its meaning, which makes it possible to search “by meaning” rather than by words. RAG (Retrieval-Augmented Generation) uses this to find matching fragments of your documents before answering and add them to the context.
- **Memory** - since the model itself remembers nothing, the harness saves important facts in files or a database and adds them to the context in later sessions.
- **Sandbox** - an isolated environment the agent cannot leave: it will not see your other files or the whole network.
- **Prompt injection** - instructions hidden in the data an agent reads, for example on a web page or in a document. The agent may take them for instructions from you. This is the main reason why permissions and sandboxes matter.
- **Human-in-the-loop** - a person approves the agent's important steps before they are carried out.
- **Orchestration** - several agents work on one task, and one of them divides up the work and collects the results.
- **Second brain** - a personal knowledge base, such as Markdown notes opened in Obsidian, which the agent reads and adds to on its own. In April 2026 Andrej Karpathy described the “LLM Wiki” pattern: you drop sources into a folder, and the model builds a linked wiki from them and keeps it up to date. The rules for working with such a wiki are kept in an `AGENTS.md` or `CLAUDE.md` file. Unlike in RAG, the model does not search raw documents for the answer from scratch every time, but uses knowledge it has already organized.
- **ANI, AGI and ASI** - three levels of artificial intelligence:
  - **ANI** (Artificial Narrow Intelligence) performs specific tasks, often faster and better than a human, but cannot cope outside them. It is the only kind of AI that exists today. IBM also includes large language models and chatbots in this group.
  - **AGI** (Artificial General Intelligence) would be able to learn and perform any intellectual task a human can.
  - **ASI** (Artificial Superintelligence) would surpass humans in every field.

AGI and ASI are only theoretical concepts for now, and whether and when they will be created remains disputed.
________________________________________

### 🧭 How it all fits together
Let's put these terms into a single scene. You open an editor and ask the agent to fix something in a project:
1. The harness loads the system prompt, the `AGENTS.md` file and the descriptions of the available tools and skills.
2. The model reads your task and decides to look through the code first. It requests the file-reading tool, and the harness runs it.
3. The task matches the description of one of the skills, so the model loads its full instructions.
4. The model changes a file. After the edit, a hook formats the code automatically.
5. The model checks data in an external system through an MCP server.
6. The finished changes and a short report come back to you for review.

The agent works in the editor thanks to ACP or the vendor's own editor extension, and the skills, hooks and MCP server may have reached you together, in a single plugin.

![cheat sheet in four columns: the foundation (LLM, token, context window, prompt, hallucination, provider and API, ANI/AGI/ASI), how you use it (chatbot, agent, harness, CLI and IDE, workflow, second brain), extensions (tool, MCP server, skill, hook, subagent, AGENTS.md, plugin), and protocols and security (MCP, ACP, A2A, permissions, sandbox, prompt injection)](/images/blog/images/19/ai-glossary-cheatsheet.jpg "full invert")
________________________________________

### Summary 🎯
- **The model (LLM)** predicts text; by itself it does not run anything or remember anything beyond the context window.
- **A chatbot** answers, while **an agent** acts: it uses tools in a loop until it reaches the goal.
- **The harness** is the program around the model that executes tools, enforces permissions and manages the context. The same model may behave differently in another harness.
- **A skill** is launched by the model when the model decides that the skill fits the task. **A hook** is always launched by the harness. **A plugin** packs extensions together.
- **MCP** connects an agent to tools, **ACP** to an editor, and **A2A** to another agent.

In the next post we will get down to specifics: which models are available today, who provides them and how they differ.
________________________________________

### 📚 Sources
- Definition of an agent: [Simon Willison, “I think ‘agent’ may finally have a widely enough agreed upon definition”](https://simonwillison.net/2025/Sep/18/agents/) (18 September 2025) and [Anthropic, “Building effective agents”](https://www.anthropic.com/engineering/building-effective-agents) (19 December 2024, the distinction between workflows and agents).
- Harness: [Anthropic, “Effective harnesses for long-running agents”](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) and the Claude Code documentation.
- Extensions in Claude Code: [hooks](https://code.claude.com/docs/en/hooks-guide), [plugins and marketplaces](https://code.claude.com/docs/en/plugins).
- Skills: [Agent Skills specification](https://agentskills.io/specification).
- AGENTS.md: [agents.md](https://agents.md/).
- MCP: [modelcontextprotocol.io](https://modelcontextprotocol.io/docs/getting-started/intro), [the Linux Foundation's announcement of the Agentic AI Foundation](https://www.prnewswire.com/news-releases/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation-aaif-anchored-by-new-project-contributions-including-model-context-protocol-mcp-goose-and-agentsmd-302636897.html) (9 December 2025), plus the [post on the 2026-07-28 specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/) and the [changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog).
- ACP: [JetBrains × Zed, “Open Interoperability for AI Coding Agents in Your IDE”](https://blog.jetbrains.com/ai/2025/10/jetbrains-zed-open-interoperability-for-ai-coding-agents-in-your-ide/), [Zed, “ACP Brings JetBrains on Board”](https://zed.dev/blog/jetbrains-on-acp) and the protocol documentation: [introduction](https://agentclientprotocol.com/overview/introduction), [overview of methods](https://agentclientprotocol.com/protocol/overview) and [setting up a session with MCP servers](https://agentclientprotocol.com/protocol/session-setup).
- ANI, AGI and ASI: [IBM, “Types of Artificial Intelligence”](https://www.ibm.com/think/topics/artificial-intelligence-types) and [IBM, “What is superalignment?”](https://www.ibm.com/think/topics/superalignment).
- Second brain: [Andrej Karpathy, “LLM Wiki”](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).
- A2A: [Agent2Agent on Wikipedia](https://en.wikipedia.org/wiki/Agent2Agent) and [LF AI & Data, “ACP Joins Forces with A2A”](https://lfaidata.foundation/communityblog/2025/08/29/acp-joins-forces-with-a2a-under-the-linux-foundations-lf-ai-data/) (29 August 2025, the merger with IBM's Agent Communication Protocol).
- All figures are illustrative diagrams and overviews prepared by Soft-Data. Facts as of 30 November 2026.
