---
id: 13
title: RustGIS - a lightweight desktop GIS in Rust. What can it do and how does it differ from QGIS?
seoTitle: "RustGIS vs QGIS - a lightweight desktop GIS"
addDate: 2026-10-21
modifyDate: 2026-10-21
keywords:
    - land surveying
    - gis
    - rustgis
    - qgis
    - rust
    - open source
summary: "RustGIS 0.3 - a free GIS written in Rust, with a ribbon interface, a browser version and an AI assistant. Features, installation, drawbacks, user opinions and a comparison with QGIS 4.2"
seoDescription: "RustGIS 0.3 is a free GIS written in Rust with a ribbon, a browser version and an AI assistant. Features, installation, drawbacks and a comparison with QGIS."
thumbnail: /images/blog/thumbnails/rustgis-vs-qgis-thumbnail.jpg
thumbnailAlt: "program window with a globe next to a gear wheel, thumbnail"
---

**RustGIS 🦀** is another new, free GIS from the author of GeoLibre, this time written entirely in Rust. It installs as a single native program of a few dozen megabytes and has a ribbon interface familiar from ArcGIS Pro; a version compiled to WebAssembly also runs in the browser. Every button in the interface is a command that you can run from the command line or from Python, or hand over to the AI assistant.

The project is very young: the repository was created on 10 October 2026, and at the time of writing the current version is **0.3.0** of 16 October. We recently covered [GeoLibre](/blog/12-geolibre-vs-qgis); today we look at its "sibling": what RustGIS can do, how to install it, where it makes sense and how it differs from QGIS 4.2.

![RustGIS with the 3D globe on, the layers panel and the AI assistant panel open - source: README of the opengeos/RustGIS project](/images/blog/images/13/rustgis-globe-ai-assistant.jpg)
________________________________________

### 🧭 Where did RustGIS come from?
Behind the project is **Qiusheng Wu** of the University of Tennessee, creator of the geemap and leafmap libraries and of GeoLibre. RustGIS is developed by the same **opengeos** organization, and the code is under the **Apache 2.0** licence. Like GeoLibre's MIT, it is a permissive licence: you can use the program commercially and build its libraries (called crates in Rust) into your own products, including closed ones.

The pace of work is even faster than with GeoLibre:
- **10 October 2026** - first commit,
- **12 October 2026** - version 0.1.0: desktop app, web version and 15 interface languages,
- **13 October 2026** - version 0.2.0: GeoPackage, GeoParquet, FlatGeobuf, KML, GPX, PMTiles, an MCP server for AI agents,
- **16 October 2026** - version 0.3.0: open data catalogues, rendering on the graphics card (beta), a Python package, LiDAR point clouds, PostGIS.

After ten days the repository had more than 1700 stars on GitHub. The author writes plainly in the README that RustGIS is built **mainly with the help of the AI model Claude Opus 5.5**, under human direction and review, and asks people to report bugs. For comparison: on 7 October 2026 the QGIS project adopted the QEP 428 proposal, which bans contributions of AI-assisted code to the main repository. So the two projects have chosen radically different paths.
________________________________________

### ⚙️ How does it work under the hood?
Unlike GeoLibre, which is a web app wrapped in a window, RustGIS is **a single native program with no browser engine inside**. It draws the interface itself, on the graphics card:
- **egui** - the user interface library,
- **wgpu** - the graphics layer, which uses Direct3D 12 on Windows, Metal on macOS, Vulkan on Linux and, if there are problems, OpenGL,
- **tiny-skia** - the renderer for 2D maps and PNG export,
- **geo, proj4rs, Apache Arrow and Parquet, rusqlite** - geometry, projections, GeoParquet and GeoPackage,
- **wasmi** - a WebAssembly virtual machine for plugins.

There is no Python, Qt or GDAL inside. As a result, according to the project's website, the installer is 18 to 30 MB depending on the system (Frontier Now measured 23-26 MB for the macOS images and 36 MB for the Linux AppImage). The same trait has a downside: formats that RustGIS does not read with its own code are available only when the GDAL programs (`ogr2ogr`) or DuckDB are installed on the computer. So instead of bundling them, RustGIS simply calls them.

The author also stresses that the code contains no `unsafe` blocks, treats every file and parameter as potentially faulty, and has a test suite that runs all commands and tools with random data to check that the program does not crash.

