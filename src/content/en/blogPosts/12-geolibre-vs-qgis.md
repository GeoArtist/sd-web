---
id: 12
title: GeoLibre - GIS in the browser. What can it do and how does it differ from QGIS?
seoTitle: "GeoLibre vs QGIS - GIS in the browser"
addDate: 2026-10-18
modifyDate: 2026-10-18
keywords:
    - land surveying
    - gis
    - geolibre
    - qgis
    - cloud-native
    - webgis
summary: "GeoLibre 3.4 - a free GIS for the browser, desktop and phone. Features, use cases, user opinions and a comparison with QGIS 4.2"
thumbnail: /images/blog/thumbnails/geolibre-vs-qgis-thumbnail.jpg
thumbnailAlt: "three-dimensional city map in a browser window, thumbnail"
---

**GeoLibre 🌍** is a new, free and open-source GIS that runs in an ordinary browser tab, with nothing to install and no account to create. The same program also works as an app for Windows, macOS and Linux, on Android and iOS phones, and inside a Jupyter notebook. The first version appeared in May 2026 and the project is moving very fast: in mid-October 2026 the current version is **3.4.0**, and the repository has more than 8000 stars on GitHub.

Is it already a rival to QGIS, which has just moved to the 4.x line? In this article we look at what GeoLibre can do, where exactly you can use it, what users say about it and how it differs from QGIS 4.2.

![three-dimensional Manhattan buildings coloured by construction era, subway lines and an automatic legend in GeoLibre - source: README of the opengeos/GeoLibre project](/images/blog/images/12/geolibre-nyc-buildings-3d.jpg)
________________________________________

### 🧭 Where did GeoLibre come from?
GeoLibre was created by **Qiusheng Wu**, a geography professor at the University of Tennessee and the author of the popular Python libraries geemap, leafmap and segment-geospatial. He is also behind the OpenGeoAgent and GeoAI plugins, which we covered in the article [Artificial intelligence in QGIS](/blog/11-ai-plugins-qgis). The project is developed by the **opengeos** organization, and the code is available under the **MIT** licence, one of the most permissive open source licences. You can use it commercially, modify it and build it into your own products.

The dates show the pace of work:
- **27 May 2026** - first commit in the repository,
- **10 June 2026** - version 1.0, announced on the author's blog,
- **14 July 2026** - version 2.0 with vector layers handled by DuckDB,
- **14 September 2026** - version 3.0 with the CesiumJS 3D globe,
- **11 October 2026** - version 3.4.0, current at the time of writing.

New releases come out roughly once a week. That is an advantage, because bugs are fixed quickly, but also a challenge: a feature description from a month ago may already be out of date.
________________________________________

### ⚙️ How does it work under the hood?
GeoLibre is built on a set of web technologies:
- **MapLibre GL JS** - the map rendering engine (with Mapbox GL JS, CesiumJS for the 3D globe and ArcGIS Maps SDK as options),
- **DuckDB-WASM Spatial** - a database with a spatial extension that runs in the browser. It handles loading vector formats, conversions and SQL queries,
- **WebAssembly** - the technology that lets compiled code (such as analysis tools) run in the browser at close to native speed,
- **Tauri (Rust)** - a lightweight shell for the desktop app. According to the author, the installer is about 30 MB,
- **deck.gl** - visualization of large datasets on the graphics card.

The most important consequence of this architecture is that **your data stays on your computer**. A file loaded from disk is processed in the memory of the browser tab and is not sent to any server. The project's privacy policy states plainly that the app collects no telemetry or usage data. The only requests that go out to the network are the ones you trigger yourself: fetching basemap tiles, searching for an address, asking the AI assistant a question (sent together with layer and field names) or sharing a project through share.geolibre.app.

On the desktop, some tools (format conversions, raster tools, AI segmentation, PostGIS connections) use an optional **Python helper process**, which also runs locally, at 127.0.0.1.
________________________________________

