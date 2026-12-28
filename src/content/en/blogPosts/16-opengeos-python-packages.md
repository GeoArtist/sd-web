---
id: 16
title: opengeos Python packages - leafmap, whitebox, segment-geospatial, geoai and the rest. What are they for and how do they differ from QGIS?
seoTitle: "opengeos Python packages: leafmap, geoai & more"
addDate: 2026-11-16
modifyDate: 2026-11-16
keywords:
    - land surveying
    - gis
    - python
    - opengeos
    - leafmap
    - geemap
    - whitebox
    - segment-geospatial
    - geoai
    - jupyter
    - qgis
summary: "Fifteen Python packages from the opengeos organization in one place: what each one is for, how to install it, how big it is, whether it is difficult, and when it pays to reach for it instead of QGIS."
seoDescription: "Fifteen Python packages from the opengeos organization: what each one is for, how to install it, how big it is and when to choose it instead of QGIS."
thumbnail: /images/blog/thumbnails/opengeos-python-thumbnail.jpg
thumbnailAlt: "open notebook with a map surrounded by software packages, thumbnail"
---

**The opengeos organization 🐍** is more than GeoLibre, RustGIS and terrio, which we described in the [previous post](/blog/15-qgis-geolibre-rustgis-terrio). It also has fifteen Python packages: older and more mature, with leafmap and geemap reaching hundreds of thousands of downloads a year, plus a few small helper tools. All of them are developed by Dr Qiusheng Wu of the University of Tennessee, all are MIT-licensed (except open-buildings, which uses Apache 2.0), and all assume that you work in Jupyter rather than in a program window.

In this post we go through each of them: what it is for, how to install it, what it can do in a spatial analyst's work and how it differs from QGIS. We tested the three most important ones (leafmap, whitebox and segment-geospatial) on data from GUGiK (Poland's Head Office of Geodesy and Cartography): we timed WhiteboxTools against GDAL and SAGA from QGIS, and ran the SAM model on an orthophoto of Kazimierz Dolny.

![fifteen opengeos packages in four groups: maps in Jupyter, terrain and hydrology, AI and imagery, installers and data - for illustration only](/images/blog/images/16/opengeos-packages-map.jpg "full invert")
________________________________________

### 🗺️ Maps in Jupyter: leafmap, geemap, anymap, mapwidget
Jupyter is an environment in which Python code, its output and the description sit in one document (a notebook). The packages in this group add an interactive map to it, much like in QGIS, only driven by code.

- **leafmap 0.64** - the most important package in the set. A single line, `leafmap.Map()`, gives you a map with a basemap, to which you can add Shapefile, GeoPackage, GeoJSON, GeoTIFF, WMS and XYZ services, a PostGIS database, data from STAC catalogues and the Planetary Computer, and even Overture buildings. It has split maps with a comparison slider, time animations, vector editing, a data catalogue browser and built-in WhiteboxTools. It works with several map engines: ipyleaflet (the default), folium, MapLibre (with 3D), plotly, pydeck, kepler.gl and bokeh, though the documentation honestly admits that they do not offer equal capabilities. Around 34,000 downloads a month, 3800 stars. It began as an offshoot of geemap for people without a Google Earth Engine account.
- **geemap 0.38** - the same idea, but for Google Earth Engine (GEE), Google's cloud with petabytes of satellite imagery. It converts JavaScript scripts from the GEE editor to Python, displays GEE layers, calculates zonal statistics, exports images to GeoTIFF and makes Landsat animations. The most popular package in the set (70,000 downloads a month, 4100 stars), but without an approved GEE account you cannot do anything in it. Requires Python 3.12 or newer.
- **anymap 0.12** - a newer, lighter map library based on anywidget: MapLibre, Mapbox, Leaflet, OpenLayers, deck.gl and kepler.gl under one interface similar to ipyleaflet. A 0.x release from February 2026, around 900 downloads a month. For anyone who wants MapLibre without the whole of leafmap.
- **mapwidget 0.2** - a similar experiment from 2025, marked as pre-alpha on PyPI. It has since been absorbed by anymap and leafmap, and there is no reason to use it in new projects.

