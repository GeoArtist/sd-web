---
id: 14
title: terrio - GDAL without GDAL. A spatial data library in Rust and its place alongside QGIS
seoTitle: "terrio - a Rust GIS library without GDAL"
addDate: 2026-10-26
modifyDate: 2026-10-26
keywords:
    - land surveying
    - gis
    - terrio
    - qgis
    - gdal
    - rust
    - lidar
summary: "terrio 0.5 - a free library and command-line tool in pure Rust for reading, converting and reprojecting rasters, vectors and point clouds. Features, installation, tests on Polish coordinate reference systems, drawbacks and a comparison with QGIS"
seoDescription: "terrio 0.5 is a free Rust tool for converting and reprojecting rasters, vectors and point clouds. Installation, tests, drawbacks and a comparison with QGIS."
thumbnail: /images/blog/thumbnails/terrio-vs-qgis-thumbnail.jpg
thumbnailAlt: "terminal window with raster data, vector data and a point cloud flowing out of it into files, thumbnail"
---

**terrio 🧰** is the third project we have covered in two weeks from the same stable as [GeoLibre](/blog/12-geolibre-vs-qgis) and [RustGIS](/blog/13-rustgis-vs-qgis), but it is a completely different kind of thing. It is not a program with a map and buttons. It is a **library and command-line tool for reading, writing, converting and reprojecting spatial data**: rasters, vectors and point clouds. It is written in pure Rust, with no C libraries, so it builds anywhere Rust runs, including the browser.

If that role sounds familiar, it should. It is exactly what **GDAL** does, the library that QGIS, ArcGIS, rasterio, PostGIS and most of the GIS world are built on. terrio is not trying to replace all of GDAL. It wants to provide GDAL's most commonly used functions where installing GDAL is a problem, and to produce **exactly the same results**.

In this article we look at what terrio can do, how it handles Polish coordinate reference systems, where it makes sense and how it differs from QGIS. We wrote this on 25 October for version **0.5.0**.

![terrio banner: shaded relief and the tagline "Geospatial data I/O in pure Rust" - source: opengeos/terrio repository](/images/blog/images/14/terrio-banner.jpg)
________________________________________

### 🧭 Where did terrio come from?
The author is once again **Qiusheng Wu** of the University of Tennessee, and the project is developed by the **opengeos** organization under the **MIT** licence. terrio was created as the data layer for GeoLibre and RustGIS: both programs needed format readers that work without GDAL, including in WebAssembly. The starting point was the `wbraster`, `wbvector` and `wbprojection` libraries from the whitebox_next_gen project by John Lindsay (the author of WhiteboxTools). terrio's author writes that testing them against GDAL revealed pixel decoding errors and lost georeferencing, so he wrote his own drivers for the key formats and reported the problems upstream.

Timeline:
- **14 October 2026** - first commit and version 0.1.0,
- **15 October** - 0.1.1 (the first on PyPI) and 0.2.0 with datum shift grids, E57 and PLY files, PDAL filters and a rasterio-compatible API,
- **17 October** - 0.3.1: streaming processing of large files, multi-threaded GeoParquet writing, HDF-EOS5 files,
- **20 October** - 0.3.2, the first version with prebuilt executables and a one-line installer,
- **22 October** - 0.4.0 and 0.4.2: an MCP server for AI agents, its own WKT 2 reader, ESRI codes in `.prj` files, more projections ported from PROJ, packages for Arch Linux (AUR) and Fedora (COPR),
- **24 October** - **0.5.0**: a GRIB driver, geometry operations (buffer, overlay, dissolve, geometry repair), contour lines, zonal statistics, SQL queries, multi-threaded WebAssembly and files over 4 GB in the browser, more point cloud filters.

After eleven days the repository has around 180 stars and 17 forks, still an order of magnitude fewer than GeoLibre or RustGIS. This is a tool for developers and data administrators, not for every GIS user. As with those projects, the author states in the README that the code is written **mainly with the help of the Claude Opus 5.5 model** under human supervision. The difference is that here every result is compared with GDAL, PROJ and PDAL on real files, and discrepancies are treated as bugs.
________________________________________

