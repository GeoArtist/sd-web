---
id: 21
title: Context and memory in AI models - context window, cache, /compact, /clear and handoff
seoTitle: "Context window and memory in AI models"
addDate: 2026-12-20
modifyDate: 2026-12-20
keywords:
    - artificial intelligence
    - ai
    - llm
    - context window
    - context
    - memory
    - prompt caching
    - cache
    - claude
    - claude code
    - compact
    - handoff
    - tokens
    - ai costs
    - guide
summary: "The next part of our guide to the world of AI: what context is, what it consists of, how much it costs and how to manage it. Using Claude Code as an example, we explain the cache, /compact, /clear, handoff and persistent memory, and list the situations in which the model loads everything from scratch."
seoDescription: "What the context of an AI model is, how much it costs and how to manage it. With Claude Code as an example: cache, /compact, /clear, handoff and memory."
thumbnail: /images/blog/thumbnails/ai-context-memory-thumbnail.jpg
thumbnailAlt: "robot at a laptop surrounded by cards: context window, cache, persistent memory and the commands /compact, /clear, /rewind, handoff, thumbnail"
---

**An AI model does not remember your conversation 🧠.** It only seems to, because with every question it receives the whole conversation from the beginning. What the model “knows” at a given moment is called the context. Its size determines the quality of the answers, the cost of every question and how quickly you use up your subscription limit.

In the [first part of the guide](/blog/19-ai-basics-llm-agents) we explained the terms token, context window, agent and skill. In the [second](/blog/20-ai-models-providers) we compared models and their prices. Now we look inside a conversation: what the context consists of, how much it costs, how the cache works, when the model loads everything from scratch and how to manage the context so that you pay less and still get equally reliable answers. Our examples use Claude and Claude Code, because it is one of the most popular tools of this kind today. Everything is as of 20 December 2026.

---
![illustration: a robot at a laptop, surrounded by the cards Context window, Cache and Persistent memory and the commands /compact, /clear, /rewind and handoff](/images/blog/images/21/ai-context-memory-hero.jpg "full")
________________________________________

### 🧠 The model remembers nothing. It is the context that remembers
A language model has two kinds of “knowledge”:
- **Weights** - what it learned during training. They do not change while you are talking to it.
- **Context** - everything it receives in the current request: instructions, your messages, its own earlier answers, file contents and tool results.

The model stores nothing between requests. The Claude Code documentation puts it plainly: the model remembers nothing from one request to the next, so Claude Code sends the full context every time. Your tenth message goes to the model together with the previous nine, all the answers and every file read along the way.

In practice, then, the context is the model's **working memory**. If something is not in it, the model does not know it. And whatever is in it costs you with every question.