We tested leafmap in three scenarios. A split map with a comparison slider (Esri satellite imagery versus OpenTopoMap) takes three lines of code:

![split map with a comparison slider in leafmap: Esri satellite imagery on the left, OpenTopoMap on the right, the area around Kazimierz Dolny - screenshot from our test](/images/blog/images/16/leafmap-split-map.jpg "full")

A local GeoTIFF with GUGiK's digital terrain model (DTM), 256 MB in size (8000 by 8000 pixels), and a hillshade from WhiteboxTools were on the map in 5 seconds using the `add_raster` method, with no conversion and no pyramids (overviews). In the background leafmap starts a local tile server (localtileserver), which reads the file in fragments:

![GUGiK DTM in an elevation palette with a semi-transparent hillshade over an OpenStreetMap basemap, displayed by leafmap from a local GeoTIFF file - screenshot from our test](/images/blog/images/16/leafmap-local-dem.jpg "full")

The MapLibre engine gives you a map you can tilt and rotate, with 3D terrain after a single `set_terrain` call, and exports the whole thing to a single HTML file that the client opens in a browser:

![MapLibre map from leafmap, tilted, showing the Vistula valley and Kazimierz Dolny, exported to HTML - screenshot from our test](/images/blog/images/16/leafmap-maplibre-3d.jpg "full")

What to watch out for: GUGiK's WMS services loaded very slowly in leafmap (the map requests a dozen or more tiles at once, and after two minutes half of them were still missing), so to preview Polish national data it is better to download an extract through WCS and display it locally. The `leafmap[raster]` extra would not install for us on Windows (an old version of the s3fs package has no prebuilt binary); a separate `pip install localtileserver` helped. The documentation itself warns that optional dependencies can be troublesome on Windows.
________________________________________

### ⛰️ Terrain and hydrology: whitebox, whiteboxgui, lidar
- **whitebox 2.3.6** - a Python interface to WhiteboxTools, a library for terrain analysis, hydrology, LiDAR and remote sensing written by John Lindsay of the University of Guelph. The package weighs a few hundred kilobytes and downloads a ready-made executable on first use (in our case WhiteboxTools 2.4.0, 198 MB with test data). In our installation the tool list had 484 entries: filling and breaching depressions, flow directions and accumulation, catchments, terrain indices, filters, classification of LAS point clouds, zonal statistics. Each tool is one method, for example `wbt.fill_depressions()`. Around 64,000 downloads a month. The WhiteboxTools repository is marked as superseded, because the author has moved development to the commercial Whitebox Workflows and the free version no longer gets new tools. As of today it works flawlessly.
- **whiteboxgui 2.3** - a dialog window for WhiteboxTools inside Jupyter: a tool tree, file fields, a run button. For anyone who does not want to write code but does want Whitebox next to the other notebook cells. The last release was in 2023, but it still works, because all the logic sits in the whitebox package.
- **lidar 0.8.4** - despite its name, it is not for point clouds but for delineating nested terrain depressions in a DTM with the level-set method, described in the author's papers in JAWRA and JOSS. Useful in the hydrology of closed (endorheic) basins and in wetland analysis. Niche (around 140 downloads a month); it depends on GDAL, so the documentation advises installing it through conda-forge.

On GUGiK's 1 m DTM of the area around Kazimierz Dolny (loess gullies, ideal terrain for a test) we calculated hillshade, slope, depression filling and flow accumulation:

![four panels: GUGiK DTM in an elevation palette, hillshade from WhiteboxTools, slope in degrees and the stream network from D8 flow accumulation - results of our test](/images/blog/images/16/whitebox-dem-outputs.jpg "full")

