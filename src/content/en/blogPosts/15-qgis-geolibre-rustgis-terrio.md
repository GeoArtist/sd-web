---
id: 15
title: QGIS, GeoLibre, RustGIS and terrio - four GIS tools side by side. Which one for which job?
seoTitle: "QGIS, GeoLibre, RustGIS and terrio compared"
addDate: 2026-10-31
modifyDate: 2026-11-29
keywords:
    - land surveying
    - gis
    - qgis
    - geolibre
    - rustgis
    - terrio
    - gdal
    - open source
    - comparison
summary: "QGIS 4.2.3, GeoLibre 3.5, RustGIS 0.4 and terrio 0.5 side by side: features, uses, speed in our test, installation size, popularity and how the programs work together. A guide for people who work in QGIS"
seoDescription: "QGIS, GeoLibre, RustGIS and terrio side by side: features, uses, speed in our test and how they work together. A guide for people who work in QGIS."
thumbnail: /images/blog/thumbnails/qgis-vs-geolibre-rustgis-terrio-thumbnail.jpg
thumbnailAlt: "four program windows with different maps connected by lines, thumbnail"
---

**Four GIS tools 🧭** side by side: QGIS, the standard for open source desktop GIS, and three projects from the opengeos organization that we have covered separately over the past few weeks. Each of the three has just received a new version: RustGIS 0.4.0 came out on 25 October, terrio 0.5.0 a day earlier, GeoLibre 3.5.2 on 28 October, while QGIS 4.4 was announced for 30 October and had not yet appeared at the time of writing (31 October).

We compare features, uses, speed (with our own test), installation size, popularity, and how data and projects move between the programs. We are not looking for a winner, only for an answer to the question of which tool to choose for a particular goal.

![four tiles: the QGIS 4.2 splash screen, three-dimensional buildings of Manhattan in GeoLibre, a globe and AI assistant in RustGIS, and the terrio banner - project materials](/images/blog/images/15/four-tools-collage.jpg)
________________________________________

### 🗂️ Four tools in one paragraph each
- **QGIS 4.2.3** - a complete desktop GIS developed since 2002 under the GPL. Editing, cartography, a print layout, over 1000 algorithms from GDAL, GRASS and SAGA, over 4200 Python plugins, QGIS Server and the field apps QField and Mergin Maps. The current version, 4.2.3, dates from 25 September 2026. The long-term release (LTR) is still 3.44, and the first LTR of the 4.x line will only be 4.4.4 in March 2027.
- **GeoLibre 3.5.2** - a GIS in the browser that runs the same code on the desktop, on a phone and in Jupyter. Data stays on the user's computer, analyses are computed by Whitebox compiled to WebAssembly, and SQL is handled by DuckDB. MIT licence. Details are in our post [GeoLibre - GIS in the browser](/blog/12-geolibre-vs-qgis).
- **RustGIS 0.4.0** - a native desktop GIS written in Rust, with a ribbon interface like ArcGIS Pro, a browser version and a command engine that lets you control the program from the command line, Python and an AI assistant. Apache 2.0 licence. We described it in [RustGIS - a lightweight desktop GIS in Rust](/blog/13-rustgis-vs-qgis).
- **terrio 0.5.0** - not a program but a library and command-line tool for reading, converting and reprojecting data: a replacement for GDAL, PROJ and PDAL in their most common tasks, without C libraries. MIT licence. More in [terrio - GDAL without GDAL](/blog/14-terrio-vs-qgis).

The author of the last three projects is Dr Qiusheng Wu of the University of Tennessee, and they are written mainly with the help of an AI model under human supervision, as the author states in every README. Since October 2026 QGIS has not accepted code written with the help of AI into its main repository. These are two radically different development models, and it shows in the pace of change and in maturity.
________________________________________