### 📱 Where does it run?
- **Browser** - at web.geolibre.app. You can install it as a PWA (a web app that behaves like a program) and use it offline after the first load. There is also an option to download basemap tiles for the current view.
- **Desktop** - Windows, macOS and Linux, also through the Microsoft Store, Mac App Store, Flatpak or AUR. The Mac App Store version is cut down: it has no Python process, local Jupyter or external plugins.
- **Phone and tablet** - native apps on Google Play and the App Store. On mobile devices the raster tools, conversions, AI segmentation and PostgreSQL are hidden. The full set of Whitebox tools is still there, though.
- **Jupyter and Python** - the `geolibre` package (pip or conda) embeds the whole app in a notebook cell, with two-way state synchronization. It works in local Jupyter, VS Code and Google Colab.
- **R** - a separate package for RStudio, Quarto and Shiny.
- **Your own server** - a Docker image or any static hosting. There is also a build without external CDNs for closed networks.

![GeoLibre interface on a phone screen with a legend and a 3D view of buildings - screenshot of the web version at a width of 430 px](/images/blog/images/12/geolibre-mobile-screenshot.jpg)
________________________________________

### 📂 Data and formats
GeoLibre loads data when you drag in a file or enter a URL:
- **vectors** - GeoJSON, GeoPackage, GeoParquet, FlatGeobuf, Shapefile (also zipped), KML/KMZ, GML, GPX, DXF, MapInfo TAB, CSV/TSV and Excel. On the desktop also Esri File Geodatabase and DWG,
- **rasters** - GeoTIFF and Cloud Optimized GeoTIFF (COG) on every platform. Formats such as IMG, ASC, JP2 or NetCDF only on the desktop, through the conversion tools,
- **point clouds** - LAS, LAZ, COPC (streamed) and EPT,
- **3D** - OGC 3D Tiles, Esri I3S, glTF/GLB, Gaussian splats,
- **web services** - WMS, WMTS, WFS, XYZ, OGC API Features and Tiles, ArcGIS services (FeatureServer, MapServer, ImageServer),
- **tiles and cloud** - PMTiles, MBTiles (desktop), Zarr, STAC catalogues, private S3 buckets,
- **databases** - DuckDB, PostgreSQL/PostGIS and SQL Server (desktop), Apache Iceberg, and even PostGIS running in the browser (PGlite).

The program **imports QGIS projects** (`.qgs`, `.qgz`) with their layers, groups, order and styles, as well as ArcGIS Pro projects (`.aprx`, `.mapx`). Styles can be exchanged as SLD, QML and Mapbox GL JSON. Layers can be exported to GeoJSON, GeoParquet, GeoPackage, Shapefile, CSV and KML/KMZ, and the converters create COG, PMTiles and FlatGeobuf files.

The biggest strength is **streaming of cloud data**. A COG or GeoParquet file on a server is not downloaded in full: the browser fetches only the parts needed for the current view. In his videos the author works with a 180 GB Overture Maps buildings dataset without downloading it to disk. Below is our own test: a **Sentinel-2 scene from 28 September 2026** over central Poland (tile 34UDC, from Łódź to Warsaw), opened in the browser straight from the public AWS archive by putting its address in a URL parameter. No file was downloaded to the computer.

![Sentinel-2 scene over central Poland loaded in GeoLibre as a COG straight from AWS - browser screenshot](/images/blog/images/12/geolibre-sentinel2-warsaw-screenshot.jpg)
________________________________________

### 🧮 Analysis: more than 1000 tools in the browser
At the heart of the analysis features is **Whitebox Toolbox**, a set of geoprocessing tools compiled to WebAssembly. In the current web version the list contains 1069 tools, including 313 vector, 256 raster, 154 remote sensing, 100 hydrology and 99 terrain analysis tools, plus 65 for LiDAR point clouds. Each tool has its own URL (the `?tool=` parameter), so you can link to it with the parameters already filled in.

GeoLibre also offers:
- **Vector and Raster menus** - buffers, intersections, joins, zonal statistics, raster calculator, hillshade, slope, contour lines,
- **SQL Workspace** - spatial queries in DuckDB (also on remote GeoParquet files), PGlite/PostGIS and Apache Sedona,
- **network analysis** - isochrones, service areas, cost matrices, turn-by-turn navigation,
- **spatial statistics** - hot spot analysis (Getis-Ord Gi*), spectral indices such as NDVI or EVI (more about them in the article [Vegetation indices](/blog/5-vegetation-indexes)),
- **Model Builder** - chaining tools into a graph, e.g. DTM, depression filling, flow directions, stream network,
- **AI assistant** - turns natural language instructions into operations you can review and undo. It needs your own API key from a model provider,
- **GeoAI** - object segmentation with the SAM model, ONNX object detection in the browser and, since version 3.4, **object-based image analysis (OBIA)** with segmentation, random forest classification and import of rule sets from eCognition,
- **georeferencing** of scanned maps and **regularization of building footprints**, useful after AI detection, which we described in the article [Building footprint detection](/blog/6-ai-buildings-detections).