![illustration: four layers of an AI model's memory - the model weights with knowledge from training, the context window as working memory, the cache as short-term memory for 5 minutes or an hour, and the persistent memory files CLAUDE.md, MEMORY.md and handoff - for illustration only](/images/blog/images/21/ai-memory-layers.jpg "full invert")
________________________________________

### 📏 How big is the context window?
The context window is the maximum number of tokens a model can take in a single request, including the answer. A token is a piece of text, usually a fragment of a word.
- **Claude** (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5) - 1 million tokens, with an answer of up to 128,000 tokens. A million tokens is about 555,000 words.
- **GPT-6.x** (OpenAI) - 1.05 million tokens. **Gemini 4** (Google) - 1 million. **DeepSeek** - 1 million. **Grok 4.7** - 500,000.
- **Local models** - it depends on the graphics card's memory. By default, Ollama sets 4000 tokens for a card with less than 24 GB, 32,000 for 24-48 GB and 256,000 from 48 GB.

A large window does not mean it is worth filling. Anthropic describes a phenomenon called **context rot**: the more tokens in the context, the worse the model is at finding and using information. A key remark lost among hundreds of thousands of tokens of logs may simply be overlooked.

There is a difference in price too. For Fable 5.2, Opus 5.5 and Sonnet 5.5 the whole million tokens costs the same per token. The exception is Haiku 5.5: a request longer than 100,000 tokens costs $0.50 per million input tokens instead of $0.10.
________________________________________

### 🧩 What the context consists of (using Claude Code as an example)
Before you type your first word, the window is already partly full. At the start Claude Code loads:
- **System prompt** - the basic rules of operation and descriptions of the built-in tools.
- **Project instructions** - the `CLAUDE.md` file from your home directory and from the project directory. `CLAUDE.md` files from subfolders are loaded only when Claude reads files from those folders.
- **Auto memory** - the first 200 lines (or 25 KB) of the `MEMORY.md` file, with notes Claude wrote on its own in earlier sessions.
- **MCP servers** - by default only the tool names. Claude loads the full descriptions when it needs a tool (this is called tool search).
- **Skills** - only the name and a short description of each skill (1536 characters at most). The full instructions enter the context only once the skill is used, and stay there until the end of the conversation.
- **Information about the environment** - the working directory, the system, the state of the git repository.

As the work goes on, this is joined by your messages, the model's answers, the files it has read, the results of commands and searches, and summaries from subagents. This part grows fastest: a single large log or file can take up more than everything loaded at the start.

So only names and descriptions go into the window at the start, and the full content only on demand. Thanks to this you can have dozens of skills and several MCP servers installed, and they take up little space at the start.

The **`/context`** command shows how full the window currently is: a coloured grid broken down by category, with hints about what takes up the most space.

![diagram of the context window in Claude Code: at the start the system prompt, CLAUDE.md, the auto memory (MEMORY.md), MCP tool names and skill descriptions, during work the messages, answers, files read, tool results and subagent summaries, and alongside them the items loaded on demand: full descriptions of MCP tools, skill contents and CLAUDE.md from subfolders - for illustration only, the proportions are examples](/images/blog/images/21/ai-context-composition.jpg "full invert")
________________________________________

### 💸 Context costs money: tokens, prices and limits
Since the whole conversation is sent with every question, each question is more expensive than the last. The Claude Code documentation puts it this way: a one-sentence question in a session that has been open since the morning counts against your limit as the whole conversation.

An example for Claude Opus 5.5 (API pricing: $4 per million input tokens, $20 per million output tokens):
- The conversation has grown to 200,000 tokens. You ask a short question.
- Without the cache you pay for 200,000 input tokens, that is $0.80, plus the answer.
- With the cache, the same 200,000 tokens read from the cache cost $0.04 ($0.20 per million).

On a subscription (Pro, Max, Ultra) you do not pay for tokens, but **two limits** apply: a session limit, which renews every 5 hours from your first message, and weekly limits. Anthropic writes that usage depends on the length and complexity of conversations, the features used, the model and the effort level, and that longer conversations in which automatic context management is at work use up more of the limit. The larger the context, the sooner you hit the limit.
________________________________________

### ⚡ The cache: short-term memory
Prompt caching is a mechanism on the provider's side that makes sending the whole conversation over and over less expensive than the calculation above suggests.

**How it works.** The server remembers the processed beginning of the request (the prefix): first the tool definitions, then the system prompt, then the messages. When the next request starts in exactly the same way, that part is read from the cache, and the model processes only the new fragment at the end from scratch. The match must be exact: changing anything near the beginning means that everything after it is computed again.

**How much it costs** (Claude API pricing):
- **Writing to the cache** - 1.25 times the input price for a 5-minute cache and 2 times for a one-hour cache.
- **Reading from the cache** - 0.1 of the input price for most models. For Opus 5.5 and Sonnet 5.5 it is 0.05, and for Fable 5.2 only 0.025 of the input price.
- The cache works from a prefix of 512 tokens. It does not affect the price or speed of generating the answer.

**How long it lives.** 5 minutes by default, optionally an hour. Every cache hit renews this time at no extra charge, so as long as you keep working, the cache stays “warm”. After a longer break it expires, and with the next question you pay for the whole conversation again, as a new write.

**In Claude Code** the cache works automatically:
- on a subscription, within the plan limit, the main conversation has a one-hour cache and subagents have a 5-minute one,
- with an API key, through the cloud (Bedrock, Google Cloud) or once you have exceeded the plan limit and are paying for extra usage - 5 minutes,
- you can set the time yourself (`promptCacheTtl`),
- the **`/usage`** command shows a `Prompt cache (main)` line: the hit rate, the number of misses and whether the cache is still warm; in the VS Code extension a clock icon counts down to expiry.

Remember: the cache lowers the price but **does not reduce the context**. Tokens read from the cache still take up space in the window and are still subject to context rot. The cache is also isolated: different organizations never share a cache, and in the Claude API each workspace has its own cache as well.

![diagram of four successive requests in a conversation: each contains the previous one plus a new exchange at the end; in the second and third requests the earlier part is read from the cache and only the new part is processed from scratch; in the fourth, a change of model means that the whole request is processed and written again - for illustration only](/images/blog/images/21/ai-prompt-cache-requests.jpg "full invert")
________________________________________

### 🔄 When is everything loaded from scratch, and when from the cache?
This is the most important part of the post if you want to save money. The situations listed below are described in the Claude Code documentation (as of 20 December 2026).

**Loaded from scratch, so the next request costs the full price:**
- **Changing the model** (**`/model`**). Each model has its own cache, so the next request processes the whole conversation without any hits, even though its content has not changed. The same happens when a skill or command has a different model assigned to it, and with the `opusplan` setting every time you enter or leave plan mode.
- **Changing the effort level** (**`/effort`**) on most models. The exception: with an API key or on a subscription, the cache is kept for Fable 5.1 and newer, Opus 5.5, Sonnet 5.5 and Haiku 5.5. On Bedrock and Google Cloud, this requires Claude Code 2.1.347 or later.
- **Turning fast mode on or off.** Fast and standard mode have separate caches.
- **Compaction** (**`/compact`** or automatic). The history is replaced with a summary, so the cache of the conversation and project instructions is rebuilt from scratch (but for a shorter history).
- **`/clear`** - a new conversation, a new context.
- **A break longer than the cache lifetime** (5 minutes or an hour). This also applies to resuming an old session with **`/resume`**.
- **Connecting or disconnecting an MCP server**, or blocking an entire tool, but only when tools are loaded at the start. With the default tool search, the cache is kept.
- **Removing old images** when there are too many in the conversation, and **updating Claude Code** (a new version usually changes the system prompt).
- **A different directory** - sessions in different folders have different prefixes and do not use each other's cache.

**Read from the cache, so cheaper:**
- the next message in the same conversation, before the cache expires,
- editing files in the project, including those Claude has already read,
- editing `CLAUDE.md` during a session (the change takes effect only after **`/clear`**, **`/compact`** or a restart),
- changing the permission mode and the output style,
- running a skill or command (they are added at the end of the conversation),
- **`/rewind`**, which takes the conversation back to an earlier point, and **`/recap`**, a summary of the session shown in the terminal (unlike **`/compact`**, it does not replace the history but is added at the end),
- a subagent - it has its own cache, and the main conversation's cache is left untouched.

The conclusion from the documentation: choose the model and effort level at the start of a session, not halfway through a task.

![summary in two columns: on the left the situations in which Claude Code loads the whole conversation from scratch (changing the model, changing the effort on older models, fast mode, compaction, /clear, a break longer than the cache lifetime, changing MCP servers without tool search, updating Claude Code), on the right the situations in which it uses the cache (the next message, editing files and CLAUDE.md, permission mode, skills and commands, /rewind, subagents) - for illustration only](/images/blog/images/21/ai-cache-reset-vs-reuse.jpg "full invert")
________________________________________

### 🧹 Managing the context: /context, /compact, /clear, /rewind
Claude Code has several commands for working with the context:
- **`/context`** - shows what is taking up the window.
- **`/compact`** - summarizes the conversation so far and replaces the history with the summary. You can add what the summary should focus on, e.g. **`/compact keep the decisions about the database structure`**. Permanent compaction rules can be saved in a “Compact instructions” section in `CLAUDE.md`.
- **Automatic compaction** - on models with a 1 million token window it starts by default at around 367,000 tokens (the threshold is set with **`/autocompact`**). After compaction the system prompt still applies. Claude Code reloads `CLAUDE.md`, rules and memory from disk, gives the model the paths of the five most recently changed files (not their contents) and restores the contents of the skills used.
- **`/clear`** (also **`/reset`**, **`/new`**) - clears the context and starts a new conversation. The previous one is saved and you can go back to it.
- **`/rewind`** - takes the conversation (and optionally the file changes) back to an earlier point. Better than compaction when you have gone down a blind alley: you return to a prefix that is already in the cache.
- **`/resume`** or **`claude -c`** - resumes an earlier conversation with its entire context.

Compaction is convenient, but it has drawbacks. The summary is written when the window is already full and the model is getting lost in too much information. Repeated compactions give you summaries of summaries, in which the details of decisions can become blurred. Compaction also costs money: it needs a separate request with the whole history. When the cache is warm, that request is cheap, but after a longer break (e.g. when resuming an old session) you pay for the whole history as if it were new data.
________________________________________

### 🤝 Handoff: passing on the context yourself
That is why at Soft-Data, instead of waiting for automatic compaction, we use our own solution: a pair of skills, **handoff** and **pickup**. It is a “document and clear” method:
1. **`/handoff`** - towards the end of a thread, while the model still remembers the conversation well, it saves a short file: the goal of the task, the decisions made and the reasons for them, the state of the work, the files changed, the next step and the blind alleys not worth going back to.
2. **`/clear`** - we clear the context.
3. **`/pickup`** - a new session reads only that one file, checks it against the actual state of the project (e.g. `git status`) and summarizes in three lines where to start.

Rules that work well:
- We run **`/handoff`** when the window is about 50-60% full, not at 90%. Earlier means more accurate.
- The file contains references (paths, links to tasks, commits), not copies of their contents. It stays short and does not drift away from the source.
- We never put passwords, tokens or personal data in it.
- **`/handoff`** describes the state of a single task. Lasting facts (preferences, design decisions) go into persistent memory.

The advantage over **`/compact`**: the summary is written deliberately, in one pass and earlier, and the new session starts with a clean window and only what is really needed.

**Our recommendation:** if you want to try this method yourself, start with [handoff-skill](https://github.com/simplybychris/handoff-skill). Its author is Krzysztof Bohaczyk. It is a ready-made skill for Claude Code under the MIT licence, with two commands: **`/handoff`** saves a note from the session (summary, decisions, state of the work, next step and what not to do), and **`/pickup`** in a new session reads only the latest note and checks it against the state of the project. To install it, you copy the skill and the two commands to the `~/.claude` directory, and they then work in every project.

![comparison of four methods: /compact summarizes the conversation in the same session, /clear starts with an empty window, /rewind takes the conversation back to an earlier point from the cache, and handoff with pickup saves a short file and starts a new session from that file alone; for each, when to use it and what happens to the cache - for illustration only](/images/blog/images/21/ai-compact-clear-rewind-handoff.jpg "full invert")
________________________________________

### 💾 Persistent memory: CLAUDE.md, auto memory and memory in the application
The context disappears after **`/clear`**. For the model to “remember” something between sessions, it has to be saved, and the harness will add it to the context at the next start.
- **`CLAUDE.md`** - instructions you write yourself: project rules, build commands, conventions. It is loaded at the start of every session, so every sentence costs you in every conversation. Anthropic recommends keeping the file under 200 lines and moving less frequently used instructions to skills.
- **Auto memory** - notes Claude writes on its own (e.g. about your preferences and corrections). It is tied to the repository and shared by all its worktrees. The first 200 lines or 25 KB of the `MEMORY.md` file are loaded at the start, and the detailed topic files only when they are needed. The **`/memory`** command lets you view it, edit it or turn it off.
- **Memory in the Claude application** - in chat, Claude remembers topics as you talk, separately for each project. It is on by default in the Free, Pro, Max and Ultra plans. In paid plans Claude can also search earlier conversations. Incognito chats go into neither the memory nor the history.

Persistent memory is still context: everything loaded from it takes up space in the window and costs money. So it is worth reviewing it from time to time and deleting outdated entries.
________________________________________

### ✅ Good practices: less context, equally reliable answers
Most of these tips come from the Claude Code documentation, and a few from our own practice:
- **One task, one conversation.** Use **`/clear`** between unrelated tasks.
- **Choose the model and effort at the start of the session.** Changing them along the way can clear the cache.
- **Work without long gaps.** After a break longer than the cache lifetime, you pay the full price for the next question. If you are coming back to a large session after a few hours, it is sometimes cheaper to do a handoff and start afresh.
- **Compact at natural breaks,** with an instruction on what to keep, rather than waiting for it to happen automatically halfway through a task.
- **Delegate large searches to subagents.** A subagent has its own clean window, and only the result comes back to the main conversation. For simple subtasks a cheaper model is enough.
- **Read fragments, not whole files.** Point to the file and lines, or ask for a specific function to be found, instead of pasting in a whole log.
- **Turn off MCP servers you do not use** (**`/mcp`**) and keep `CLAUDE.md` short. Move detailed instructions to skills, which are loaded only on demand.
- **Less, but enough.** The model cannot guess facts that are not in the context. Give it what the task needs (the file, requirements, constraints) and leave out the rest. When an answer is based on a file or documentation, ask it to point to the source.
- **Check the counters:** **`/context`** (what is taking up the window) and **`/usage`** (cost, limits and cache effectiveness).
________________________________________

### Summary 🎯
- **The context is the model's working memory.** The model remembers nothing between requests, so with every question it receives the whole conversation again.
- **A larger context means a higher cost and a limit that runs out sooner,** and in very long conversations also poorer answers (context rot).
- **The cache makes the repeated part 10 to 40 times cheaper,** but it lives for only 5 minutes or an hour and disappears when you change the model, compact, use **`/clear`** or take a longer break.
- **Manage the context deliberately:** **`/clear`** between tasks, **`/compact`** at breaks, **`/rewind`** after a blind alley, handoff before a new session.
- **Persistent memory** (`CLAUDE.md`, auto memory, memory in the application) is context too, so it is worth keeping it short and up to date.
________________________________________

### 📚 Sources
- Anthropic, API documentation: [context window](https://platform.claude.com/docs/en/build-with-claude/context-windows), [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [pricing](https://platform.claude.com/docs/en/about-claude/pricing).
- Anthropic, Claude Code documentation: [how Claude Code uses the cache](https://code.claude.com/docs/en/prompt-caching), [context window](https://code.claude.com/docs/en/context-window), [memory and CLAUDE.md](https://code.claude.com/docs/en/memory), [skills](https://code.claude.com/docs/en/skills), [MCP and tool search](https://code.claude.com/docs/en/mcp), [costs and saving tokens](https://code.claude.com/docs/en/costs), [commands](https://code.claude.com/docs/en/commands), [model and compaction configuration](https://code.claude.com/docs/en/model-config).
- Anthropic, help centre: [usage limits](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work), [memory and chat search](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context).
- Context windows of other models and Ollama's default settings: based on the sources of the [previous part of the guide](/blog/20-ai-models-providers) (as of 14 December 2026) and the [Ollama documentation](https://docs.ollama.com/context-length).
- handoff-skill: [https://github.com/simplybychris/handoff-skill](https://github.com/simplybychris/handoff-skill) - a skill for Claude Code with the **`/handoff`** and **`/pickup`** commands (MIT licence, author: Krzysztof Bohaczyk), which we recommend in the section on handoff.
- The handoff and pickup skills are Soft-Data's own solution. The main image and the illustrative diagrams were prepared by Soft-Data.
