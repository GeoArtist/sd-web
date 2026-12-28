---
id: 11
title: Artificial intelligence in QGIS - an overview of AI plugins
seoTitle: "AI plugins for QGIS - an overview"
addDate: 2026-10-08
modifyDate: 2026-10-08
keywords:
    - land surveying
    - gis
    - qgis
    - ai
    - llm
    - plugins
summary: "Examples of AI plugins in QGIS: LLMs, agents, segmentation, classification"
thumbnail: /images/blog/thumbnails/ai-qgis-plugins-thumbnail.jpg
thumbnailAlt: "map layers in a GIS program connected to an AI chip and puzzle-shaped plugins thumbnail"
---

**QGIS plugins 🤖** are no longer just extra buttons in the menu. More and more often they are the link between the world of GIS and the whole of artificial intelligence: large language models (LLMs), machine learning algorithms and neural networks. With modern tools like these, in the same free QGIS software, you can talk to your project as if to an assistant, delegate some of your tasks, have objects detected on aerial images or have a LiDAR point cloud classified.

In this article we present 5 examples of such solutions: what they do, what they need and what to watch out for when using them.

![illustration: map layers in a GIS program connected to an AI chip and puzzle-shaped plugins](/images/blog/images/11/qgis-ai-plugins.jpg)
________________________________________

### 🧭 Three types of tools
AI plugins for QGIS can be divided into three groups:
- **assistants based on large language models (LLMs)** - such as ChatGPT, Claude or Gemini. They understand instructions written in plain language and turn them into operations in QGIS or Python code. The model can run in the provider's cloud - in which case you need an account or an API key (paid access to the model over the internet). Some plugins also support models run locally on your own computer, e.g. through Ollama or LM Studio, such as Qwen or the Polish [Bielik](https://bielik.ai/).
- **models for analysing images and point clouds** - neural networks run locally on your computer. They detect objects on orthophotos or assign LiDAR points to classes.
- **classic machine learning** - algorithms such as random forests or regression, which learn relationships from sample data. They are used, among other things, to classify land cover from satellite images or for spatial prediction (estimating values at unmeasured locations).

In this overview we focus on the first two groups.
________________________________________

### 💬 QChatGPT - chat with OpenAI in the QGIS window
**QChatGPT** adds a chat panel connected to the OpenAI API to QGIS. It has several conversation modes: general, questions about a PDF document, image generation, and the **QGIS** and **QCode** modes, in which you ask for PyQGIS code (Python that controls QGIS). The **Add/Execute** button lets you run the generated code straight away. The plugin also supports voice commands and reading answers aloud.

In the screenshot below we ask for an empty point layer in EPSG:2177, one of the zones of the Polish PL-2000 coordinate reference system.