The whitebox package is the easiest to compare with QGIS, because QGIS processes terrain with GDAL and SAGA tools. So we timed the same operations in three engines (median of three runs, Ryzen 7 5700X, Windows 11), on a 4 by 4 km and an 8 by 8 km extract:

![bar chart of the times for hillshade, slope, depression filling and flow accumulation in WhiteboxTools, GDAL and SAGA for DTMs of 4000 and 8000 pixels - our measurement](/images/blog/images/16/whitebox-benchmark.jpg "full invert")

What this shows:
- **Hillshade and slope: GDAL and Whitebox are level.** At 16 million cells both finish within half a second; at 64 million GDAL is faster at hillshade (0.9 s versus 1.9 s), while for slope the times are identical (1.5 s). SAGA needed 4.3 s and 7.6 s.
- **Hydrology: Whitebox is 6 to 16 times faster than SAGA.** Depression filling took 1.7 s versus 17.2 s, flow accumulation 0.8 s versus 12.6 s; on the larger file 10.8 s versus 68 s and 3.2 s versus 44 s. GDAL does not have these operations; in QGIS you run them through SAGA or GRASS.
- **The results agree where they should.** The filled DTMs from Whitebox and SAGA (the Wang and Liu method) differ by 1 cm on average and nowhere by more than a metre. Slopes from Whitebox and GDAL differ by 0.4 degrees on average, because the two use different neighbourhood kernels. Flow accumulation differs a lot in flat areas, because each engine routes water across the flat gully floor differently; this is normal and applies to GRASS too.
- **A trap at the start:** hillshade from Whitebox has a scale of 0-32767, and from GDAL 0-255. Anyone who carries over a layer style from QGIS will see a white rectangle.
- **The same hillshade through `qgis_process`** from QGIS 3.40 took 24 s on a cold start and 5.8 s on the second run. That is the cost of starting the QGIS environment, which we described in the [previous post](/blog/15-qgis-geolibre-rustgis-terrio): in a script that has to process a hundred map sheets, Whitebox or GDAL called from Python win simply by not having that overhead.

For a QGIS user who knows the WhiteboxTools for QGIS plugin, these are the same algorithms, only from Python, without a window and with the option of looping over a thousand files. We wrote about DTM derivatives and catchments in [DTM, DSM and nDSM](/blog/3-dtm-dsm-ndsm) and [River network and catchment analysis](/blog/1-watershed-analysis).
________________________________________

### 🤖 AI and imagery: segment-geospatial, geoai, GeoAgent, HyperCoast
- **segment-geospatial 1.4.2** (imported as `samgeo`) - wraps Meta's Segment Anything Model (SAM) in versions 1, 2 and 3, along with the HQ-SAM and FastSAM variants, so that a georeferenced GeoTIFF goes in and a GeoPackage, Shapefile or GeoJSON comes out. It can segment without any prompts (each object separately), with point and box prompts, and with a text prompt through Grounding DINO (the `text` extra). It also downloads tiles from XYZ services and stitches them into a GeoTIFF. The documentation recommends a graphics card with at least 8 GB of memory; SAM 3 requires an NVIDIA card with CUDA and access to the model on Hugging Face, which you have to request. Described in JOSS (2023) and in the International Journal of Applied Earth Observation and Geoinformation. Around 6800 downloads a month; 4200 stars, the most in the set.
- **geoai 0.43** (on PyPI as `geoai-py`, because the name `geoai` is taken by a dead package from 2018) - a complete machine learning toolkit for spatial data: downloading imagery (Sentinel, Landsat, NAIP, Planetary Computer), cutting it into training chips, training segmentation, detection and classification models, inference, and visualization in leafmap. It has a catalogue of 20 foundation models for remote sensing (Prithvi, TESSERA, AlphaEarth, DINOv3, SAM 3, RF-DETR and others) and around a hundred example notebooks: from buildings and roads to building change detection and car parks. It pulls in PyTorch 2.10, torchgeo and transformers, so the installation runs to gigabytes. Requires Python 3.12 (the documentation says 3.10, PyPI says 3.12). Described in JOSS in 2026. You have to check the licence of each model's weights separately; the package itself does not summarize it.
- **GeoAgent 1.9** - an AI agent layer for the other packages: functions from leafmap, geoai, geemap, Whitebox or STAC catalogues become tools called by a language model, in a notebook, in a web application or in QGIS. It supports OpenAI, Anthropic, Gemini, OpenRouter, Bedrock, and local models through Ollama and OpenAI-compatible servers. With a cloud provider you need an API key, and you should remember that layer names and the rows it reads are sent to the provider. It asks for confirmation before deleting a layer or saving a file.
- **HyperCoast 0.27** - for hyperspectral data: EMIT, PACE, AVIRIS, NEON, DESIS, PRISMA, EnMAP, ECOSTRESS and Tanager. It searches for and downloads scenes from NASA Earthdata (account required), displays pixel spectra, makes composites and runs basic analyses of coastal waters. Its uses in Poland are narrow, but it is the only tool of its kind in open Python.