**Your data stays on your computer.** The privacy policy says the app collects no telemetry. The only things that go out to the network are: fetching basemap tiles, place search (Nominatim), routing (a Valhalla server, after confirmation), data added from a URL, plugins and requests to the AI model you choose. The documentation site and the web app use Google Analytics, but without access to map data.
________________________________________

### 📱 Where does it run and how do you install it?
- **Windows** - a `setup.exe` installer that needs no administrator rights, an `.msi` for the whole machine (also through `msiexec /qn` for bulk deployment), a portable ZIP archive, the Microsoft Store and `winget install OpenGeos.RustGIS`. Files from outside the store are not signed yet, so SmartScreen will show an unknown publisher warning.
- **macOS** - DMG images for Apple Silicon and Intel, signed and notarized by Apple, or `brew install --cask opengeos/rustgis/rustgis`.
- **Linux** - `.deb` and `.rpm` packages, an AppImage with automatic updates, a `.tar.gz` archive, AUR (`rustgis-bin`) and Fedora COPR. X11 and Wayland are supported.
- **Browser** - web.rustgis.app, requires WebGPU or WebGL2. You can install the same app as a PWA on an iPhone, Android device or computer. Once installed it works offline, but without online basemaps, web data, plugins or the AI assistant. The documentation warns that iOS gives a page less memory, so very large rasters may not open.
- **From source** - `cargo run --release -p rustgis` with Rust 1.90 or newer.
- **Through an AI agent** - the repository includes a so-called skill, which lets an assistant (e.g. Claude Code) pick the right platform, install the program and the `rustgis-cli` tool, and register the MCP server by itself.

The app comes with **rustgis-cli**, a command-line tool. The Python package `rustgis` is separate (pip, Python 3.12 or newer).

If the program does not start, the documentation suggests switching the graphics backend, e.g. `rustgis --backend gl`. On Windows, Vulkan is used only when you ask for it explicitly, because some Intel UHD 600 drivers cause a crash at startup.

![RustGIS start page in the browser: the ribbon with the Home tab, the layers panel and the World Atlas map - screenshot from web.rustgis.app](/images/blog/images/13/rustgis-web-home-screenshot.jpg)
________________________________________

### 🖥️ Interface: a ribbon in the order you work
On launch RustGIS opens a sample project, **World Atlas**, with Natural Earth data. The interface is a ribbon with tabs arranged in the order you work: **Home, Data, Style, Edit, Analyze, View, Publish**, plus Plugins, Settings and Help. On the left are the **Layers, Browser and Data Sources** panels, Ctrl+T opens the attribute table, and **Command Search (Ctrl+K)** finds any command or tool by name. Every change can be undone.

ArcGIS Pro users will feel at home. The project itself admits that people used to QGIS toolbars may not want this, and that it is a matter of taste. For QGIS users the comparison page has a small glossary: 
- Processing Toolbox is the Tools panel, 
- Graphical Modeler is ModelBuilder, 
- Print Layout and Atlas are Layouts and Map Series, 
- `qgis_process` is `rustgis-cli run`.
________________________________________

### 📂 Data and formats
With its own code (so in the browser too) RustGIS reads:
- **vectors** - GeoJSON, CSV/TSV with coordinate or WKT columns, Excel and OpenDocument spreadsheets, Shapefile (also zipped, with the CRS from the `.prj` file), GeoPackage, GeoParquet, FlatGeobuf, KML/KMZ with styles, GPX, GML, MapInfo MIF/MID, OSM PBF, TopoJSON, DXF, LandXML, geotagged photos,
- **point clouds** - LAS, LAZ and COPC as point layers,
- **rasters** - GeoTIFF and COG (any pixel type, tiled or stripped, compressed), ASCII grids, Zarr 2 and 3 stores,
- **tiles and services** - XYZ/TMS/WMS, WMTS, OGC API Tiles, Mapbox Vector Tiles and MapLibre styles, PMTiles and MBTiles, WFS, WCS, OGC API Features, ArcGIS REST services, CSW catalogues,
- **databases** (desktop) - PostgreSQL/PostGIS, MySQL and MariaDB, **read-only**; DuckDB files and queries, if DuckDB is installed.

Formats such as File Geodatabase, DWG, JPEG 2000, NetCDF or HDF work only when GDAL is on the computer. Export covers GeoJSON, CSV, GeoPackage, GeoParquet, Shapefile, FlatGeobuf, KML/KMZ, GPX and WKT. The browser version does not write GeoPackage.

