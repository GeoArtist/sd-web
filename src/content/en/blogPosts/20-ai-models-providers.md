---
id: 20
title: AI models and their providers - Claude, GPT, Gemini, Chinese, local and decision models
seoTitle: "AI models and their providers - an overview"
addDate: 2026-12-14
modifyDate: 2026-12-14
keywords:
    - artificial intelligence
    - ai
    - llm
    - ai models
    - anthropic
    - claude
    - openai
    - chatgpt
    - gemini
    - deepseek
    - qwen
    - kimi
    - minimax
    - mistral
    - local models
    - ollama
    - decision models
    - jev
    - benchmarks
    - guide
summary: "The second part of our guide to the world of AI: who makes artificial intelligence models today, which models they offer, how much they cost and how they do in the current rankings. Plus Chinese models, models you run locally and a new category: decision models."
seoDescription: "Who makes AI models, which models they offer, how much they cost and how they do in the rankings. Plus Chinese, local and the new decision models."
thumbnail: /images/blog/thumbnails/ai-models-providers-thumbnail.jpg
thumbnailAlt: "globe surrounded by cards with the names of AI providers: Anthropic, OpenAI, Google, DeepSeek, Qwen, Kimi and MiniMax, thumbnail"
---

**Artificial intelligence models 🤖** are multiplying practically by the day, and every provider names them in its own way: Fable, Astra, Carbon, Kimi, Qwen. It is easy to get lost, especially when you are new to the world of AI.

In the [first part of the guide](/blog/19-ai-basics-llm-agents) we explained terms such as model, token, context window and agent. Now we get down to specifics. We show who makes models today, what they offer and how much it all costs. We also describe Chinese models, models you run on your own computer and an entirely new category: decision models. All prices and results are as of 14 December 2026.

---
![illustration: a globe on a podium, surrounded by cards with the names of AI providers - Anthropic, OpenAI, Google, DeepSeek, Qwen, Kimi and MiniMax - and cards reading Local models and Decision models](/images/blog/images/20/ai-models-providers-hero.jpg "full")
________________________________________

### 🧭 Provider, model, application and API
Before we get to the names, let's clear up four terms that are often confused:
- **Provider** - the company that trains models and makes them available, such as Anthropic, OpenAI or Google.
- **Model** - a specific “engine”, such as Claude Opus 5.5 or GPT-6.2 Sol. A provider usually has several: from the most powerful and most expensive to a small, fast one.
- **Application** - a program for talking to the model: Claude, ChatGPT, Gemini. You pay a **subscription** and get a set usage limit.
- **API** - access for developers and tools. You pay for **tokens**: separately for the text you send (input) and for the text the model generates (output). Prices are given in dollars per million tokens.