We tested the SAM model on GUGiK's 25 cm orthophoto (500 by 500 m of the centre of Kazimierz Dolny), on an RTX 4070 Ti card with 12 GB:

![three panels: GUGiK orthophoto, 359 masks from automatic SAM segmentation in random colours and 23 buildings detected with the text prompt building - results of our test](/images/blog/images/16/samgeo-segmentation.jpg "full")

The numbers from the test:
- **Segmentation without prompts**: 359 masks in 20 s, peak graphics memory use 7.9 GB. The model cuts out individual tree crowns, roofs, squares and sections of road, but does not know what is what. With the generator's default parameters we got one mask for the whole image; only setting `points_per_side=32` and quality thresholds gave a sensible result, so it is worth starting from the example notebooks rather than from the defaults.
- **The text prompt "building"**: 28 boxes from Grounding DINO and 23 building polygons in 1.7 s, straight into a GeoPackage in the PL-1992 coordinate reference system. It missed a few buildings in the shade of trees, and some polygons spill over beyond the roof. The prompt "tree" returned only 4 boxes, because a single tree in dense forest at 25 cm is a task the model was not trained for. We wrote about detecting buildings with networks trained on Polish data in [Building detection with AI](/blog/6-ai-buildings-detections).
- **Installation**: the environment with PyTorch for CUDA and samgeo took up 4.7 GB, and the SAM ViT-H model another 2.5 GB, downloaded on first run. The `text` extra (groundingdino-py) did not work with the current transformers 5 and needed the version pinned to 4.46. On Windows the authors themselves recommend installing through pixi or conda instead of pip.

The difference from QGIS: the plugins described in [Artificial intelligence in QGIS](/blog/11-ai-plugins-qgis) let you click on the map, but batch processing a hundred orthophoto sheets and saving the results to a database is a job for a script. opengeos also maintains its own QGIS plugins for samgeo, geoai, leafmap and GeoAgent, so the same code can be run in both worlds.
________________________________________

### 📦 Bundle installers and data: geospatial, geospatial-ml, pygis, open-buildings
- **geospatial 0.12** - a metapackage: one `pip install geospatial` pulls in around 80 libraries (GeoPandas, Rasterio, xarray, DuckDB, leafmap, geemap, whitebox, Dask, OSMnx, Sedona, PySAL and many others). Convenient for teaching, risky in production: any of the 80 dependencies can break the installation, and some of them (Earth Engine, Earthdata, Copernicus) need accounts anyway.
- **geospatial-ml 0.1.2** - the same plus PyTorch, TensorFlow, torchgeo and scikit-learn. The last release was in April 2022 and the declared Python version is 3.7, so in practice it is dead.
- **pygis 0.10** - optional dependencies for leafmap and geemap (DuckDB, solara, voila, pmtiles, whiteboxgui) plus a Docker image with Jupyter ready to go. Useful mainly at the author's workshops.
- **open-buildings 0.10** - a command-line tool for downloading Google Open Buildings and Overture buildings from Source Cooperative through DuckDB. The README says outright that the code is not maintained and points to the official Overture Maps tool.
________________________________________