- **Cost** - the plugin is free (EUPL-1.2 licence), but it requires your own paid OpenAI API key.
- **Installation** - besides the plugin itself, you have to install several packages (including `openai`) into the QGIS Python yourself.
- **Link** - [QChatGPT in the QGIS plugin repository](https://plugins.qgis.org/plugins/QChatGPT/)

![QChatGPT chat window in QGIS mode with an instruction to create a point layer in EPSG:2177](/images/blog/images/11/qchatgpt-chat-screenshot.png)
________________________________________

### 🔌 QGIS MCP - QGIS controlled by an AI agent
**MCP (Model Context Protocol)** is an open standard through which an AI assistant can use external programs. The **QGIS MCP** plugin by Nicolas Karasiak gives the assistant access to more than 100 QGIS tools: project and layer management, editing of features and attributes, styling, Processing algorithms, SQL queries, PostgreSQL connections, print layouts and map rendering.

In practice you type an instruction in plain language, e.g. “load the parcel layer and colour the parcels by area”, and the agent itself calls the appropriate tools in the running QGIS session.

- **AI clients** - the plugin is not tied to a single provider. It works with Claude Desktop, Claude Code, Cursor, VS Code, Gemini CLI, Codex CLI and LM Studio, among others.
- **Installation** - you install the plugin from the QGIS repository (QGIS 3.28 or later, including QGIS 4). You also need an MCP server run by the `uv` tool. The configuration window suggests the command for the selected client.
- **Cost** - the code is open and free. You pay for the AI assistant you choose.
- **Link** - [QGIS MCP on GitHub](https://github.com/nkarasiak/qgis-mcp)

![Setup & Configurator window of the QGIS MCP plugin with a choice of AI client and the configuration command](/images/blog/images/11/qgis-mcp-configurator-screenshot.png)
________________________________________

### 🛰️ OpenGeoAgent - a multimodal agent for spatial analysis
**OpenGeoAgent** (author: Qiusheng Wu, opengeos project) is an AI agent with a chat panel in QGIS. It is **multimodal**, meaning it understands both text and images: you can attach a screenshot of a map and ask what it shows. The agent can:
- **describe the current project** - layers, extent, map navigation,
- **load data** - vector and raster data and XYZ tiles, including remote Cloud Optimized GeoTIFF files,
- **search for satellite imagery** in STAC catalogues (Microsoft Planetary Computer by default) for the current map view,
- **run Processing algorithms**, and when there is no ready-made tool, write a PyQGIS script that runs only after the user confirms it.

Optional packages add, among other things, Google Earth Engine catalogues and NASA Earthdata data.

- **AI models** - OpenAI (also as part of a ChatGPT subscription), Anthropic, Google Gemini, Amazon Bedrock or a local Ollama server.
- **Installation** - from the QGIS repository (QGIS 3.28 or later, Python 3.11 or later). You install the libraries with the **Install Dependencies** button into a separate environment, without changing the QGIS Python.
- **Cost** - the code is free (MIT licence), but you need a ChatGPT subscription or an API key from your chosen provider.
- **Link** - [OpenGeoAgent on GitHub](https://github.com/opengeos/GeoAgent)

![Dependencies tab in the OpenGeoAgent settings with a list of AI provider packages](/images/blog/images/11/opengeoagent-settings-screenshot.png)
________________________________________

### 🗺️ GeoAI - deep learning models for aerial images
The **GeoAI** plugin (also by Qiusheng Wu) brings together in one menu ready-made models for analysing aerial images, orthophotos and satellite images:
- **Segment Anything (SAM 1, 2 and 3)** - extracting objects indicated by a point, a rectangle or a text description, e.g. “building”,
- **DeepForest** - detecting the crowns of individual trees (we wrote about a different approach in the article [Detecting trees from a CHM](/blog/9-trees-detection)),
- **OmniWaterMask** - detecting water, with raster or vector output,
- **Moondream** - a model that describes an image and answers questions about its content,
- **semantic segmentation and instance segmentation (Mask R-CNN)** - with the option of training your own model on your data and running it on a new image.

Semantic segmentation needs a trained model (a `.pth` file). The screenshot below shows the **Inference** tab, where you select it. The sample training data covers buildings and field boundaries, among other things. You can read more about building detection in the article [Building footprints from orthophotos](/blog/6-ai-buildings-detections).

- **Installation** - from the QGIS repository. On first launch the plugin installs the libraries, including GPU support, into a separate folder by itself (usually 10-15 minutes). It works on Windows, macOS and Linux.
- **Hardware** - a graphics card with CUDA (NVIDIA) is recommended. SAM 3 requires one; the other models also run on a processor, though more slowly.
- **Cost** - the plugin is free, under the MIT licence.
- **Link** - [GeoAI - QGIS plugin documentation](https://opengeoai.org/qgis_plugin/)

![Inference tab of the GeoAI Semantic Segmentation window with model and raster settings](/images/blog/images/11/geoai-semantic-segmentation-screenshot.png)
________________________________________

### ☁️ Aerial LiDAR Classifier - point cloud classification
**Aerial LiDAR Classifier** automatically assigns points from airborne laser scanning to classes: ground, vegetation, buildings, power lines, poles, vehicles and fences. It saves the result in the ASPRS LAS 1.4 standard. A classified cloud is the starting point for a Digital Terrain Model or a vegetation height model.

The plugin has two models: **LitePT-L** (requires an NVIDIA card) and **SegFormer 3D** (also runs on an ordinary processor). It installs the libraries itself and processes large files in the background.

- **Cost** - the plugin is free (GPL), but the trained models are under the **CC BY-NC 4.0** licence, which means non-commercial use only.
- **More** - we described it in detail in the article [LiDAR point cloud classification in QGIS with AI](/blog/10-lidar-classification-qgis).

![Aerial LiDAR Classifier panel with the LitePT-L model selected and output file settings](/images/blog/images/11/aerial-lidar-classifier-screenshot.png)
________________________________________

### 🚀 How do you get started?
1. In QGIS open **Plugins > Manage and Install Plugins** and search for the plugin by name.
2. On first launch install the dependencies. OpenGeoAgent, GeoAI and Aerial LiDAR Classifier do this from the plugin window; for QChatGPT you have to install the Python packages manually.
3. For LLM assistants, enter an API key or connect an account with your chosen provider (in QGIS MCP: configure the AI client).
4. Start with a copy of your data and a small test area.
________________________________________

### ⚠️ What to keep in mind
- **Costs and data** - LLM assistants send instructions and parts of the project to the provider's cloud, and every query costs money. The exception is models run locally, e.g. through Ollama or LM Studio: the data stays on your computer and you do not pay for queries. A local model may, however, perform worse than a cloud one - the author of OpenGeoAgent notes that with Ollama the answers are slower and tool calling is less reliable.
- **Running code** - QGIS MCP, OpenGeoAgent and QChatGPT can run Python code in QGIS. QGIS MCP has an `execute_code` tool that runs any PyQGIS code. Work on a copy of the project and read what the agent intends to do.
- **Updates** - QChatGPT has not been updated since 2023. The other plugins are developing quickly, so their features may change.
- **Model licences** - before commercial use, check the licence of the models, not just of the plugin itself (e.g. CC BY-NC in Aerial LiDAR Classifier).
- **Checking results** - LLM answers and detection results have to be checked. Responsibility for the result stays with you.
________________________________________

### Summary 🎯
AI plugins in QGIS now cover a very wide range of tasks:
- **QChatGPT** - chat and PyQGIS code generation, although the plugin has not been updated since 2023,
- **QGIS MCP** - controlling QGIS from many AI assistants through the MCP standard,
- **OpenGeoAgent** - a multimodal agent with satellite data search,
- **GeoAI** - segmentation and object detection on aerial images,
- **Aerial LiDAR Classifier** - point cloud classification.

You will find them all in the [QGIS plugin repository](https://plugins.qgis.org/).

**Soft-Data** carries out spatial analyses, raster and vector work and data processing. If you want to find out whether AI tools will speed up your project, get in touch with us.