Large files are read **"in place"**, view by view: a COG fetches only the tiles it needs, FlatGeobuf its index and the features in the extent, GeoParquet its footer and the row groups it needs. This also works over HTTP and from S3 buckets, including private ones.

Since version 0.3.0 the **Web Data** panel brings together the world's open data: STAC catalogues (including Microsoft Planetary Computer), Overture Maps, OpenStreetMap by area (Overpass), geoBoundaries administrative boundaries, Source Cooperative, and CKAN, Socrata and ArcGIS Hub portals.

**An important limitation:** RustGIS stores vector data in **WGS 84 (longitude and latitude)**. It does not have the full PROJ library, so there are no datum transformations or datum shift grids. Rasters and the map itself are reprojected by EPSG code. You can display the map in, say, **PL-1992 (EPSG:2180)**, one of Poland's national coordinate reference systems, which we checked in the browser (screenshot below), but for surveying work in PL-2000, where centimetre accuracy matters, the tool is not suitable. The project says so itself: it "covers mapping and most analysis but not survey-grade work in a local datum".

![map of Poland and its neighbours in RustGIS in the browser with EPSG:2180 shown on the status bar - screenshot from web.rustgis.app](/images/blog/images/13/rustgis-web-pl1992-screenshot.jpg)
________________________________________

### 🧮 Analysis
The **Analyze** tab brings together:
- **built-in tools** - buffer, Clip, Erase, Dissolve, Summarize Within, statistics, geometry, attribute selection with an SQL `WHERE` clause and spatial selection,
- **more than 1000 GeoLibre and Whitebox tools** - terrain, hydrology, LiDAR, remote sensing, vector and raster tools, the same ones we described for GeoLibre, running natively and in the browser,
- **guided workflows** - viewshed, line of sight, IDW interpolation, shortest path, land suitability analysis,
- **raster functions** - band maths, indices, change detection, pixel classification (k-means, minimum distance, a simple neural network you can train),
- **ModelBuilder** - chaining tools into a graph on a canvas, also built from the run history,
- **SQL panel** - DuckDB Spatial queries on files, URLs and databases (desktop, requires DuckDB),
- **AI Assistant** - discussed below.

What is missing today: **spatial join, intersect and union**, network analysis on real road graphs and spatial statistics. The project lists them in its plans as coming next, and until then you have to rely on the Whitebox tools or QGIS.

![Analyze tab in RustGIS with the tool gallery, the Tools panel and the Buffer tool: 300-kilometre buffers around African cities - source: README of the opengeos/RustGIS project](/images/blog/images/13/rustgis-analyze-buffer.jpg)
________________________________________

### 🎨 Cartography, printing and publishing
- **Symbology** - single symbol, unique values, graduated colours, proportional symbols, aggregation into hexagons and squares, 2.5D extrusion with light and shadow; for rasters stretch, RGB, classification, colour map and hillshade. Colour ramps can be imported from QGIS, GDAL and GMT.
- **Labels** - collision-free placement, scale ranges, annotations.
- **Map** - multiple maps and layouts in a project, a 3D globe, any projection (Equal Earth, Robinson, Winkel Tripel or an EPSG code), terrain with a tilted view, basemaps of the Moon, Mars and nine other celestial bodies, a time slider.
- **Layouts (Publish)** - map frames, legends, scale bars, grids, a north arrow, **map series** (the equivalent of an atlas), export to PDF and PNG at any resolution.
- **Reports and presentations** - reports with grouping, statistics and charts, presentations as an HTML slideshow or PDF, notebooks with text and command cells (`.ipynb` import and export).
- **Sharing** - a map page in a single HTML file, OGC API Features collections, MapLibre styles, glTF scenes, `.rgispkg` project packages with the data inside.

The project is saved as an open JSON file, `.rgis`. Important for QGIS users: **RustGIS does not open `.qgz` projects or full `.qml` styles**; it reads only colour ramps from them. You have to transfer the data (most easily through GeoPackage) and style it again.

![Publish tab in RustGIS with an A4 layout: map frame, legend, north arrow and scale bar - source: README of the opengeos/RustGIS project](/images/blog/images/13/rustgis-publish-layout.jpg)
________________________________________