Two more things are worth knowing. First, “thinking” (reasoning) is no longer a separate line of models. At all three of the largest providers it is a setting: you choose how much effort the model should put into the answer, and more effort means a longer wait and a higher cost. Second, models are divided into **closed** (available only through the provider's application or API) and **open** (open-weight), whose weights, that is, the trained parameters, can be downloaded and run on your own hardware.
________________________________________

### 🥇 The big three: Anthropic, OpenAI and Google
These three companies hold the top places in most rankings today. Each has a similar “ladder”: the most powerful model, an everyday flagship, a faster and cheaper one, and a small one.

#### Anthropic (Claude)
A San Francisco company founded in 2021 by former OpenAI employees. Known for its emphasis on model safety, for the Claude Code tool and for the MCP protocol, which we described in the previous part.
- **Claude Fable 5.2** (9 November 2026) - the most powerful, for demanding reasoning and long tasks. $8 per million input tokens and $40 for output.
- **Claude Opus 5.5** - the model Anthropic recommends starting with for most work. $4/20.
- **Claude Sonnet 5.5** - faster, $2/10. **Claude Haiku 5.5** - the smallest, from $0.10/0.50.
- There is also **Claude Mythos 5.2**: the same model as Fable, but available only to verified organizations, for example those working in cybersecurity, and to researchers in biology and the life sciences.
- Application: a free plan, Pro ($20 a month), Max ($100) and Ultra ($200).
- Claude models return only text. Anthropic does not have its own model for generating images, video or sound. Claude models can, however, produce vector graphics (SVG), a chart or a simple interface in code, or call an external generator, for example through an MCP server.

![screenshot of the Claude documentation: the Latest models table with four models - Claude Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 - their prices per million tokens, a context window of 1M tokens and a maximum answer length of 128K tokens](/images/blog/images/20/claude-models-overview-screenshot.jpg "full")

#### OpenAI (GPT, ChatGPT)
A company founded in 2015, also from San Francisco. It was OpenAI that released ChatGPT in November 2022 and set off the current AI boom. Model names consist of a version number and a word for the tier: Astra, Sol, Terra, Luna.
- **GPT-6.3 Astra** (11 December 2026) - the most powerful, $8/40. It replaced GPT-6.2 Astra, which was less than a month old.
- **GPT-6.2 Sol** - for everyday work, $2/10.
- **GPT-6.1 Terra** - fast and cheaper, $1/5. **GPT-6 Luna** - the smallest, $0.10/0.50.
- In Poland the ChatGPT application is priced in zloty: a free plan, Go (PLN 34.99 a month), Plus (PLN 99.99) and Pro (from PLN 439, with three levels of limits).
- Images are generated by GPT-Image-2.6, and voice conversations are handled by GPT-Live. OpenAI no longer offers a video model: Sora 2 and its API were shut down on 24 September 2026.

![screenshot of the OpenAI documentation: four cards of flagship models - GPT-6.3 Astra, GPT-6.2 Sol, GPT-6.1 Terra and GPT-6 Luna - with reasoning levels from low to max and input and output prices per million tokens](/images/blog/images/20/openai-models-overview-screenshot.jpg "full")

#### Google (Gemini)
The models are developed by Google DeepMind, previously known for AlphaGo and AlphaFold. Gemini 4 models are named after chemical elements and accept text, images, sound, video and documents as input.
- **Gemini 4 Carbon** (10 November 2026) - the strongest at reasoning, $4/20.
- **Gemini 4 Neon** - $3/15. **Gemini 4 Hydrogen** - fast, $1.50/7.50.
- For simple, high-volume tasks there is still the older **Gemini 3.5 Flash-Lite** ($0.30/2.50).
- Google is the only one of the three to offer a free API tier for some of its models.
- In Poland the Gemini application is priced in zloty: a free plan, Google AI Plus (PLN 23.99 a month), AI Pro (PLN 97.99) and AI Ultra (from PLN 469.99).
- Google also has the widest family of multimedia models: Nano Banana (images), Gemini Omni Flash (video with sound) and Lyria (music).

![screenshot of the Google AI Studio documentation: cards for the Gemini 4 Carbon, Gemini 4 Neon and Gemini 4 Hydrogen models with a context window of 1M tokens and a list of supported inputs: text, image, audio, video, documents](/images/blog/images/20/gemini-models-overview-screenshot.jpg "full")

![screenshot of the Polish Gemini subscriptions page: a free plan, Google AI Plus for PLN 23.99 a month with Gemini 4 Hydrogen, Google AI Pro for PLN 97.99 with Gemini 4 Neon and Google AI Ultra from PLN 469.99 with Gemini 4 Carbon](/images/blog/images/20/gemini-subscriptions-pln-screenshot.jpg "full")

#### All three in one table
Below is the same data in one table. The division into tiers is ours: the providers themselves do not line up their models this way.

![table: Anthropic, OpenAI and Google models at four tiers (most powerful, everyday flagship, fast and cheaper, small) with API prices in USD per million tokens, context windows and prices of paid application plans - overview, as of 14 December 2026](/images/blog/images/20/ai-big-three-models-prices-table.jpg "full invert")
________________________________________

### 🌍 Other providers from the USA and Europe
- **Meta** - in 2026 the Llama family was replaced by the **Muse** models. The API offers Muse Wonder ($4/20), Muse Spark ($1.25/4.25) and the small Muse Ember 1.1 ($0.07/0.35). Meta also publishes open weights: the large Muse Spark Open under its own licence and the small Muse Glimmer (30 billion parameters, Apache 2.0). The Meta AI assistant works in WhatsApp, Instagram and Messenger.
- **xAI** - the creator of **Grok**, part of SpaceX since February 2026. The flagship Grok 4.7 costs $2/6, and the price doubles for very long requests. Grok is built into the X platform.
- **Mistral AI** - the most important European provider, based in Paris. The flagship **Mistral Large 4** costs $0.70/2.10 and has open weights. The small Mistral Small 4 ($0.15/0.60) is under the Apache 2.0 licence. The company emphasizes its European infrastructure and jurisdiction.
- **Microsoft** - alongside its partners' models it develops its own **MAI** family (including MAI-Thinking-1, in a preview version) and the small open **Phi** models under the MIT licence.
- **Amazon** - on 1 December 2026 it released **Ergo**, a large open-weight model geared towards coding. The older, closed Nova family is available in the Amazon Bedrock service.
- **Black Forest Labs** - the German company behind the **FLUX** models for generating images and, since December 2026, video as well (FLUX 3.1 Video). It is an example of a provider that does not sell language models, only image and video generators.

![screenshot of the Grok documentation: a card for the Grok 4.7 model with a context window of 500k tokens and a price of $2 per million input tokens and $6 for output, with Voice API and Image and Video API cards below](/images/blog/images/20/grok-models-screenshot.jpg "full")
________________________________________

### 🐉 Chinese models: DeepSeek, Qwen, Kimi, MiniMax
Chinese providers stand out in two ways: their prices are low, and they publish the weights of many of their models.

- **DeepSeek** (Hangzhou) - known for very low prices. DeepSeek V4.1 Flash costs $0.15/0.60 off-peak and twice that at peak times. The weights are under the MIT licence, one of the most permissive.
- **Alibaba (Qwen)** - the flagship Qwen4 Max ($1.50/4.50) is closed, but the company also publishes open models. **Qwen4-35B**, under the Apache 2.0 licence, is now one of the most downloaded models for running locally.
- **Moonshot AI (Kimi)** - Kimi K3.1 Pro ($2/10) is currently the highest-rated open-weight model in the Artificial Analysis ranking. However, it has 2.8 trillion parameters, so it will not fit on a home computer. The Kimi application has a free plan and four paid ones: Plus ($19 a month), Pro ($39), Max ($99) and Ultra ($199).
- **MiniMax** (Shanghai) - MiniMax-M4, released on 3 December 2026, costs $0.80/3.10. The company also develops video, speech and music models.
- **Z.ai (formerly Zhipu)** - the GLM models, with the flagship GLM-5.4 at $1.40/4.40.
- ByteDance (Seed, the Doubao chatbot), Tencent (Hunyuan), Baidu (ERNIE) and StepFun also have their own models.

![screenshot of the DeepSeek documentation: the Models and Pricing table for deepseek-flash and deepseek-v4-pro with a 1M context window, features and prices per million tokens, listed separately for peak and off-peak hours](/images/blog/images/20/deepseek-pricing-screenshot.jpg "full")

![screenshot of the Kimi price list: K3 series models - kimi-k3.1-pro at $2 for input and $10 for output per million tokens, the highspeed version at $4 and $20, and kimi-k3 at $3 and $15](/images/blog/images/20/kimi-pricing-screenshot.jpg "full")

**What should you watch out for?**
- **Data.** DeepSeek's privacy policy states directly that personal data is processed and stored in China. Back in January 2025 the Italian data protection authority blocked DeepSeek, imposing an immediate limitation on the processing of Italian users' data. Alibaba, on the other hand, lets you choose a region in Frankfurt.
- **Censorship.** Chinese models must comply with local content regulations, so they will not answer questions on some political topics.
- **Licences.** “Open weights” does not always mean the same thing. MIT and Apache 2.0 allow unrestricted commercial use. Several large models (Kimi K3.1 Pro, as well as Mistral Large 4, Muse Spark Open and Amazon Ergo) have their own licences: use within a company is allowed, but anyone who sells such a model as a service and exceeds a certain revenue threshold needs a separate agreement.

If you want a Chinese model but do not want to send data to China, there are two ways: run an open-weight model locally or use it through a cloud provider in the USA or the EU.
________________________________________

### 💻 Cloud models and local models
Everything we have described so far works the “classic” way, in the cloud: the model runs on the provider's servers, and you connect to it through an application or API. A **local model** is a file with weights that you download and run on your own computer.

![table comparing a cloud model and a local model: where it runs, what it requires, cost, what happens to the data, working offline, quality and examples - overview, as of 14 December 2026](/images/blog/images/20/ai-cloud-vs-local-table.jpg "full invert")

**What does a cloud model require?** An account, an internet connection and usually payment (a subscription or a per-token fee). Your questions and files go to the provider's servers.

**What does a local model require?**
- **A program to run it.** The most popular are **Ollama** (open source, MIT licence) and **LM Studio** (free, with a convenient interface). Most programs of this kind have the llama.cpp engine under the hood.
- **Memory.** The model has to fit in the graphics card's memory (VRAM) or in RAM. Apple computers with M-series chips have unified memory, shared by the processor and the graphics processor, so they are well suited to this. Without a graphics card, a small model generates a few tokens per second instead of several dozen.
- **Quantization.** This is “compression” of the model: the weights are stored with lower precision, for example in 4 bits instead of 16. The file is about three times smaller, and quality drops only slightly. The most commonly used variant is Q4_K_M in the GGUF format.

![table: how much memory a local model needs - from models with 7-8 billion parameters (a file of about 5 GB, an 8 GB graphics card) through 26-32 billion (18-20 GB, a 24 GB card) to models of 500 billion and more, which require server hardware - overview](/images/blog/images/20/ai-local-models-hardware-table.jpg "full invert")

The models most often run locally today are Gemma 4 (Google), Qwen (Alibaba), gpt-oss (OpenAI, Apache 2.0 licence), the older Llama 3.1 and DeepSeek-R1, and the newer Muse Glimmer and Mistral Small 4.

![screenshot of the Ollama model library: a list with the models deepseek-v4.1-flash, glm-5.3, qwen4 and medgemma2, with vision, tools, thinking and cloud labels and a Local and Cloud filter](/images/blog/images/20/ollama-model-library-screenshot.jpg "full")

**Advantages of local models:** the data does not leave your computer, the model works without an internet connection, and you do not pay per token.

**Disadvantages:** the hardware costs money, and quality is clearly behind the leaders. In the Artificial Analysis ranking the best closed model has 65 points. The best open model in the class of up to 40 billion parameters (Qwen4-35B) has 25. Higher-rated open models are too large for home hardware.

One trap: some models in the Ollama library carry a **cloud** label. These models do not run on your computer but on servers, so your data leaves your computer. LM Studio also has paid cloud plans, although the program itself works without them.

![screenshot of Artificial Analysis: three charts for open-weight models - openness index, intelligence index (Kimi K3.1 Pro 47, Amazon Ergo 38, Tencent Hy4 35, Qwen4 35B 25) and number of parameters in billions (Kimi K3.1 Pro 2800, Qwen4 35B 35)](/images/blog/images/20/artificial-analysis-open-models-screenshot.jpg "full")
________________________________________

### 🎯 Decision models: Jev and others
A new kind of model appeared in autumn 2026. These models do not write text, they only **make small decisions**: they choose one of the given options, rate something on a scale or answer “true or false”. They attach a probability to every answer.

The first was **Jev** from TypeSafe AI, released in early access on 15 September 2026. Its creators call it a “System One” model, that is, a model for quick, intuitive judgements. An example: a message from a customer, “my payouts have been failing and my rent is due tomorrow”, and three questions. Which team should it go to? Is it urgent? How upset is the customer? The model answers all of them at once, e.g. “billing team, 91%”. The program itself decides what to do with the answer, and when confidence is low it passes the case to a human.

![screenshot of the TypeSafe documentation: a diagram of how the Jev model works - data and questions go to the model in a single request, and it returns typed answers with probabilities - and a table of the question types Choice, Score, Noul and Box](/images/blog/images/20/typesafe-jev-docs-screenshot.jpg "full")

How does this differ from an ordinary LLM?
- **The answer has a predefined shape**, so the program does not have to “understand” or correct it.
- **It is fast and cheap.** Jev costs $0.042 per million input tokens, and output is not charged at all. The answer arrives in a fraction of a second.
- **The model will not write an email or code.** It is suited to classification, routing requests, scoring and verification.

The competition reacted quickly. **OpenAI** announced its **Decisions API** on 29 September and made it available to everyone on 22 October. It is not a separate model but the smallest one, GPT-6 Luna, in a special mode, at $0.10 per million input tokens. Others that already have their own decision models include Liquid AI (d1.3-ultra), Microsoft (Microsoft-Decision-1.1), Google (Gemini Decision 1) and Perplexity (Decider).

The independent Artificial Analysis Decision Index is led by GLiDE v1.3 from Fastino (79 points), ahead of SubQ Snap 1.3 from Subquadratic (77) and d1.3-ultra and Bison 31B (76 each). Jev 1.14 has 66 points, and GPT-6 Luna in decision mode has 60.

One caveat. The claims that Jev is “193 times faster and 444 times cheaper” than an LLM come from the maker and its own tests. TypeSafe itself admits that this is the upper limit of the possible gains and that the model is at an early stage.

![screenshot of the Artificial Analysis Decision Index: an example customer request for which a decision model returns probabilities (Billing team 91%, urgent 96%), and below it a chart of results for 19 of 31 models, including GLiDE v1.3 79, SubQ Snap 1.3 77, d1.3-ultra 76, Bison 31B 76, Jev 1.14 66, Gemini Decision 1 66 and GPT-6 Luna Decisions 60](/images/blog/images/20/artificial-analysis-decision-index-screenshot.jpg "full")
________________________________________

### 📊 How do you compare models? The current rankings
There is no single table that will tell you which model is “the best”. Each ranking measures something different:
- **Artificial Analysis Intelligence Index** - combines nine tests (office work, coding, science, general knowledge) into one score from 0 to 100. It also shows the cost and time of completing a task.
- **Arena** (formerly LMArena) - people get two anonymous answers and choose the better one. So it measures what people like, not correctness.
- **ARC-AGI-3** - simple games without instructions. It tests whether a model can learn a new rule on the spot.
- **GDPval-AA** - real office tasks from 44 occupations: documents, presentations, spreadsheets.
- **METR** - measures how long a task an agent can complete without help.

![screenshot of the Artificial Analysis ranking: Claude Fable 5.2 with a score of 65, GPT-6.3 Astra 64, Gemini 4 Neon 62, Gemini 4 Carbon 60, Claude Opus 5.5 59, followed by, among others, MiniMax-M4 and Kimi K3.1 Pro with 47 each, Qwen4 Max 43 and Grok 4.7 35, with columns for task cost and time](/images/blog/images/20/artificial-analysis-llm-leaderboard-screenshot.jpg "full")

The leaders vary from ranking to ranking. Claude Fable 5.2 leads the Artificial Analysis index, Gemini 4 Carbon leads the Arena text vote, and Claude Opus 5.5 leads the GDPval-AA office tasks, just ahead of the open Kimi K3.1 Pro.

![table: who leads which ranking - Artificial Analysis Intelligence Index, Arena text and WebDev, ARC-AGI-3, GDPval-AA and METR - with a description of what each ranking measures, the top results and the date - overview](/images/blog/images/20/ai-benchmarks-leaders-table.jpg "full invert")

Three things to keep in mind when reading such tables:
- **Benchmarks age.** SWE-bench Verified, for years the main coding test, is “saturated”: the best models now score over 95% on it, so it no longer tells them apart and Vals AI has moved it to its archive. The same goes for ARC-AGI-1, where more than ten models have exactly 98.5%.
- **Price matters too.** In the Artificial Analysis index, one task cost $26.54 on average for Claude Fable 5.2 and $1.01 for GPT-6.2 Sol, which has 57 points instead of 65.
- **Vendors' own results are not the same as independent measurements.** Always check who did the measuring.

![screenshot of the ARC-AGI-3 ranking from arcprize.org: a scatter plot of the score in per cent against the cost in dollars for GPT-6.2 Astra, Claude Fable 5.2, GPT-6.2 Sol, Gemini 4 Argon and other models](/images/blog/images/20/arc-agi-3-leaderboard-screenshot.jpg "full")
________________________________________

### 🗂️ Providers at a glance
Finally, all the providers of text models from this post in one table: flagship model, type of weights, API price and score in the Artificial Analysis index.

![map of AI model providers in three columns: USA (Anthropic, OpenAI, Google, Meta, xAI, Microsoft and Amazon), Europe (Mistral AI, Black Forest Labs) and China (DeepSeek, Alibaba, Moonshot AI, MiniMax, Z.ai), with boxes for local models and decision models in the middle - overview by Soft-Data](/images/blog/images/20/ai-providers-map.jpg "full")

![summary table: twelve providers (Anthropic, OpenAI, Google, Meta, xAI, Amazon, Mistral AI, Moonshot AI, MiniMax, Alibaba, Z.ai, DeepSeek) with country, flagship model, type of weights, API price per million tokens and score in the Artificial Analysis Intelligence Index - overview, as of 14 December 2026](/images/blog/images/20/ai-providers-summary-table.jpg "full invert")

**Where to start?** If you are just getting to know AI, a free plan in one of the applications is enough: Claude, ChatGPT or Gemini. For work with confidential data, consider a local model, bearing its limitations in mind. And if you are building automation that involves thousands of simple decisions, take a look at decision models.
________________________________________

### Summary 🎯
- **The big three** (Anthropic, OpenAI, Google) have a similar ladder of models: from the most powerful at $4-8 per million input tokens to a small one at $0.10-0.30.
- **Chinese models** (DeepSeek, Qwen, Kimi, MiniMax, GLM) are cheaper and often have open weights, but you need to check where the data goes and what licence the model has.
- **A local model** gives you privacy and works offline, but it needs a lot of memory and is clearly weaker than the leaders.
- **Decision models** (Jev, Decisions API) do not write text; they quickly and cheaply choose one of the options and report how confident they are.
- **Rankings** measure different things and have different leaders, so it is best to match the model to the task and the budget.

The next part of the guide is coming soon.
________________________________________

### 📚 Sources
- Anthropic: [models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [API pricing](https://platform.claude.com/docs/en/about-claude/pricing), [application plans](https://claude.com/pricing), [Claude Fable and Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2).
- OpenAI: [models](https://developers.openai.com/api/docs/models), [API pricing](https://developers.openai.com/api/docs/pricing), [ChatGPT pricing in Poland](https://chatgpt.com/pl-PL/pricing/), [ChatGPT Pro](https://help.openai.com/en/articles/9793128-what-is-chatgpt-pro), [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/), [Sora 2 shutdown](https://developers.openai.com/api/docs/guides/video-generation), [Decisions API](https://openai.com/index/decisions-api/).
- Google: [Gemini models](https://aistudio.google.com/docs/models), [API pricing](https://aistudio.google.com/docs/pricing), [Gemini subscriptions in Poland](https://gemini.google/subscriptions/), [Gemma](https://deepmind.google/models/gemma/).
- Others: [Meta Model API](https://dev.meta.ai/docs/pricing-rate-limits.md), [Muse Ember 1.1](https://research.meta.ai/blog/muse-ember-1-1) and [Muse Spark Open](https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B), [Grok](https://docs.grok.com/docs/models), [Mistral Large 4](https://mistral.ai/news/mistral-large-4/), [Microsoft MAI](https://microsoft.ai/news/microsoft-ignite-2026/), [Amazon Ergo](https://www.aboutamazon.com/news/aws/amazon-ergo), [FLUX](https://docs.bfl.ml/release-notes).
- Chinese models: [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing), [DeepSeek privacy policy](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html), [decision of the Italian Garante](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10097450), [Qwen pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing) and [Alibaba Cloud regions](https://www.alibabacloud.com/help/en/model-studio/regions/), [Qwen4-35B](https://huggingface.co/Qwen/Qwen4-35B-A3B), [Kimi API pricing](https://platform.kimi.ai/docs/pricing/chat), [Kimi application plans](https://www.kimi.ai/help/membership/membership-overview) and [Kimi K3.1 Pro licence](https://huggingface.co/moonshotai/Kimi-K3.1-Pro/blob/main/LICENSE), [MiniMax pricing](https://platform.minimax.io/docs/guides/pricing), [Z.ai pricing](https://docs.z.ai/guides/overview/pricing).
- Local models: [Ollama - FAQ](https://docs.ollama.com/faq) and [model library](https://ollama.com/library?sort=popular), [LM Studio](https://lmstudio.ai/docs/app), [GGUF format](https://huggingface.co/docs/hub/gguf), [quantization in llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md), [definition of open weights (OSI)](https://opensource.org/ai/open-weights), hardware guides: [openalternative.co](https://openalternative.co/blog/best-local-llm-tools) and [modelfit.io](https://modelfit.io/blog/how-much-vram-for-llms/).
- Decision models: [TypeSafe AI](https://typesafe.ai/), [post on Jev and System One models](https://typesafe.ai/blog/introducing-system-one-models-and-jev), [Jev documentation](https://docs.typesafe.ai/introduction), [TechCrunch on the Decisions API](https://techcrunch.com/2026/10/22/openai-makes-its-jev-competitor-widely-available-as-decision-model-competition-heats-up/), [Artificial Analysis Decision Index](https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index) and the results of [GLiDE v1.3](https://artificialanalysis.ai/decision-models/glide-v1-3) and [SubQ Snap 1.3](https://artificialanalysis.ai/decision-models/subq-snap-1-3).
- Rankings: [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models) and [open models](https://artificialanalysis.ai/models/open-source), [Arena](https://arena.ai/leaderboard), [ARC Prize](https://arcprize.org/leaderboard), [GDPval-AA](https://artificialanalysis.ai/evaluations/gdpval-aa), [METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), [SWE-bench Verified at Vals AI](https://www.vals.ai/benchmarks/swebench).
- The screenshots come from the websites of the providers and rankings (7 December 2026; the screenshots of OpenAI models and Artificial Analysis rankings are from 14 December 2026); we rechecked prices and results on 14 December 2026. The summary tables and the provider map are overviews prepared by Soft-Data.