### ⚙️ How does it work under the hood?
- **Pure Rust** - no C dependencies: there is no need to install GDAL, PROJ, GEOS or SQLite. A single executable, a Python package with only two small dependencies (NumPy and affine) and an npm package for the browser.
- **One data model** - the `open()` function recognizes the format from the file's contents and reads rasters and vectors into a common model, so converting between any two formats is a single call.
- **GDAL as the reference** - every driver and operation is compared in CI with GDAL 3.12 on real files (Natural Earth, USGS 3DEP, Sentinel-2, NASA products, OpenStreetMap). The conformance report covers more than 40,000 cases: in version 0.5.0, 39,999 were identical, 65 within tolerance and 4 different, all four in the coordinate transformation tests. A week earlier there were 48 differences, so fixes are coming quickly.
- **Its own EPSG table** - terrio ships with 6354 geographic and projected systems from the EPSG database, together with the operations GDAL picks for each of them, and projection formulas ported to Rust from PROJ. Transformations to and from WGS 84 agree with GDAL to within a centimetre.
- **Datum shift grids** - since version 0.2.0 terrio has read NTv2, GTX and GeoTIFF grids from the PROJ CDN and applied them the way PROJ does, also in WebAssembly. Since 0.5.0 it fetches them over the network in chunks and can chain transformations through several intermediate coordinate reference systems, just like PROJ. The "Why terrio?" page still claims that grids are not supported, so the documentation is lagging behind the code.
- **Cloud data read in place** - COG, PMTiles, Zarr, COPC and EPT are fetched in chunks over HTTP, from S3, Google Cloud Storage and Azure. Other formats are downloaded in full first.
- **Two explicit non-goals** - terrio does not mirror the GDAL API one to one and does not include database drivers (PostGIS, Oracle, SQL Server). Formats that require closed SDKs (MrSID, ECW) will not be added either.

For formats that terrio does not read (HDF4, NITF, File Geodatabase) there is an optional **GDAL backend**: the only C dependency, disabled by default, which requires building from source with GDAL 3.4 or later installed.
________________________________________

### 📦 Installation
terrio has four "faces", and each is installed differently:
- **Command line** - one line: on Linux and macOS `curl -LsSf https://terrio.opengeos.org/install.sh | sh`, on Windows `powershell -ExecutionPolicy ByPass -c "irm https://terrio.opengeos.org/install.ps1 | iex"`. The script downloads a static executable for your platform (Linux x86_64 and ARM64, macOS Intel and Apple Silicon, Windows x64 and ARM64), checks its SHA-256 sum and puts it in `~/.local/bin`. You need neither Rust nor Python. Alternatives: `pip install terrio` (which also installs the command), `uv tool install terrio`, `cargo binstall terrio-cli` or compiling with `cargo install terrio-cli` (Rust 1.90 or later). There is a `terrio-bin` package in the AUR for Arch Linux and a COPR repository for Fedora, both updated with every release.
- **Python** - `pip install terrio`. There are prebuilt wheels for Linux (glibc and musl), macOS and Windows, for Python 3.10 or later. All you need is NumPy and the small `affine` package. There is also a wheel for Pyodide, that is, Python in the browser.
- **JavaScript** - `npm install terrio-js`: the library compiled to WebAssembly for browsers and Node.js. Files are opened from bytes, because WebAssembly has no file system.
- **Rust** - `cargo add terrio`.

The project site also has a **Playground**: terrio in the browser, where you can drag in your own GeoTIFF, GeoPackage, zipped Shapefile or LAZ file and view its description, convert it or transform coordinates. The first visit downloads about 4 MB, and your files never leave your computer.

![Playground page in the terrio documentation: a file drop area, sample data and a coordinate transformation form - screenshot from terrio.opengeos.org](/images/blog/images/14/terrio-playground-screenshot.jpg)
________________________________________