The processing history records every run and lets you copy it as Python code.

![Whitebox Toolbox window in GeoLibre with the Slope tool and the option to run locally in WebAssembly selected - browser screenshot](/images/blog/images/12/geolibre-whitebox-slope-screenshot.jpg)
________________________________________

### 🎨 Cartography, printing and presentation
- **Symbology** - single symbol, categorized, graduated (several classification methods), rule-based and proportional renderers, heat maps and clusters, diagrams, custom markers from images.
- **Labels** - driven by expressions, with placement control and duplicate removal.
- **Legend** - generated automatically from the symbology, editable and saved in the project.
- **Print layout** - legend, scale bar, title, tables and charts, export to PNG, PDF and SVG, plus an **atlas** (one page per feature).
- **Story maps and dashboards** - a scrolling narrative over the map, and panels with charts and indicators that filter one another.
- **Sharing** - a project as a link, embedding on a page through an iframe with a "map only" mode, or export of the whole project to a **single HTML file** that works without a server.
- **3D** - building extrusion, 3D Tiles, the CesiumJS globe, animation over time (Time Slider) and recording video from the map.
________________________________________

### 💼 Where exactly can you use it?
Based on the documentation and our tests in the browser, we see several scenarios where GeoLibre has a real advantage over classic desktop software:
- **A map for a client or public authority with nothing to install** - the result of an as-built survey, a property subdivision plan or a coverage analysis sent as a link or a single HTML file that the recipient opens in a browser. Until now this took a geoportal or an export through the qgis2web plugin.
- **A quick look at cloud data** - Sentinel-2 and Landsat imagery from the AWS or Planetary Computer archives, Overture Maps data or orthophotos in COG format, viewed without downloading gigabytes. The Sentinel-2 Explorer plugin added in version 3.4 has a time slider.
- **Basic terrain analysis in the field** - slope, hillshade, stream networks or catchments calculated on a laptop without QGIS, from a GeoTIFF file. If you work with a DTM from GUGiK (Poland's Head Office of Geodesy and Cartography), the same principles apply as in the articles [DTM and its uses](/blog/2-dtm-usage) and [Catchment analysis](/blog/1-watershed-analysis).
- **LiDAR point clouds** - viewing LAZ and COPC files, including data from GUGiK, plus 65 Whitebox tools for filtering and classification. We wrote about classification with the help of AI in the article [LiDAR point cloud classification](/blog/10-lidar-classification-qgis).
- **Field data collection** - the Field Collection module with forms and photos, GPS track recording, support for external NMEA receivers through Web Serial or Web Bluetooth, and offline tiles you can download before you set off.
- **Teaching and training** - one link instead of an installation on every computer in the lab. The author names this scenario explicitly in the project materials.
- **A data analyst in Jupyter** - a map in the notebook rather than in a separate program: load a GeoDataFrame, run a Whitebox tool, read the selected features back into Python.
- **Publishing data in cloud formats** - converting Shapefile or GeoPackage to GeoParquet, PMTiles or COG, which you can then simply put on any static hosting, with no map server.
- **Embedding a map in your own app** - GeoLibre has a messaging API (postMessage) and an npm client, so the parent page can add layers, run tools and read drawn features.

![3D Tiles demo in GeoLibre - office buildings in a photogrammetric model on the map - source: README of the opengeos/GeoLibre project](/images/blog/images/12/geolibre-3d-tiles-demo.jpg)
________________________________________

### 🟩 And what's new in QGIS 4?
To keep the comparison fair, let's recall where QGIS stands today:
- **QGIS 4.0 "Norrköping"** (6 March 2026) moved the program to the **Qt6** library. It is the biggest technological change in years: a redesigned welcome page, custom menus and toolbars, digitizing of Bézier curves, but also the need to adapt plugins. The plugin repository keeps a separate "QGIS 4 Ready" category, because not all plugins have been ported yet.
- **QGIS 4.2 "Belém do Pará"** (3 July 2026) added, among other things, textured PBR materials and model instancing in 3D, bloom and MSAA effects, support for implicit tiling and composite tiles in 3D Tiles, the `.vpz` virtual point cloud format, per-layer elevation shading, STL export, layer management in geospatial PDF, chart elements in print layouts that take their styles from the renderer, Processing algorithms in menus and toolbars, topocentric CRS support, SensorThings 2.0 and reading of STAC assets from Azure and Google Cloud. QGIS 4 settings moved to a separate directory, with a one-off migration from QGIS 3.
- **The current version** is 4.2.3 of 25 September 2026. Release 4.4 is scheduled for 30 October 2026.
- **Change of LTR plans** - on 3 October 2026 the QGIS team announced that 4.2 will **not** become a long-term release (LTR), because the 4.x builds still have too many bugs. The first LTR of the 4.x line is to be 4.4.4, with a target date of 5 March 2027. Until then QGIS 3.44 LTR remains the stable choice.

The QGIS plugin repository currently has more than 4200 entries. Official installers are available for Windows, macOS and Linux, and in the field QGIS is supported by separate apps such as QField and Mergin Maps.

![QGIS 4.2 Belém do Pará splash screen - source: qgis/QGIS repository](/images/blog/images/12/qgis-42-splash.jpg)
________________________________________

### ⚖️ GeoLibre and QGIS 4.2 - how do they differ?
GeoLibre's own author compares the two programs to a smartphone camera and a professional camera: the first did not replace the second, but it changed who takes photos and when. His own documentation admits that QGIS is clearly ahead in plugin depth, specialist tools, edge cases of projections and topology, and stability on very large projects. The main differences:
- **Installation and access** - GeoLibre runs from a link, QGIS has to be installed. On a company computer without administrator rights, or on a Chromebook, that difference is decisive.
- **Platforms** - GeoLibre is one app for the browser, desktop, phone and Jupyter. QGIS is a desktop program plus separate mobile apps and the PyQGIS console.
- **Formats** - QGIS reads everything the GDAL/OGR library supports, and that is the widest set in the industry. GeoLibre handles most popular formats, but some only on the desktop, and a few (e.g. HDF4, OBJ) not at all. On the other hand, cloud formats and streaming are the default way of working in GeoLibre, not an add-on.
- **Analysis** - both programs have more than 1000 tools. QGIS adds GRASS, SAGA and thousands of plugins, GeoLibre has Whitebox in the browser and SQL in DuckDB. Advanced network analysis, geostatistics and topology are more mature in QGIS.
- **Cartography** - the QGIS print layout with its atlas, labelling and styles is the industry standard for printed maps. GeoLibre already has an atlas and PDF/SVG export, but it is a long way from professional map publishing.
- **Extensibility** - QGIS means Python and PyQGIS, GeoLibre means TypeScript plugins and a Python console (through Pyodide in the browser). For someone with a web background GeoLibre is easier to get into; for a GIS analyst it is the other way round.
- **Large local data** - GeoLibre is limited by the memory of the browser tab: remote vector files up to 2 GiB, local COGs up to 2 GiB, and it shows warnings for large datasets. QGIS works from disk and copes with larger files.
- **Databases and multi-user editing** - QGIS edits PostGIS, Oracle, SQL Server or SpatiaLite and works with enterprise geodatabases. GeoLibre has PostGIS and SQL Server on the desktop, and treats versioning and replication as out of scope.
- **Licence** - MIT (GeoLibre) and GPL-2.0+ (QGIS). Both are free, but MIT lets you keep derivative works closed-source, which matters to companies that build GIS into their own products.
- **Maturity** - QGIS has more than 20 years behind it, documentation in many languages and a huge community. GeoLibre is five months old.

This is not an either-or choice. The project's author, the Geopera blog and comparisons around the web all suggest the same path: analysis and print maps in QGIS, viewing, sharing and cloud work in GeoLibre. QGIS project import and style exchange through QML/SLD make this combination easier.
________________________________________

### 💬 What do users say?
There are still few independent, in-depth reviews, and most of the material comes from the author. We found no opinions in Polish. Here is what we managed to gather:
- **Hacker News (June 2026)** - alongside praise ("terribly convenient" compared with QGIS, a possible free replacement for Map Viewer in ArcGIS Online), specific problems came up: one user was getting input/output errors in the web version, and a file larger than 1 GB froze the app and cleared the layers. Others criticized the marketing and asked whether such a large project, built in a few weeks with the help of AI, can be maintained in the long run.
- **Google Play** - the ratings are very high, but one review says plainly that the app is still maturing, with bugs and missing features, although in the reviewer's opinion it is already ahead of the competition.
- **QGIS community** - in a discussion on X someone objected that a separate project splits the open GIS community. The author replied with the camera analogy and stressed that he sees the two projects as complementary.
- **Industry blogs** - Geopera describes GeoLibre as worth watching, but not as a replacement for QGIS. The Swiss site spatialists.ch reported version 2.0 neutrally, without testing it.
- **State of the project** - the repository has a dozen or so open bug reports, and the author himself describes real-time collaboration as an MVP, meaning a first working version.
________________________________________

### ⚠️ Limitations you should know about
- **Browser memory** - this is a real ceiling. The project itself writes that the limit is not the size of the dataset but the number of features held in the tab's memory at once.
- **Differences between platforms** - what works on the desktop with the Python process will not work on a phone or in the Mac App Store version. Before you roll it out, check the list of limitations for your platform.
- **Reliance on CDNs** - some engines (Pyodide, PGlite, GDAL in WebAssembly) are downloaded from jsDelivr. Closed networks need the CDN-free build and their own hosting.
- **Paid services** - world terrain in CesiumJS needs your own Cesium Ion token, Mapbox your own Mapbox token, and the AI assistant needs an API key.
- **Sharing** - the Share function sends the project (with embedded layers from local files) to the project's server and requires you to log in.
- **Pace of change** - weekly releases mean that the interface and features may change between training and rollout.
- **No Polish interface** - the program has 21 language versions, but Polish is not among them yet. Adding a translation comes down to translating a single JSON file.
________________________________________

### 🚀 How to get started
1. Open **web.geolibre.app** and drag any GeoJSON, GeoPackage or GeoTIFF file onto the map.
2. Try cloud data: in the **Add Data** menu paste the address of a COG or GeoParquet file, or choose a STAC catalogue.
3. Run a tool from **Processing > Whitebox Toolbox** with the "Run locally (WASM)" option selected.
4. Import an existing QGIS project (a `.qgz` or `.qgs` file) and check in the import report which layers came through without problems.
5. If you want to work with PostGIS, desktop formats or raster tools, download the desktop version from geolibre.app/downloads.
6. Work on a copy of your data and test on a small area. This is a young program.
________________________________________

### Summary 🎯
- **GeoLibre** is a free GIS under the MIT licence that runs in the browser, on the desktop, on the phone and in Jupyter, and keeps data local.
- Its strengths are **no installation, cloud formats with streaming, more than 1000 Whitebox tools in WebAssembly and easy sharing** of a map as a link or a single HTML file.
- **QGIS 4.2** remains the first choice for advanced analysis, print cartography, database work and large local files. The first LTR of the 4.x line is not due until March 2027.
- Users praise the convenience, but report bugs with large files and point out how young the project is.
- The most sensible strategy for today: **QGIS for the work, GeoLibre for showing results and quick viewing**.

________________________________________

### 📚 Sources
- [opengeos/GeoLibre repository](https://github.com/opengeos/GeoLibre), 
- [documentation and comparison with other programs](https://geolibre.app/comparison/), 
- [version 1.0 announcement on the author's blog](https://gishub.org/blog/geolibre/), 
- [video "GeoLibre 1.0: A Free, Open-Source Cloud-Native GIS That Runs Anywhere"](https://youtu.be/87Cm0QagtxI) and [webinar recording on working with cloud data](https://youtu.be/RgNoKsvZ5Hk) (both: Open Geospatial Solutions channel, Qiusheng Wu),
- [discussion on Hacker News](https://news.ycombinator.com/item?id=48479852), 
- [GeoLibre on Google Play](https://play.google.com/store/apps/details?id=org.geolibre.app), 
- [QGIS 4.2 changelog](https://changelog.qgis.org/en/version/4.2/), 
- [LTR schedule change on the QGIS blog](https://blog.qgis.org/2026/10/03/release-schedule-changes-for-next-qgis-ltr/). 
- The GeoLibre screenshots come from the project's README, and some we took ourselves in the web version on 18 October 2026.