### 🤖 Everything is a command: CLI, Python, MCP and the AI assistant
This is the feature that sets RustGIS apart the most. Every ribbon button has an identifier and JSON parameters. The same identifiers work with:
- **rustgis-cli** - e.g. `rustgis-cli render parcels.geojson map.png --basemap ocean` renders a map without opening a window, and `rustgis-cli run` executes a chain of commands and saves the project,
- **the Python package** `rustgis` - the same engine inside a Python process, with a bridge to GeoPandas and a view of the app in Jupyter (`rustgis.Map`),
- **the MCP server** (`rustgis-cli mcp`) - an agent such as Claude Code, Cursor or VS Code can make maps in RustGIS by itself,
- **AI Assistant** in the app - a chat panel that understands instructions in plain language ("label the cities and zoom to Tokyo") and carries them out through the same commands. Every step goes into the history and can be undone, while operations on files, the network and plugins wait for the user's consent.

The assistant supports models from Anthropic, OpenAI (an API key or signing in with a ChatGPT plan), Gemini, OpenRouter, local Ollama and any server compatible with the OpenAI API. You need your own key. The provider receives the text of your question, layer and field names, and the rows the assistant reads in order to answer. The GIS Tuto reviewer points out that the API key is stored on disk unencrypted.

**Plugins** are WebAssembly modules with declared permissions (project editing, file reading, network). The same plugin file works on the desktop, in the CLI and in the browser. The registry is new and small. There are no Python plugins and no Python console in the app, which will be a big difference for many QGIS users.
________________________________________