### 📂 Formats
In version 0.5.0 the `terrio formats` command lists 51 drivers:
- **28 raster** - GeoTIFF and COG (every compression, including LERC, JPEG XL and LZMA), JPEG 2000, Zarr v2 and v3 with GeoZarr, netCDF (read and write), HDF5 (read), **GRIB 1 and 2** (read, its own Rust driver since 0.5.0, important for meteorological data), ERDAS Imagine (read), GeoPackage tiles, PMTiles, MBTiles, VRT, STAC mosaics and tiled assets, ENVI, Esri BIL/FLT, **Esri ASCII Grid and XYZ** (the formats in which GUGiK, Poland's Head Office of Geodesy and Cartography, publishes its DTM), GRASS grids, Surfer, PCRaster, SAGA, Idrisi, ER Mapper, DTED, PNG and JPEG with a world file,
- **17 vector** - GeoPackage (with R-tree filtering and in-place updates), GeoParquet, FlatGeobuf, Shapefile, GeoJSON and GeoJSONSeq, TopoJSON, CSV with XY or WKT columns, KML/KMZ, GML, GPX, MapInfo TAB/MIF, OpenStreetMap PBF and XML (read), PMTiles, MBTiles and MVT vector tiles,
- **6 point cloud** - LAS 1.0-1.4 (all point formats, extra bytes, waveforms), LAZ, COPC, EPT (read in place, locally and remotely), PLY and E57.

Vectors can also be exchanged with the Arrow ecosystem: a layer turns into a GeoArrow table and back without an intermediate file, which connects terrio with GeoPandas, Polars and DuckDB.

What is missing compared with GDAL: File Geodatabase, HDF4, NITF, MrSID, ECW and all databases. This is the part of GDAL's 200-plus drivers that stays behind the optional backend. DXF and DWG drivers are already in the code on the main branch, but did not make it into the 0.5.0 release.
________________________________________

### 🧮 Operations: GDAL tools under new names
terrio's commands correspond one to one to GDAL tools, and the options have the same names written with hyphens:
- **`terrio info`** - `gdalinfo` and `ogrinfo`, with `--json`, `--stats` and a histogram,
- **`terrio convert`** - `ogr2ogr`: format conversion, `--where` filter, `--select` column selection, `--spat` extent, `--t-srs` reprojection, appending to an existing GeoPackage,
- **`terrio translate`** and **`terrio warp`** - `gdal_translate` and `gdalwarp`: subsets, type conversion, scaling, overviews, COG output, reprojection with resampling (nearest, bilinear, cubic, average, mode), cutline,
- **`terrio mosaic`** - `gdalbuildvrt` and `gdal_merge.py`,
- **`terrio rasterize`** and **`terrio polygonize`**,
- **`terrio dem`** - `gdaldem`: hillshade (including multidirectional), slope, aspect, colour relief, TRI, TPI, roughness,
- **`terrio calc`**, **`terrio proximity`**, **`terrio sieve`** - map algebra, distance maps, classification clean-up,
- **`terrio crs`** - `gdalsrsinfo` and `gdaltransform`, including heights and coordinate epochs,
- **`terrio grid`** - the counterpart of PDAL's `writers.gdal`: point cloud to raster (max, min, mean, IDW, TIN) with a class filter,
- **`terrio filter`** - PDAL filters in Rust: SMRF, CSF and PMF ground classification, outlier removal, height above ground, cropping, normals, and since 0.5.0 also DBSCAN clustering, covariance features, the local outlier factor (LOF), colouring points from a raster and attributes from polygons.

Version 0.5.0 added what was most lacking when we wrote the first version of this article, namely **vector operations and analyses that combine rasters with vectors**. They were built in response to a user request submitted on 23 October and were released a day later:
- **`terrio buffer`, `overlay`, `dissolve`** - buffer (planar, in the units of the layer's CRS), polygon overlay (intersection, union, difference, symmetric difference) and dissolving by attributes,
- **`terrio centroid`, `singlepart`, `vertices`** - centroids, splitting multipart geometries, vertices as points,
- **`terrio is-valid`, `make-valid`, `clean`** - geometry validity report, repair and topology cleaning (snapping to a grid, duplicates, closing rings),
- **`terrio contour`** - contour lines from a raster, the same algorithm as in GDAL,
- **`terrio zonal-stats`** - zonal statistics for polygons from multiple bands and rasters, with CRS conversion,
- **`terrio sample`** and **`terrio footprint`** - sampling rasters at points and the exact outline of a raster's valid data,
- **`terrio sql`** - SELECT queries with WHERE, ORDER BY and LIMIT on vector layers.

The author compared each of these operations with GDAL and GEOS: overlay and dissolve are within a relative tolerance of 1e-7, buffers within 5e-4 (because arcs are approximated by line segments). The operations are planar, so a buffer on a WGS 84 layer is calculated in degrees.

In Python the same operations are functions whose arguments are named like the CLI options. For people who write in rasterio there is the `terrio.rio` module: scripts work after changing a single import line, and since 0.5.0 there is also a `terrio-rio` command, the counterpart of rasterio's `rio`. For xarray there is `terrio.xarray` with methods familiar from rioxarray. There is also an **MCP server** (`terrio mcp`), which lets an AI assistant (Claude Code, Cursor, VS Code) call these commands on your files, asking before every write operation.
________________________________________

### 🧪 Our test: Warsaw, PL-1992 and PL-2000
We installed terrio 0.3.2 with `pip` on an ordinary Windows laptop and checked what matters most to users in Poland: coordinate reference systems.
- **Transforming a point in Warsaw** (21.0122° E, 52.2297° N) from WGS 84 to **PL-1992 (EPSG:2180)** and to **PL-2000 zone 7 (EPSG:2178)**. The results from terrio and the pyproj library (that is, PROJ) agreed **to the last decimal place**, at the level of tenths of a micrometre.
- **`terrio info`** on a Sentinel-2 scene from 28 September 2026, stored as a COG in a public AWS archive: a full description of the file (10,980 by 10,980 pixels, EPSG:32634, overviews, nodata) in 1.3 seconds, without downloading the image.
- **`terrio translate --projwin`** cut a rectangle over central Warsaw (2398 by 2339 pixels) out of this file. It took 37 seconds, because the tiles for the subset (17 MB once saved) had to come from a server in the USA.
- **`terrio warp --t-srs EPSG:2180`** reprojected the subset to PL-1992 in **0.4 seconds**, and **`terrio convert -f COG`** saved it as a COG with Deflate compression in 0.5 seconds.

The result of the warp is shown below. Note the slight rotation of the image: that is precisely the difference between UTM zone 34N and PL-1992.

After version 0.5.0 came out we repeated the test. The PL-1992 and PL-2000 coordinates matched the earlier ones digit for digit, and warping the same subset took 0.3 seconds.

![Sentinel-2 scene over Warsaw after reprojection to PL-1992 with terrio warp - our result](/images/blog/images/14/terrio-warp-warsaw-pl1992.jpg)
________________________________________

### ⚡ Performance: a lesson in humility in four days
The first version of this article included a chart of the project's benchmarks: converting an 800-megabyte GeoTIFF to COG in 1.5 s instead of 21 s, a warp in 2.2 s instead of 16.4 s, a hillshade in 0.6 s instead of 4.6 s, in other words an advantage of 1.1 to 13.6 times over GDAL 3.12.2. **We removed that chart because the author withdrew those tables.** Here is what happened:
- **On 23 October** a user going by julsbreakdown noticed that GDAL had been measured with its default settings, so single-threaded in most operations, while terrio used all 40 threads. Once the thread counts were evened out, GDAL's time for the COG conversion dropped from 21.4 s to 2.35 s, level with terrio (2.45 s).
- **On 24 October** the user geoffhtaylor3d added three more objections: GDAL was measured at a thread count at which (according to the author's own notes) it is slower, the script never compared the results of the two tools, so "fast and wrong" also counted as success, and the `--threads` option did not limit all of terrio's threads.
- The same day the author withdrew the tables and published a new method: each tool is tuned separately at a budget of 1, 2, 4, 8, 16 and 40 processors, results are compared pixel by pixel and feature by feature **before** a time is accepted, and rows measured on a busy machine are not given a ratio.

The new figures (GDAL 3.13.3, terrio 0.5.0) are far more modest. Of 22 cases only 8 passed all the gates, and in those terrio is **1.2 to 1.65 times** faster: describing a GeoPackage file 1.56, raster subset 1.21, nearest-neighbour warp 1.48, a mosaic of four tiles 1.45, GeoPackage to GeoParquet 1.48, GeoJSON to Shapefile 1.60, describing a remote COG 1.32, a window from a large mosaic 1.65. Several spectacular results, such as a hillshade in 0.5 s instead of 4 s, were excluded because the output pixels differ from GDAL's. The author has collected these differences (COG overviews, reprojection with bilinear interpolation, slope) in a separate issue for investigation. In two cases GDAL was faster, including raster polygonization.

There are two takeaways for the reader. terrio really is fast, especially in memory, but not by an order of magnitude, and the benchmark thread is the best proof that the project responds to criticism within hours and corrects itself in public.
________________________________________

### 💼 Where exactly can you use it?
- **Conversions in CI and on servers without GDAL** - turning Shapefile into GeoPackage or GeoParquet, clipping and reprojecting in a GitHub Actions pipeline, in a serverless function or in a small Docker container. One static file of a dozen or so megabytes instead of an image with GDAL and its dependencies.
- **Publishing data in cloud formats** - `terrio convert -f COG` and writing PMTiles from rasters or vectors are the way to maps that can be displayed without a map server, for example in GeoLibre or on your own website.
- **LiDAR from GUGiK without PDAL** - with a classified LAZ file, `terrio grid --class 2 --stat idw` makes a DTM from the ground points, `--stat max` makes a DSM from all points, and the difference (`terrio calc`) gives a vegetation height model. We wrote about these products in [DTM, DSM and nDSM](/blog/3-dtm-dsm-ndsm) and [Canopy Height Model](/blog/8-canopy-height-model). An unclassified point cloud can first be run through `terrio filter smrf`, a classic (non-AI) ground classification algorithm. We described the neural network approach in [LiDAR point cloud classification](/blog/10-lidar-classification-qgis).
- **DTM from GUGiK** - terrio reads ASCII Grid and XYZ files natively, so you can produce hillshades, slopes and sheet mosaics (`terrio dem`, `terrio mosaic`) without first converting the files in QGIS. There is more on using DTMs in [DTM and its uses](/blog/2-dtm-usage).
- **Vegetation indices in a script** - `terrio calc` with Sentinel-2 bands computes NDVI exactly as `gdal_calc.py` does, and STAC lets you point to a scene by its address instead of downloading it by hand. For the theory, see [Vegetation indices](/blog/5-vegetation-indexes).
- **Browser applications** - the `terrio-js` package lets you load a zipped Shapefile, GeoPackage or GeoTIFF on the user's side, without sending the file to a server, and transform the coordinates straight away. This is an interesting option for geoportals with an "upload your own data" feature.
- **Python without GDAL version conflicts** - anyone who has struggled to install rasterio and fiona in one environment will appreciate a package that depends only on NumPy and affine. rasterio scripts will run once the import is changed.
- **AI assistants working on files** - the MCP server gives an agent a set of safe, well-described tools instead of arbitrary Python code. We wrote about agents in QGIS in [Artificial intelligence in QGIS](/blog/11-ai-plugins-qgis).
________________________________________

### ⚖️ terrio and QGIS - how do they differ?
This is like comparing a hammer with a workshop, so let us first establish what we are comparing. **QGIS** is a complete program with a map, editing, cartography and thousands of plugins, which uses GDAL to read data, PROJ for coordinate reference systems and PDAL for point clouds. **terrio** is a replacement for those three libraries within a narrow scope, with no graphical interface at all. Everything else follows from that:
- **Interface** - QGIS has a map, panels and dialogs. terrio has a command line, Python, JavaScript, Rust and an MCP server. You will not see your data in it, except through the Playground or in GeoLibre or RustGIS, which use it.
- **Formats** - through GDAL, QGIS reads over 200 formats and databases. terrio has 51 drivers and no databases. On the other hand, most of them also work in the browser.
- **Coordinate reference systems** - QGIS has full PROJ. terrio has 6354 EPSG systems with GDAL's operations, datum shift grids and geoids, and in our test it was identical to PROJ for PL-1992 and PL-2000. The edge-case bugs reported a week ago (ESRI codes in `.prj` files, systems without a code in WKT, writing WKT) were fixed in version 0.4.0.
- **Analysis** - QGIS has GRASS, SAGA, its own algorithms and plugins. terrio has what GDAL and PDAL have (conversions, warp, mosaics, rasterization, terrain analysis, map algebra, point cloud filters), and since 0.5.0 also basic vector operations: buffer, overlay, dissolve, geometry repair, contour lines, zonal statistics and sampling. These are planar operations on one or two layers, without the depth of GRASS or QGIS plugins.
- **Automation** - QGIS has `qgis_process`, PyQGIS and the Model Designer, but needs QGIS installed, which means hundreds of megabytes with Qt and Python. terrio is a single file and works where QGIS cannot be set up: in a serverless function, on an ARM router, in the browser.
- **Performance** - after the benchmarks were corrected, terrio's advantage over GDAL (and so over the GDAL tools in QGIS Processing) in the verified cases is 1.2-1.65 times, not up to 13.6 times as in the first tables. On a laptop with a few cores the difference will be smaller still.
- **Maturity** - QGIS is 24 years old, GDAL more than 25. terrio is less than two weeks old. Tens of thousands of conformance tests is a lot, but "consistent with GDAL on test files" is not the same as "proven on data from all over the world".
- **Licence** - QGIS is under the GPL, GDAL under MIT/X, terrio under MIT. For anyone embedding the library in their own product, terrio and GDAL are equivalent in this respect.

In practice terrio does not compete with QGIS but with what QGIS has under the hood. A sensible arrangement looks like this: terrio prepares the data (conversion, reprojection, COG, DTM from LAZ) in scripts and on the server, while QGIS views it, edits it and turns it into a map. Both read the same GeoPackage, GeoParquet, FlatGeobuf and GeoTIFF files, and if you know the `gdalwarp` and `ogr2ogr` options, you already know terrio's.
________________________________________

### 💬 What do users say?
The project has not appeared on Hacker News or Reddit, but a conversation has started in the repository, and a substantive one:
- **Feature request** (23 October) - the user MayureshPadalkar asked for contour lines, centroids, buffers, overlay, dissolve, geometry repair, zonal statistics and raster sampling. The whole list went into version 0.5.0 the next day.
- **Benchmark criticism** (23 and 24 October) - two users showed that the comparison with GDAL was unfair (threads, no verification of results). The author thanked them, withdrew the tables and within a few hours published a new method with far more modest figures. Details are in the performance section.
- **Performance issue** (the author, 15 October) - an honest list of the weaknesses of version 0.2.0: `info` 25 times slower on a large GeoPackage, 16 GB of memory when writing GeoJSON, no support for the 15-bit GeoTIFF samples from Sentinel-2. All fixed in 0.3 and 0.4.
- **Open issues** - 3, including an umbrella issue about differences from GDAL's results found by the new benchmarks. A week earlier there were 11, mainly about coordinate reference systems, and all of them have been closed.
- **Documentation** - very extensive for a project two weeks old (pages on every format, benchmarks with raw samples in JSON, a conformance report, migration from GDAL and rasterio), but contradictory in places, as with the datum shift grids.
- **Competition** - the author himself points to **OxiGeo** (formerly OxiGDAL), another pure Rust implementation of GDAL, and to the GeoRust libraries as "excellent building blocks" without a layer to tie them together.

There are no opinions in Polish. As far as we know, our test of the Polish coordinate reference systems is the first to be published.
________________________________________

### ⚠️ Limitations you should know about
- **It is not a GIS program** - there is no map, editing or cartography. For that you have QGIS, GeoLibre or RustGIS.
- **No databases** - PostGIS, Oracle and SQL Server are outside the project's scope.
- **Only basic geometric analysis** - buffer, overlay and dissolve are planar and work on one or two polygon layers. There are no spatial joins with attributes, no network analysis and no geodesic buffers in metres on WGS 84 data.
- **Closed and exotic formats** - File Geodatabase, HDF4, NITF, MrSID and ECW only through the optional GDAL backend built from source.
- **Differences from GDAL's results** - the new benchmarks found pixel discrepancies in COG overviews, reprojection with bilinear interpolation and slope, as well as differences in field types when converting Shapefile to GeoPackage. The author is looking into them, but until they are explained it is worth comparing the results of critical operations with GDAL.
- **WebAssembly** - no HTTP client in Pyodide (you have to download files yourself). The full `terrio-js` module weighs 16 MB (4 MB with Brotli compression), while the slimmed-down `terrio-js/core`, without GeoParquet, point clouds and scientific formats, is 9 MB. Multi-threading works only on pages with cross-origin isolation, and files over 4 GB require a separate memory64 module.
- **Pace of change** - nine releases in eleven days. The documentation and benchmarks go out of date within days, as we found out for ourselves with this article.
- **One author and AI** - almost all the code comes from one person working with an AI model. The conformance tests are extensive, but the long-term maintenance of such a project is an open question.
________________________________________

### 🚀 How to get started
1. Install the command with one line (the script for your system) or `pip install terrio`.
2. Check a file you have to hand: `terrio info data.gpkg` or `terrio info file.tif --stats`.
3. Try remote data without downloading it: `terrio info` with the address of any COG, such as a Sentinel-2 scene on AWS.
4. Transform the coordinates of a known point to your CRS: `terrio crs EPSG:4326 --to EPSG:2180 21.0122 52.2297` and compare with QGIS or pyproj.
5. Do your first conversion: `terrio convert data.shp data.gpkg --t-srs EPSG:2180`.
6. If you have a LAZ file from GUGiK: `terrio info file.laz --stats`, then `terrio grid file.laz dtm.tif --tr 1 --stat idw --class 2`.
7. Open the results in QGIS and compare them with what GDAL gives you there. This is still version 0.x, and the new benchmarks showed that the results of some operations differ from GDAL's.
________________________________________

### Summary 🎯
- **terrio** is a library and command-line tool in pure Rust for reading, converting and reprojecting rasters, vectors and point clouds, under the MIT licence, without GDAL or other C libraries.
- It has **51 drivers, commands compatible with GDAL and PDAL, 6354 EPSG systems with datum shift grids**, and since version 0.5.0 also buffers, layer overlay, contour lines and zonal statistics, plus packages for Python, JavaScript and AI agents through MCP.
- In our test **transformations to PL-1992 and PL-2000 were identical to PROJ's**, and warping a Sentinel-2 scene to PL-1992 took 0.3-0.4 seconds.
- Weaknesses: **no interface and no databases, only basic geometric analysis**, a narrower set of formats than GDAL, two weeks of existence, code written mainly by AI, and benchmarks that shrank after community criticism from "13 times faster" to "1.2-1.65 times faster".
- In relation to QGIS it is not a competitor but **a candidate to replace GDAL where GDAL cannot be installed**: in CI, serverless and the browser. QGIS remains the tool for viewing, editing and maps.
________________________________________

### 📚 Sources
- [opengeos/terrio repository](https://github.com/opengeos/terrio),
- [terrio.opengeos.org documentation](https://terrio.opengeos.org/), including the pages [Why terrio?](https://terrio.opengeos.org/why-terrio/), [Installation](https://terrio.opengeos.org/installation/), [Formats](https://terrio.opengeos.org/formats/), [Coordinate Systems](https://terrio.opengeos.org/crs/) and [Coming from GDAL](https://terrio.opengeos.org/gdal/),
- [the project's benchmarks after the 24 October correction](https://terrio.opengeos.org/benchmarks/) and the [GDAL conformance report](https://terrio.opengeos.org/conformance/),
- GitHub issues: [no. 67 on performance with large files](https://github.com/opengeos/terrio/issues/67), [no. 212 on GDAL's thread count](https://github.com/opengeos/terrio/issues/212), [no. 246 on inflated benchmarks](https://github.com/opengeos/terrio/issues/246), [no. 253 on differences from GDAL's results](https://github.com/opengeos/terrio/issues/253) and [no. 211 requesting vector operations](https://github.com/opengeos/terrio/issues/211),
- [release notes 0.1.0-0.5.0](https://github.com/opengeos/terrio/releases),
- [terrio Playground in the browser](https://terrio.opengeos.org/playground/),
- [the OxiGeo project](https://github.com/conbrad/oxigeo), another implementation of GDAL in Rust.
- The banner comes from the project's repository, the Playground screenshot from the documentation. The image of Warsaw is our own result of processing a Sentinel-2 scene (Copernicus, AWS Earth Search archive) in terrio 0.3.2 on 21 October 2026, repeated in terrio 0.5.0 on 25 October.