### 📈 Who uses it
Figures from 31 October 2026:

![two charts: PyPI downloads in the last month and GitHub stars for the fifteen opengeos packages - pypistats and GitHub data](/images/blog/images/16/opengeos-popularity.jpg "full invert")

The split is clear: geemap, whitebox, leafmap and whiteboxgui each have tens of thousands of downloads a month (some of these come from automated CI jobs and installations through metapackages, as whiteboxgui is a leafmap dependency). The AI packages have a few thousand downloads each but the most stars, meaning interest. The rest are niche or abandoned tools. For comparison: QGIS has around 14,700 stars, and GeoLibre from the same organization 8300.
________________________________________

### 🧑‍💻 Is it difficult?
It depends which end you start from:
- **leafmap and whitebox** - no. If you have ever written anything in the QGIS Python console, switching takes an hour with a notebook from the documentation. The methods have the same names as the tools in QGIS, and you see the result on the map straight away.
- **geemap** - the package itself is simple; Earth Engine is the harder part: you have to understand lazy computation in the cloud and the export limits.
- **segment-geospatial and geoai** - installing them is harder than using them. You have to match the PyTorch version to the card's driver, keep an eye on the transformers version and download gigabytes of models. Once the environment works, the call itself is a few lines. Without an NVIDIA card with 8 GB of memory, expect minutes instead of seconds, or an error.
- **GeoAgent** - the easiest to use (you talk to it in plain language), but it needs an API key or a local model, and trust in what the agent will do with the data.

The hurdle they all share is the Python environment on Windows. What helped us in this test: a separate virtual environment for each project (we used `uv venv`), conda-forge where the documentation asks for it, and checking environment variables, because in our case a PROJ_LIB variable left behind by the PostGIS installer broke coordinate reference systems in rasterio until we pointed it at the package's own directory.
________________________________________

### ⚖️ How it differs from QGIS
- **Interface** - QGIS is a program with a window, layers and a print layout. The opengeos packages are code in a notebook with a map as the result. They have no topological editing, print layouts, rule-based styles or QGIS plugins.
- **Repeatability** - a notebook with code documents the analysis: the same cell will calculate the same thing in a year's time and on another computer. The QGIS equivalent is the Model Designer and `qgis_process`, but with the start-up overhead we measured above.
- **Scale** - a hundred DTM sheets, a thousand images, the orthophoto of a whole county: a loop in Python with whitebox or samgeo. In QGIS this is batch processing, which works but is harder to build into a larger pipeline (database, server, scheduler).
- **Data in the cloud** - leafmap and geoai read COG, STAC and the Planetary Computer natively. QGIS can do it too, but with more clicking.
- **AI** - segment-geospatial and geoai are one step ahead of the QGIS plugins, because they get new models (SAM 3, DINOv3) within weeks of publication.
- **Coordinate reference systems** - both worlds use PROJ (the packages through pyproj and rasterio), so PL-1992 and PL-2000 work the same way. That is a difference from RustGIS in the previous post.

How we divide the work: QGIS for digitizing, checking and maps for print; leafmap and whitebox in a notebook for batch processing and for reports that can be handed to the client as HTML; samgeo for a quick first extraction of features, which are then corrected in QGIS.
________________________________________