### 💼 Where exactly can you use it?
Based on the documentation, reviews and our tests in the browser, we see several sensible uses:
- **A computer without administrator rights** - the `setup.exe` installer or the portable ZIP goes into the user's profile, and as a last resort there is the browser version.
- **Batch maps from the command line** - `rustgis-cli render` and `rustgis-cli run` let you generate a PNG or PDF with current data every night, without the program window. In QGIS you do this through `qgis_process` and PyQGIS, which takes more setup.
- **A quick look at open data** - the Web Data panel will fetch OSM buildings for a municipality through Overpass, find the clearest Sentinel-2 scenes in a STAC catalogue or load Overture buildings for the current view. We wrote about analysing such imagery in the article [Vegetation indices](/blog/5-vegetation-indexes).
- **Terrain and hydrology analysis** - Whitebox tools on a DTM in GeoTIFF: slope, hillshade, depression filling, stream networks and catchments, as in the articles [DTM and its uses](/blog/2-dtm-usage) and [Catchment analysis](/blog/1-watershed-analysis). The GIS Tuto reviewer praised the speed of these operations.
- **Viewing point clouds** - LAZ and COPC files, e.g. from GUGiK (Poland's Head Office of Geodesy and Cartography), as point layers. We wrote about classifying point clouds in the article [LiDAR point cloud classification](/blog/10-lidar-classification-qgis).
- **Moving from ArcGIS Pro** - the ribbon, ModelBuilder, domains, subtypes and attribute rules use Esri vocabulary. For someone losing an ArcGIS licence, it is easier to get into than QGIS.
- **AI agents making maps** - the MCP server and commands with identifiers are today the simplest way to have an AI assistant generate a map in a repeatable, auditable way. We wrote about similar plugins for QGIS in the article [Artificial intelligence in QGIS](/blog/11-ai-plugins-qgis).
- **Your own products** - the Apache 2.0 licence lets you build the rendering engine or the format readers into commercial software.

What we would not use it for: survey documentation and work in PL-2000, editing the vertices of existing features, maps for print by cartographic publishers, and anything that needs QGIS plugins.
________________________________________

### 🟩 The state of QGIS in October 2026
As a reminder (details in the [article about GeoLibre](/blog/12-geolibre-vs-qgis)):
- **QGIS 4.0 "Norrköping"** (6 March 2026) moved the program to Qt6, and **QGIS 4.2 "Belém do Pará"** (3 July 2026) expanded 3D, point clouds and print layouts.
- The current version is **4.2.3** of 25 September 2026. Release 4.4 is scheduled for 30 October 2026.
- Version 4.2 will **not** become an LTR. The first long-term release of the 4.x line is to be 4.4.4, with a target date of 5 March 2027. Until then QGIS 3.44 LTR remains the stable choice.
- The QGIS plugin repository has more than 4200 entries, but some still have no version compatible with QGIS 4.

The RustGIS website in fact shows the same World Atlas dataset in both programs, to make the interfaces easy to compare.

![QGIS with the same World Atlas data on an orthographic globe: toolbars and the Browser and Layers panels - source: comparison page at rustgis.app](/images/blog/images/13/qgis-world-atlas-same-data.jpg)
________________________________________

### ⚖️ RustGIS and QGIS 4.2 - how do they differ?
The project itself writes: "RustGIS is not a QGIS replacement, and doesn't aim to be. If your work depends on what QGIS does best, keep using QGIS". The main differences:
- **Size and installation** - RustGIS is a single program of a few dozen megabytes without Python, Qt or GDAL. QGIS installs all of them and weighs hundreds of megabytes. On the other hand, once installed QGIS "can do everything", while RustGIS gets some formats only after you add GDAL and DuckDB.
- **Browser** - RustGIS runs as a complete app in a browser tab. QGIS has no browser version; it publishes maps through QGIS Server and the qgis2web plugin.
- **Coordinate reference systems** - QGIS has full PROJ: every CRS, datum transformations, datum shift grids and layers in their own CRS. RustGIS keeps vectors in WGS 84 and reprojects only rasters and the map by EPSG code. For a surveyor this is a fundamental difference.
- **Formats and databases** - QGIS reads and writes everything its GDAL/OGR supports, and edits data in PostGIS, SpatiaLite, Oracle and SQL Server. RustGIS has read-only access to databases and does not open `.qgz` projects at all.
- **Editing** - QGIS has a complete digitizing toolkit: vertex editing, reshaping, offset curves, topological editing, geometry checking. RustGIS creates, moves, rotates, scales, splits and merges features with snapping, but **does not yet edit the vertices of existing features**. The project's home page contradicts the comparison documentation and the roadmap, so we treat this as a feature still in development.
- **Analysis** - both have more than 1000 tools, but QGIS combines its own algorithms with GDAL, GRASS and SAGA and has what RustGIS lacks: spatial joins, intersect and union, network analysis, spatial statistics. The strength of RustGIS is Whitebox: terrain, hydrology, LiDAR, imagery.
- **Cartography and printing** - QGIS has the richest symbology in open GIS: rule-based renderers, data-defined overrides, blending modes, geometry generators, polished labelling and a mature print layout with an atlas. RustGIS has the popular renderers, collision-free labels and layouts with map series, but in their first versions.
- **Scripts and extensions** - QGIS: PyQGIS, a Python console, thousands of plugins with full access to the system. RustGIS: every command available from the CLI, Python, a notebook and MCP, sandboxed WebAssembly plugins, but no Python in the app and a small registry.
- **AI** - RustGIS has an assistant and an MCP server built in. QGIS has this through plugins, and since October 2026 the QGIS code itself has not accepted contributions written with the help of AI.
- **Maturity** - QGIS is 24 years old, with an LTR cycle, documentation, courses, books and commercial support. RustGIS is less than two weeks old and many of its features are first versions. The GIS Tuto reviewer summed it up: "a promising project, not a production tool".

Both programs read and write GeoPackage, GeoParquet, FlatGeobuf, Shapefile, GeoJSON, KML, GPX, CSV and GeoTIFF, so you can move data between them without conversion. Styles have to be recreated.

And how does RustGIS compare with GeoLibre? It is the same set of geoprocessing tools and the same "your data stays with you" philosophy, but GeoLibre reaches further for data (cloud formats, databases, OGC and Esri services) and has Android and iOS apps, a Jupyter widget and real-time collaboration. RustGIS, in turn, is a single native program with a classic ribbon and a fully scriptable command engine.
________________________________________

### 💬 What do users say?
The project is less than two weeks old, so opinions are few and most are first impressions:
- **It's FOSS (13 October)** - a description without criticism: a lightweight installer, a familiar ribbon interface, 1000 tools, streaming of large files.
- **GIS Tuto / giscrack.com (14 October)** - the most critical piece. It praises the ribbon, ModelBuilder and the speed of the tools on a DTM (filling, flow directions, accumulation). But the test of the AI assistant on extracting a stream network failed: the result was "scattered pixels instead of connected channels", and some instructions were half done or ignored. The author also lists: no vertex editing, no multi-user editing, spatial join and intersect still in development, vectors in WGS 84 without a full projection system, an unencrypted API key. He notes a split in the community: enthusiasm for the idea and the author's track record, but also suspicions that this is a copy of ArcGIS Pro, and doubts about the quality of code written mainly by AI (174 commits and about 107,000 lines of code appeared in four days).
- **Frontier Now (17 October)** - neutral: "Replayable commands, browser access, and multiple data interfaces are concrete strengths", but a list of formats does not prove stability on large production projects.
- **LinkedIn and X** - enthusiasm about the web version and the MCP server. The recurring questions concern large datasets, whether coordinate reference systems are preserved and whether processing is repeatable. Under the launch video one viewer reported a problem loading a Shapefile in a non-standard projection.
- **GitHub** - 30 open issues against 1750 stars, 14 new contributors in version 0.3.0.

We found no opinions in Polish. Our own test: the same Sentinel-2 scene in COG format that we opened in GeoLibre without any trouble did not load within the 30-second limit in RustGIS, in a browser without a graphics card. The test environment was unusual, so we do not treat this as a verdict, rather as a sign that it is worth testing on your own data.
________________________________________

### ⚠️ Limitations you should know about
- **Coordinate reference systems** - vectors only in WGS 84, no datum transformations. For surveying work in PL-2000 that rules it out.
- **Editing** - no vertex editing of existing features, no multi-user editing or versioning.
- **Vector analysis** - no spatial join, intersect, union, network analysis or spatial statistics.
- **Databases** - read-only, desktop only.
- **External dependencies** - you have to install GDAL and DuckDB yourself, otherwise some formats and the SQL panel do not work.
- **No server or mobile app** - there is only a static web version that you can host yourself.
- **Digital signatures** - the Windows files are not signed (except in the Microsoft Store).
- **GPU rendering** - marked as beta; older Intel graphics may need OpenGL mode.
- **No Polish interface** - 16 languages, and Polish is not one of them.
- **Pace of change** - three releases in five days. Feature descriptions go out of date within weeks.
- **Code written by AI** - the author declares it and tests it, but users should verify the results, especially in analysis.
________________________________________

### 🚀 How to get started
1. Open **web.rustgis.app** or install the app: on Windows with `winget install OpenGeos.RustGIS` or the Microsoft Store, on macOS with Homebrew, on Linux with the AppImage.
2. Click around the **World Atlas** project: the Style tab and Symbology, **Home > Select By Attributes** with the condition `continent = 'Europe'`, **Analyze > Buffer** on the cities layer.
3. Add your own data through **Home > Add Data** or by dragging in a file. Start with GeoPackage or GeoJSON.
4. Try **Home > Web Data**: OpenStreetMap for your municipality or Sentinel-2 scenes from a STAC catalogue.
5. If you need GDAL (e.g. for DWG or NetCDF) or the SQL panel, install GDAL and DuckDB separately.
6. For automation look at `rustgis-cli commands`, and for AI agents `rustgis-cli mcp`.
7. Work on a copy of your data and compare the results with QGIS. This is version 0.3.
________________________________________

### Summary 🎯
- **RustGIS** is a free GIS under the Apache 2.0 licence, written in Rust, with a ribbon interface, an installer of around 20-30 MB and a browser version.
- What makes it stand out is that **every button is a command**: the same thing works from the CLI, Python, the MCP server and the AI assistant, with history and undo.
- Its strengths are **light weight, open data in the Web Data panel, the Whitebox tools and automation**. Its weaknesses: **vectors only in WGS 84, no vertex editing, no spatial join or intersect, read-only databases**.
- **QGIS 4.2** remains the first choice for vector analysis, cartography, work in Polish coordinate reference systems and everything that relies on plugins.
- Today RustGIS makes sense as a lightweight viewer, a command-line map generator and a testing ground for AI agents. It is worth checking again in six months.
________________________________________

### 📚 Sources
- [opengeos/RustGIS repository](https://github.com/opengeos/RustGIS),
- [rustgis.app documentation](https://rustgis.app/),
- [RustGIS and QGIS - comparison by the project's authors](https://rustgis.app/comparison/qgis/),
- [installation guide](https://rustgis.app/installation/),
- [release notes for 0.3.0](https://github.com/opengeos/RustGIS/releases/tag/v0.3.0),
- [video "Introducing RustGIS v0.1.0, the first release!"](https://www.youtube.com/watch?v=JPVNDwrc530) (Open Geospatial Solutions channel, Qiusheng Wu),
- [GIS Tuto review](https://giscrack.com/rustgis-is-this-the-free-arcgis-pro-esri-users-have-been-waiting-for/),
- [It's FOSS](https://itsfoss.com/rustgis-open-source-gis-tool/),
- [Frontier Now](https://frontiernow.dev/en/github/rustgis/),
- [QGIS blog on the LTR schedule change](https://blog.qgis.org/2026/10/03/release-schedule-changes-for-next-qgis-ltr/).
- Screenshots credited to the README or the project's website are the RustGIS authors' own material; the rest we took ourselves in the web version on 21 October 2026.