### 📅 What has changed since our posts?
Articles from a week ago already need updating:
- **GeoLibre 3.5.0 (25 October)** - maps drawn in other coordinate reference systems, including polar grids for the Arctic and Antarctic as well as the Moon and Mars; editing of ArcGIS data with templates and contingent values; organization geocoders; interactive story maps with autoplay; ArcGIS VTPK and TPKX packages, MBTiles in the web version, COPC, LAZ and EPT point clouds from STAC catalogues; multi-threaded geoprocessing in WebAssembly with SIMD; the AI assistant can enable a plugin by itself and use its tools. The release brought together 65 changes from 13 people. Two days later came 3.5.1 with loops and branches in Model Builder (iterating over features and rasters, a conditional switch) and information about the map's CRS for plugins, and on 28 October the 3.5.2 bug-fix release (TMS-style tile addresses with `{-y}`, Python methods outside Jupyter).
- **RustGIS 0.4.0 (25 October)** - a map that can be rotated and tilted, with draping over terrain; Esri File Geodatabase read without GDAL; live reading of MySQL, MariaDB, SQL Server and Azure SQL tables; **opening QGIS projects as maps together with QML layer styles**; COG output; a time slider and data cubes with trends (Mann-Kendall test, Sen's slope); **vertex editing**, spatial join, zonal statistics, IDW and ordinary kriging, geodesic buffers; label classes and labels along lines; layout export to SVG; AI agents with skills and subagents. Two gaps we pointed out a week ago (no vertex editing and no spatial join) have been closed.
- **terrio 0.5.0 (24 October)** - geometry operations (buffer, overlay, dissolve, geometry repair), contour lines, zonal statistics, SQL queries, a GRIB driver, multi-threaded WebAssembly. Following criticism, the benchmarks against GDAL were withdrawn and replaced with more modest, verified figures. We described this in the update to post no. 14.
- **QGIS** - version 4.4.0 was scheduled for 30 October 2026, but on 31 October the download page still offers 4.2.3 and 3.44.15 LTR. The first LTR of the 4.x line will be 4.4.4 in March 2027, and until then 3.44 LTR is recommended for production work.
________________________________________

### 🔄 Update of 29 November 2026: QGIS 4.4
QGIS 4.4.0 reached the project's repository on 20 November 2026, three weeks after the original date, together with the 3.44.16 bug-fix release. The rest of this post describes the situation as of 31 October; here we gather what has changed since then.
- **Availability** - on 29 November the QGIS download page still lists 4.2.3 as the current version and 3.44.15 as the LTR. The 4.4.0 release is tagged in the repository, but installers have not yet been announced on the site.
- **LTR not until March** - 4.4 is the candidate for the long-term release. According to the schedule it will reach the LTR repositories as 4.4.4 on 26 March 2027, together with QGIS 4.6.0. In October the team gave the date as 5 March. Until then the long-term release is still 3.44.
- **DB Manager moved out of the program** - the built-in database manager has been removed. In its place QGIS shows a message with a link to the community plugin `db_manager_community`. If you work with PostGIS through DB Manager, you should install it after moving to 4.4.
- **Hydrology without SAGA** - QGIS has gained its own versions of SAGA tools: channel network and drainage basins, D8 flow direction, Strahler order, catchment area and thin plate spline interpolation. In our test from the post on [Python packages from opengeos](/blog/16-opengeos-python-packages), SAGA from QGIS 3.40.2 was 6 to 16 times slower than Whitebox at hydrology. We have not yet timed the new algorithms.
- **Data** - GeoJSON export now has a choice of profiles, including RFC 7946 and JSON-FG (we explained how RFC 7946 differs from the older GeoJSON variant in the post on [spatial data formats](/blog/18-spatial-data-formats)). XYZ tiles can be saved to GeoPackage and in WebP format, and a new algorithm cleans polygon coverages (it requires GEOS 3.14).
- **Cartography and 3D** - rasters can be drawn as a vector field (arrows, streamlines, wind barbs), 3D symbology can be created from existing 2D symbology, and the labels of selected features are highlighted on the map.
- **Automation** - the Model Designer suggests matching algorithms, `qgis_process` lets you specify a user profile, and QGIS Server offers JSON-FG and a time dimension in OGC API Features.

For our comparison this changes little. The speed test concerned GDAL from QGIS 3.40.2 and remains valid, and we do not know the size of the 4.4 installer, because the files are not yet on the download page. QGIS remains the tool of first choice.

The other three tools have new versions too: on 29 November the current ones are GeoLibre 3.11.0, RustGIS 0.8.0 and terrio 0.10.0. The most important change concerns RustGIS. According to its release notes, it has had a Polish interface since version 0.5.0, and since 0.8.0 it stores each layer in its own coordinate reference system and downloads datum shift grids on demand. Those were our two main reservations in this post (vectors only in WGS 84 and no Polish interface). We have not tested these versions yet, so the feature matrix and the assessment below describe RustGIS 0.4.
________________________________________

### 🧩 Functionality: who has what on board
The matrix below is our own assessment based on the projects' documentation and our earlier posts. A green circle means a full feature, yellow a partial one or one available through add-ons, and grey means it is missing.

![feature matrix of the four programs in fourteen categories, from graphical interface to maturity - for illustration only, based on documentation](/images/blog/images/15/four-tools-feature-matrix.jpg "full")

The most important differences for a QGIS user:
- **Coordinate reference systems** - QGIS has full PROJ: every CRS, datum transformations, datum shift grids, layers in their own systems. RustGIS still keeps vectors in WGS 84 and reprojects only rasters and the map view by EPSG code, and itself says that this "covers mapping and most analysis but not survey-grade work in a local datum". Since version 3.5 GeoLibre can draw the map in other systems, but the project itself admits that QGIS leads in projection edge cases. terrio, as a library, has 6354 systems from the EPSG database and datum shift grids, and in our test from post no. 14 the results for PL-1992 and PL-2000 were identical to PROJ's.
- **Formats and databases** - QGIS reads everything GDAL/OGR supports and edits data directly in PostGIS, SpatiaLite, Oracle and SQL Server. GeoLibre has PostGIS and SQL Server on the desktop, RustGIS has read-only access to databases, and terrio does not support databases at all. On the other hand, all three new tools read cloud formats (COG, GeoParquet, FlatGeobuf, PMTiles, Zarr) with their own code, also in the browser.
- **Editing** - QGIS has complete digitizing with topological editing and geometry checking. GeoLibre and RustGIS have the basics: creating, moving, splitting, merging, and since version 0.4 also vertices in RustGIS. terrio does not edit, it only processes.
- **Cartography and printing** - the QGIS print layout with atlas, rule-based renderers and data-defined overrides remain out of reach for the rest. GeoLibre and RustGIS have layouts with a legend, scale bar and map series, and since 0.4 RustGIS also has label classes and SVG export, but these are first versions.
- **Analysis** - QGIS, GeoLibre and RustGIS each have over 1000 tools, but from different sources: QGIS from GDAL, GRASS and SAGA, the other two from Whitebox. Whitebox is strong in terrain, hydrology, LiDAR and imagery; QGIS is strong in vector and network analysis and spatial statistics. terrio has what GDAL and PDAL have, plus basic geometry operations since version 0.5.
- **Scripts and extensions** - QGIS means PyQGIS, the Python console and thousands of plugins. RustGIS and terrio were designed from the start so that every function works from the command line, from Python and through an MCP server for AI agents. GeoLibre has plugins in TypeScript and a Jupyter widget. None of the three new programs will run QGIS plugins.
- **AI assistant** - GeoLibre and RustGIS have one built in (with your own API key), terrio has an MCP server. In QGIS this is the role of plugins, which we described in [Artificial intelligence in QGIS](/blog/11-ai-plugins-qgis).
________________________________________

### 💼 Uses: which tool for which job
If you work in QGIS, you do not have to change anything. There are, however, situations in which one of the three new tools will get the job done faster:
- **Showing results to a client or a public authority** - GeoLibre: a project as a link or a single HTML file that the recipient opens in a browser. It imports `.qgz` projects with styles, so a map prepared in QGIS does not need to be styled again.
- **A computer without administrator rights, a Chromebook, a tablet** - GeoLibre or RustGIS in the browser. Nothing is installed, and the data never leaves the device.
- **A quick look at cloud data** - Sentinel-2 scenes from AWS, Overture buildings, an orthophoto in COG: all three new tools read them in chunks, without downloading. It can be done in QGIS too (GDAL through `/vsicurl/`), but it takes more clicking.
- **Batch maps and conversions in scripts** - RustGIS (`rustgis-cli render`) for PNG and PDF maps without a program window, terrio for conversion, reprojection and COG in a CI pipeline or on a server without GDAL. The QGIS counterpart is `qgis_process`, which in our test below needed several seconds just to start.
- **LiDAR and DTM from GUGiK (Poland's Head Office of Geodesy and Cartography) in a script** - terrio: `terrio grid` makes a DTM from ground points, `terrio dem` makes hillshades and slopes from ASCII Grid sheets. In QGIS these are the same operations through PDAL and GDAL, only with an interface. We wrote about point cloud products in [DTM, DSM and nDSM](/blog/3-dtm-dsm-ndsm) and [LiDAR point cloud classification](/blog/10-lidar-classification-qgis).
- **Switching from ArcGIS Pro** - RustGIS with its ribbon, ModelBuilder and Esri vocabulary. For someone losing their ArcGIS licence, the barrier to entry may be lower than in QGIS.
- **AI agents working on data** - through MCP, RustGIS and terrio give the assistant a set of described commands instead of arbitrary Python code, with history and undo.

Conversely, this is what we still use QGIS for: survey documentation and work in PL-2000, editing in PostGIS, maps for print, network analysis, everything that relies on plugins, and any work that has to look the same a year from now.
________________________________________

### ⚡ Speed: our test of GDAL versus terrio
Of the four tools, only terrio can be fairly measured in the same way as QGIS, because QGIS uses GDAL for processing. So we compared **GDAL 3.9.3 from a QGIS 3.40.2 installation** (with PROJ 9.5.0) with **terrio 0.5.0** on a computer with a Ryzen 7 5700X processor (16 threads), an SSD and Windows 11. GDAL was given multi-threading (`-multi`, `NUM_THREADS=ALL_CPUS`), and we ran each command three times and took the median. The data: a subset of a Sentinel-2 scene over Warsaw (2398 by 2339 pixels, three bands) from our test in post no. 14, and a Natural Earth layer with the boundaries of the world's administrative units (4596 polygons, 36 MB in Shapefile).

![bar chart with the times of eight operations in GDAL and terrio: warp, conversion to COG, Shapefile to GeoPackage and GeoParquet conversions, and info - our measurement](/images/blog/images/15/gdal-vs-terrio-benchmark.jpg "full invert")

What this shows:
- **Rasters: terrio is 50-120 per cent faster.** Nearest-neighbour warp to PL-1992 took 0.26 s instead of 0.40 s, conversion to COG 0.17 s instead of 0.38 s. The nearest-neighbour warp and COG results were **identical to the pixel** (verified with `gdalinfo -checksum` checksums). The only difference in the COG: terrio's overviews differ in size by one pixel.
- **Reprojection with bilinear interpolation gives different pixels.** In this method each new pixel is a weighted average of the four nearest pixels of the original, and the result differs slightly between the two programs. The time was 0.28 s versus 0.46 s, but the checksums differ, and the mean band brightness deviates in the fourth decimal place. This is the same discrepancy that the author's new benchmarks detected and that is described in issue no. 253.
- **Vectors: a draw.** Shapefile to GeoPackage 0.30 s versus 0.33 s, to GeoParquet 0.32 s versus 0.27 s, Poland's sixteen voivodeships to PL-1992 0.23 s versus 0.17 s. With files of tens of megabytes, process start-up and writing to disk matter more than the engine. Feature counts and extents were identical, although terrio writes the geometry type in GeoPackage as "any" instead of "polygon".
- **File description with statistics: GDAL is faster** (0.07 s versus 0.19 s).
- **The same warp through `qgis_process`** from QGIS 3.40.2 took 6.6 s, and reprojecting a vector layer with the `native:reprojectlayer` tool took from 6.7 to 13 s. The result was identical to plain GDAL. The difference is the start-up time of the QGIS environment, which dominates in a single task and stops mattering in a model with dozens of steps.

The most interesting result came from reprojecting the whole world to the equidistant cylindrical system **EPSG:4087**: the feature counts matched, but the Y coordinate of Warsaw differed by **25 kilometres**. The reason is not a bug in either tool. Up to version 9.7 PROJ calculated this projection with a spherical formula, and in version 9.8.0 it added an ellipsoidal formula in line with EPSG method 1028, while terrio has mirrored PROJ 9.8.1 since 21 October. Our GDAL from QGIS 3.40.2 has PROJ 9.5.0. The lesson for QGIS users: **the same EPSG code can give different coordinates depending on the PROJ version in your installation**, and when exchanging data between programs it is worth verifying a few check points. For PL-1992 and PL-2000 both versions calculate the same.

Caveats: this is a measurement on one computer, with a GDAL older than the one in QGIS 4.2 and four versions older than in the terrio author's benchmark harness (3.13.3). terrio's advantage in rasters is consistent with its own corrected benchmarks (1.2-1.65 times on a 40-core Xeon), and in our case it came out slightly larger, probably because the older GDAL makes poorer use of threads.

GeoLibre and RustGIS run mainly in the browser and on the graphics card, so they cannot be measured with the same script. From the documentation and earlier tests: GeoLibre 3.5 sped up geoprocessing thanks to multi-threaded WebAssembly with SIMD, and the limit is still the memory of the browser tab (remote vector files and local COGs up to 2 GiB). RustGIS itself says that it does not publish benchmarks against QGIS and advises: "try your own data in both".
________________________________________

### 📦 Size and installation
For an administrator, or for someone on a slow connection, this matters:

![bar chart of Windows installer sizes: QGIS 610 MB, GeoLibre 45 MB, RustGIS 33 MB, terrio 16 MB - data from the download servers](/images/blog/images/15/installer-sizes.jpg "invert")

- **QGIS 4.2.3** - the MSI installer for Windows is 610 MB, the DMG image for macOS 1.6 GB, and once installed the program takes up about 2.9 GB (measured for QGIS 3.40.2). Inside are Python, Qt, GDAL, GRASS and SAGA, which is why it "can do everything" once installed.
- **GeoLibre 3.5.2** - the Windows installer is 45 MB, the Android app 55 MB, and the web version requires no download at all. On the desktop some tools (conversions, AI segmentation, PostGIS) use an optional Python process.
- **RustGIS 0.4.0** - Windows installer 33 MB, portable ZIP 47 MB, Python package 18 MB. Formats it does not read itself become available once GDAL or DuckDB is installed.
- **terrio 0.5.0** - a single executable in a 16 MB archive, a Python package that depends only on NumPy and affine, and a JavaScript library of 4 MB compressed.

Small files come at a price: GeoLibre and RustGIS split their features into "our own code" and "if you have GDAL installed", so before deployment you need to check the list of formats for your platform. QGIS does not have this problem.
________________________________________

### 📈 Adoption: who uses it
Figures from 31 October 2026 (GitHub, PyPI):
- **QGIS** - about 14,700 stars on GitHub, about 840 people in the repository's history, 24 years of releases, over 4200 plugins, documentation translated into dozens of languages, including partly into Polish.
- **GeoLibre** - about 8300 stars after five months, 85 contributors, about 2400 downloads of the Python package in the last week, 21 open issues, 21 interface languages, Polish not among them.
- **RustGIS** - about 2200 stars after three weeks, 47 contributors, about 500 downloads of the Python package a week, 66 open issues, 18 interface languages, Polish not among them.
- **terrio** - about 220 stars after seventeen days, 12 contributors, about 1000 downloads from PyPI in the last week (largely from automated CI jobs), 12 open issues.

Stars measure interest, not production use. We still have not found any opinions in Polish on any of the three new tools, and the English-language reviews (GIS Tuto, It's FOSS, Hacker News) agree: interesting, developing fast, not yet ready for production.
________________________________________

### 🔀 How to combine them with QGIS
The good news: all four tools read and write the same open formats, so data moves between them without conversion: GeoPackage, GeoParquet, FlatGeobuf, Shapefile, GeoJSON, KML, GPX, CSV and GeoTIFF (including COG). Projects and styles are harder:
- **GeoLibre** imports `.qgs` and `.qgz` projects with layers, groups and styles, and exchanges styles through QML and SLD. It does not write projects in the other direction.
- **RustGIS 0.4** opens a QGIS project as a map and applies QML styles, listing what it drew differently. It does not save QGIS projects. The project's comparison page still claims in its questions section that QGIS projects cannot be opened, because it has not kept up with the release.
- **terrio** has no projects or styles, but it has the same option names as `gdalwarp` and `ogr2ogr`, so commands from the Processing Toolbox in QGIS carry over almost one to one.

A sensible arrangement, and the one we use ourselves: QGIS for the actual work, terrio for preparing data in scripts, GeoLibre for showing results, RustGIS as a testing ground for automation and AI agents.
________________________________________

### ⚠️ What to watch out for
- **Pace of change** - GeoLibre releases a new version every week, RustGIS and terrio every few days. The documentation cannot keep up (we found contradictions in RustGIS and terrio ourselves), and training from a month ago may be out of date.
- **Coordinate reference systems in RustGIS** - vectors in WGS 84 without datum shift grids. For surveying work in PL-2000 this is disqualifying.
- **Differences in results** - reprojection with bilinear interpolation in terrio gives different pixels from GDAL's, and EPSG:4087 shows that even two versions of PROJ can differ by kilometres. Compare critical operations between tools.
- **Browser memory** - GeoLibre and the web version of RustGIS have a ceiling in the form of the tab's memory. Large local files are still the domain of the desktop.
- **API keys** - the AI assistants in GeoLibre and RustGIS send layer names, field names and the rows they read to the model provider. In RustGIS, according to a review of version 0.3, the key was stored on disk unencrypted.
- **No Polish interface** in any of the three new tools.
- **Code written mainly by AI** - the author states this openly and tests the code, but the long-term maintenance of three large projects by one person is an open question.
________________________________________

### Summary 🎯
- **QGIS 4.2** remains the tool of first choice: full PROJ, editing in databases, cartography, plugins and 24 years of maturity. None of the three new tools tries to replace it, and each says so directly.
- **GeoLibre 3.5.2** is the best way to show the results of work in QGIS without installing anything, and it also works on a phone without a separate app.
- **RustGIS 0.4** closed two big gaps in a week (vertices, spatial join) and opens QGIS projects, but vectors in WGS 84 still rule it out for survey work.
- **terrio 0.5** was **50-120 per cent faster than GDAL in raster operations** in our test, and on a par in vector ones. The output pixels were identical, except when reprojecting with bilinear interpolation. It is a candidate to replace GDAL in scripts and on servers, not to replace QGIS.
- The installers of the new tools are 16-45 MB versus 610 MB for QGIS, but some features only become available once GDAL is installed or in the desktop version.
- The best strategy for today: stay in QGIS and pick the new tools for specific tasks. In a quarter's time, after QGIS 4.4 and further opengeos releases, this comparison will need updating.
________________________________________

### 📚 Sources
- our posts: [GeoLibre](/blog/12-geolibre-vs-qgis), [RustGIS](/blog/13-rustgis-vs-qgis) and [terrio](/blog/14-terrio-vs-qgis),
- [GeoLibre 3.5.0-3.5.2 release notes](https://github.com/opengeos/GeoLibre/releases) and [GeoLibre compared with other programs](https://geolibre.app/comparison/),
- [RustGIS 0.4.0 release notes](https://github.com/opengeos/RustGIS/releases/tag/v0.4.0), [RustGIS and QGIS - the authors' comparison](https://rustgis.app/comparison/qgis/) and the [RustGIS data documentation](https://rustgis.app/user-guide/data/) (coordinate reference systems),
- [terrio 0.5.0 release notes](https://github.com/opengeos/terrio/releases/tag/v0.5.0), [terrio benchmarks after the correction](https://terrio.opengeos.org/benchmarks/), issues [no. 149 on ellipsoidal projections](https://github.com/opengeos/terrio/issues/149) and [no. 253 on differences from GDAL](https://github.com/opengeos/terrio/issues/253),
- [QGIS 4.4 changelog](https://changelog.qgis.org/en/version/4.4/), [QGIS releases in the repository](https://github.com/qgis/QGIS/releases) and the [QGIS download page](https://qgis.org/download/) (as of 29 November 2026), plus the release notes of [GeoLibre](https://github.com/opengeos/GeoLibre/releases), [RustGIS](https://github.com/opengeos/RustGIS/releases) and [terrio](https://github.com/opengeos/terrio/releases) from November 2026,
- [QGIS release schedule](https://qgis.org/resources/roadmap/) and the [QGIS blog on the change to the LTR schedule](https://blog.qgis.org/2026/10/03/release-schedule-changes-for-next-qgis-ltr/),
- [QGIS download server](https://download.qgis.org/downloads/) (installer sizes), [PyPI statistics](https://pypistats.org/) and the GitHub API (stars, contributors, issues),
- test data: [Natural Earth, Admin 1 - States, Provinces](https://www.naturalearthdata.com/) and a Sentinel-2 scene (Copernicus) from the AWS Earth Search archive.
- The collage at the top is made up of project materials (the QGIS 4.2 splash screen from the qgis/QGIS repository, screenshots from the GeoLibre and RustGIS READMEs, the terrio banner). We updated the test chart, the feature matrix and the size chart on 31 October 2026.