### ⚠️ What to watch out for
- **One person** - all fifteen packages are in practice maintained by a single author, who is developing GeoLibre, RustGIS and terrio at the same time. Releases are frequent, but the documentation does not always keep up (geoai: Python 3.10 in the documentation, 3.12 on PyPI; different lists of map engines in the leafmap README and guide).
- **WhiteboxTools is frozen** - the free version gets no new tools; new ones go into the commercial Whitebox Workflows and the browser-based GeoLibre.
- **Dependencies on Windows** - the `raster` extra in leafmap and the `text` extra in samgeo needed manual fixes in our case. The documentation of both packages warns about this.
- **Accounts and keys** - geemap without an Earth Engine account, HyperCoast without an Earthdata account, and GeoAgent without an API key or a local model will do nothing. SAM 3 requires approval on Hugging Face.
- **Graphics card memory** - SAM ViT-H on a 2000 by 2000 pixel image took 7.9 GB in our test. On cards with 8 GB you have to cut the image into tiles (samgeo has a `batch` mode for this) or use a smaller model.
- **Packages to skip** - mapwidget, geospatial-ml and open-buildings are discontinued projects; their functions are now covered by anymap, geoai and the Overture tool.
________________________________________

### Summary 🎯
- **leafmap and whitebox** are the two packages worth knowing whether or not you use QGIS: the first displays any data in a notebook and in HTML for the client, the second calculates terrain and hydrology, in our test **5 to 16 times faster than SAGA in QGIS** and on a par with GDAL.
- **segment-geospatial** extracts features from a GUGiK orthophoto in seconds and saves them to a GeoPackage in PL-1992, but it needs an NVIDIA card and patience during installation. **geoai** is a toolkit for those who want to train their own models.
- **geemap** is the biggest, but only for holders of a Google Earth Engine account; **GeoAgent** adds an AI assistant to everything, with the usual caveats about keys and data.
- **anymap, HyperCoast, lidar, whiteboxgui, geospatial and pygis** are helper and niche tools; **mapwidget, geospatial-ml and open-buildings** can be skipped.
- The packages do not replace QGIS; they complement it where QGIS is weakest: in repeatable batch processing and in quick access to new AI models.
________________________________________

### 📚 Sources
- [the opengeos.org website](https://opengeos.org) with a list of packages, QGIS plugins and data catalogues,
- documentation and repositories: [leafmap](https://leafmap.org), [geemap](https://geemap.org), [anymap](https://github.com/opengeos/anymap), [mapwidget](https://github.com/opengeos/mapwidget), [whitebox](https://github.com/opengeos/whitebox-python) and [WhiteboxTools](https://github.com/jblindsay/whitebox-tools), [whiteboxgui](https://github.com/opengeos/whiteboxgui), [lidar](https://github.com/opengeos/lidar), [segment-geospatial](https://samgeo.gishub.org), [geoai](https://opengeoai.org), [GeoAgent](https://github.com/opengeos/GeoAgent), [HyperCoast](https://hypercoast.org), [geospatial](https://github.com/opengeos/geospatial), [geospatial-ml](https://github.com/opengeos/geospatial-ml), [pygis](https://github.com/opengeos/pygis), [open-buildings](https://github.com/opengeos/open-buildings),
- papers: [Wu 2026, GeoAI, JOSS](https://doi.org/10.21105/joss.09605); [Wu and Osco 2023, samgeo, JOSS](https://doi.org/10.21105/joss.05663); [Osco et al. 2023, SAM in remote sensing, IJAEOG](https://doi.org/10.1016/j.jag.2023.103540); [Wu 2021, lidar, JOSS](https://doi.org/10.21105/joss.02965),
- versions and dependencies from [PyPI](https://pypi.org), downloads from [pypistats](https://pypistats.org), stars from the GitHub API (31 October 2026),
- test data: 1 m DTM and 25 cm orthophoto from the WCS and WMS services of [GUGiK's Geoportal](https://www.geoportal.gov.pl),
- our test: GDAL 3.9.3 and SAGA 9.5.1 from a QGIS 3.40.2 installation, WhiteboxTools 2.4.0 through the whitebox 2.3.6 package, segment-geospatial 1.4.2 with PyTorch 2.14 (CUDA 12.6) on an RTX 4070 Ti card.
- The leafmap map screenshots and the result panels come from our scripts; the package diagram is for illustration only, and the charts are based on our measurements and the documentation.
