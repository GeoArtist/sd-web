---
id: 18
title: Spatial data formats - from Shapefile and GeoTIFF to GeoParquet, COG and DuckDB
seoTitle: "GIS data formats: Shapefile, GeoParquet, COG"
addDate: 2026-11-29
modifyDate: 2026-11-29
keywords:
    - land surveying
    - gis
    - spatial data formats
    - shapefile
    - geopackage
    - geojson
    - geoparquet
    - vortex
    - flatgeobuf
    - geotiff
    - cog
    - las
    - laz
    - postgis
    - duckdb
    - gugik
summary: "More than seventy spatial data formats and databases in one place: vectors, rasters, point clouds, tiles and databases. For each one, the pros, cons, uses and programs that read it, plus our own measurements of size and speed on GUGiK data."
seoDescription: "More than seventy spatial data formats and databases: pros, cons, uses and the programs that read them, plus our own measurements of size and speed."
thumbnail: /images/blog/thumbnails/spatial-data-formats-thumbnail.jpg
thumbnailAlt: "the same terrain as vector data, a raster and a point cloud, thumbnail"
---

**The spatial data format 🗂️** decides whether a file will open for its recipient, how much space it takes up and whether anyone will still be able to read it in ten years. In our test the same buildings from BDOT10k (Poland's Database of Topographic Objects) took up anywhere from 8 to 255 MB. The only difference was the file format.

We have gathered more than seventy formats and databases in one place: vector, raster, point clouds, tiles and spatial databases, from Shapefile of the 1990s to GeoParquet 2.0 of November 2026. For each one we say what it is for, what is good about it, where it falls short and which programs read it. At the end there is a cheat sheet on what to choose in typical situations. The test figures come from our own measurements on BDOT10k, a digital terrain model (DTM) and an orthophoto from GUGiK (Poland's Head Office of Geodesy and Cartography) for the area around Kazimierz Dolny.

![the same piece of terrain near Kazimierz Dolny in three data models: a vector map with BDOT10k buildings and roads, a 25 cm orthophoto and a 1 m digital terrain model, with close-ups below showing building vertices, image pixels and cells with elevations - our own work based on GUGiK data](/images/blog/images/18/vector-raster-models.jpg "full")
________________________________________

### 🧭 Vector, raster and the rest
All the formats in this post belong to one of five families:
- **Vector** - features described by coordinates: points, lines and polygons, each with a row of attributes. This is how buildings, parcels and road centrelines are stored.
- **Raster** - a grid of cells (pixels) of a fixed size. Each cell holds a value: a colour in an orthophoto or an elevation in a digital terrain model. We wrote about orthophoto bands in [Orthophoto and the NIR band](/blog/4-ortophotomap-nir), and about elevation models in [DTM, DSM and nDSM](/blog/3-dtm-dsm-ndsm).
- **Point cloud** - millions of XYZ points from laser scanning, each with a class and a return intensity.
- **Tiles** - data cut into small squares at several levels of detail, prepared for fast display on a web map.
- **Spatial database** - not a file but a system that keeps geometries in tables and answers SQL queries.

Three terms come up throughout the text:
- **Open and proprietary formats** - an open format has a public specification, often as a standard of the OGC (Open Geospatial Consortium), and anyone can write a program that reads it. A proprietary one depends on the vendor's library.
- **GDAL** - an open source library through which QGIS, GeoPandas and many other programs read files. If GDAL has a driver for a format, QGIS will usually open it too.
- **Cloud-native format** - a file laid out so that a program downloads only the fragment it needs over the network, not the whole thing. This is done with HTTP range requests.

![diagram of the five format families described in the post: vector, raster, point clouds and 3D, tiles and databases, each divided into classic and modern, cloud-native formats - for illustration only](/images/blog/images/18/spatial-formats-map.jpg "full invert")
________________________________________

### 📁 Classic vector formats
#### Shapefile (.shp)
Shapefile is an Esri format from the 1990s, publicly described in 1998. It is actually a set of files: geometry (.shp), index (.shx), attributes (.dbf), coordinate reference system (.prj) and character encoding (.cpg).
- **Pros** - practically every GIS program opens it, which is why it is still the most common exchange format.
- **Cons** - field names of up to 10 characters, at most 255 fields, a 2 GB limit on each component file, one geometry type per layer, no null value (NULL) and no field for a date with a time. Losing one file from the set breaks the whole thing.
- **When** - when the recipient explicitly asks for it or has older software.
- **Read by** - QGIS, ArcGIS and GDAL.

#### GeoPackage (.gpkg)
GeoPackage is an OGC standard (version 1.4 was published in February 2024) and a single SQLite database file. It holds multiple vector layers, raster tiles and ordinary tables.
- **Pros** - one file, long field names, full data types, a spatial index, support for arcs. It is the default vector format in QGIS.
- **Cons** - only one process can write at a time, so a file on a network drive will not replace a database for a team. After data is deleted the file does not shrink until you run the `VACUUM` command.
- **When** - the default choice for work on your own computer and for handing data over.
- **Read by** - QGIS, ArcGIS Pro, GDAL, GeoPandas.

#### GeoJSON (.geojson)
GeoJSON is a text format based on JSON, described in RFC 7946 from 2016.
- **Pros** - human-readable and convenient in the browser and in APIs. OGC API Features services, among others, respond with it.
- **Cons** - the standard allows only WGS 84 (longitude and latitude). The file is large and slow to read, and without an index an extract costs almost as much as the whole.
- **Watch the CRS** - by default GDAL writes the older 2008 variant and leaves the source coordinate reference system in the file, for example PL-1992. QGIS will open such a file, but a tool that sticks strictly to RFC 7946 may not recognize the CRS.
- **Variants** - GeoJSONSeq (.geojsonl, one feature per line, RFC 8142), convenient for streaming and appending, and TopoJSON, which stores shared boundaries once. GDAL reads TopoJSON but does not write it.

#### KML and KMZ
KML (zipped: KMZ) is an XML format known from Google Earth, now an OGC standard (version 2.3 from 2015). It supports only WGS 84 and stores feature styles in the file. KMZ is a ZIP archive with a KML file and icons. It is well suited to showing data to someone without a GIS program. In our test it was the slowest to read.

#### GML (.gml, .xml)
GML is an OGC and ISO standard (ISO 19136): an XML grammar on which each domain builds its own application schema.
- **Pros** - it precisely describes the data structure and the relationships between features. In Poland it is the format for official data exchange: GUGiK publishes GML schemas for BDOT10k and EGiB (the land and building register), among others.
- **Cons** - verbose and slow. The ordinary GML driver in GDAL reads only what can be reduced to simple features. There is a separate GMLAS driver for complex schemas.
- **Read by** - QGIS and GDAL.

#### The other vector formats in brief
- **GPX** - XML for GPS receivers: waypoints, routes and tracks in WGS 84, version 1.1 from 2004. By default GDAL skips fields outside the standard.
- **DXF and DWG** - Autodesk's CAD formats. DXF has a published specification and GDAL reads it without add-ons. DWG is closed and requires the ODA libraries. Neither stores a coordinate reference system, and GDAL puts all features into a single "entities" layer.
- **CSV with WKT** - a text table with geometry stored as WKT, that is, text such as `POINT(21.95 51.32)`. The binary equivalent is WKB, used inside databases and GeoParquet. Even a spreadsheet will open a CSV, but the file does not store column types or the coordinate reference system.
- **MapInfo TAB and MIF/MID** - proprietary formats of the MapInfo program (now owned by Precisely) without a complete official specification. GDAL reads and writes them. Text fields have a fixed width, 254 characters by default.
- **File Geodatabase (.gdb)** - a folder of Esri files, a proprietary format. By default it holds up to 1 TB per dataset and lets one person edit at a time. GDAL reads it, and since version 3.6 also writes it, so QGIS will open a geodatabase without ArcGIS.
- **Personal and mobile geodatabase** - the older geodatabase in an Access file (.mdb) is no longer supported in ArcGIS Pro. The newer mobile geodatabase (.geodatabase) is a single SQLite file of up to 2 TB.
- **OSM PBF (.osm.pbf)** - a binary dump of OpenStreetMap data. GDAL reads it and splits it into five fixed layers.
________________________________________

### ☁️ Modern vector formats
#### FlatGeobuf (.fgb)
FlatGeobuf is a binary format with a built-in spatial index (specification 3.0.1).
- **Pros** - a program can read an extract from it without loading the rest, also over the network. In our test a 2 by 2 km extract loaded faster than from any other format.
- **Cons** - no compression, one layer per file and no in-place editing: a change means writing the file again.
- **When** - a large layer placed on a file server, from which the map fetches whatever is visible on the screen.
- **Read by** - GDAL since 3.1, QGIS since 3.16, GeoServer, PostGIS since 3.2.

#### GeoParquet (.parquet)
GeoParquet is Apache Parquet, a columnar analytical format, with a description of geometry added. Columnar means that the values of one column lie next to each other. This makes them compress well, and a program reads only the columns it asks for.
- **Versions** - 1.0 from September 2023, 1.1 from June 2024 (which added a column with the bounding box of each feature, speeding up spatial filtering) and 2.0 from 5 November 2026. Version 2.0 is based on the GEOMETRY and GEOGRAPHY types that Parquet itself has had since release 2.11 of March 2025.
- **Pros** - in our test the smallest file and almost the fastest read. It is also supported by data warehouses and analytical engines.
- **Cons** - it is a format for reading and analysis, not for editing feature by feature. Support depends on the version and on how the program was built: the GDAL driver requires the Arrow library, and according to user reports some QGIS packages for Linux do not include it.
- **Version 2.0 is very new** - GeoPandas 1.2 already reads and writes it but still writes 1.1 by default. DuckDB writes version 1 by default, and the GDAL 3.13 documentation does not mention version 2.0 yet. For exchanging data, 1.1 is the safer choice today.
- **Read by** - GeoPandas, DuckDB, GDAL since 3.5, QGIS (through GDAL), ArcGIS Pro, BigQuery.

#### GeoArrow and Feather
GeoArrow and Feather come from Apache Arrow, a columnar in-memory data format. GeoArrow (version 0.2 from May 2025) describes how to store geometries in it, and Feather is that memory written to disk. In GeoPandas the `to_feather` and `read_feather` methods handle this.
- **Pros** - the fastest write and read in our test.
- **Cons** - a larger file than GeoParquet, and the Arrow driver in GDAL is described as experimental. It is a good working format between processing stages, not an archive.
- **What about GeoFeather** - a separate Python package called geofeather is obsolete. Its functions went into GeoPandas 0.8, the repository was archived in 2024, and `read_feather` cannot read its files. Anyone looking for "GeoFeather" should now use Feather from GeoPandas or GeoParquet.

#### Vortex (.vortex)
Vortex is a new columnar file format under the Apache 2.0 licence, a competitor to Parquet. The company Spiral donated it to the Linux Foundation, where it is an incubation-stage project. Version 0.95.0 came out on 25 November 2026, and the file layout has been stable since version 0.36.0. It made it into this overview because it already supports geometry, although still experimentally.
- **Pros** - according to the project's own benchmarks, reading individual rows is 67 times faster than from Parquet and a full read more than 7 times faster, with a file 3 per cent smaller. The `vortex-spatial` package adds geometry types compatible with GeoArrow (points, lines, polygons and their multi-part versions) and WKB. It stores a bounding box for each chunk of the file, so a spatial query skips chunks that certainly do not match.
- **Cons** - GDAL has no Vortex driver, so neither QGIS nor any other GDAL-based program will open the file. The spatial part is described as experimental and the way it is stored may still change. Calculations are done on a plane, without CRS transformations, and the bounding boxes do not replace a spatial index.
- **When** - for now, for experiments in analytical pipelines. GeoParquet remains the better choice for data exchange and archiving.
- **Read by** - libraries for Rust, Python (`vortex-data`), Java, C and C++, and among engines DuckDB (the `vortex` extension), DataFusion, Spark and ClickHouse.
- **We did not measure it** - Vortex is not part of our test below. The DuckDB extension is available only for Linux and macOS, and we ran the test on Windows.
________________________________________

### 🧪 Our test: the same buildings in twelve formats
We took the BDOT10k buildings layer for Puławy County: 60,453 polygons with 19 attributes, in PL-1992. We saved it in twelve formats and measured the size and the load time (median of three reads in GeoPandas).

![two bar charts for twelve vector formats: size on disk from 8.1 MB for GeoParquet to 255.1 MB for MapInfo TAB, and load time of the whole layer from 0.07 s for Feather to 5.58 s for KML - our measurement](/images/blog/images/18/vector-formats-benchmark.jpg "full invert")

What this shows:
- **Size varies more than thirtyfold.** GeoParquet took up 8.1 MB, File Geodatabase 22.7 MB, GeoPackage 34.6 MB, GeoJSON 67.6 MB, Shapefile 113.9 MB and MapInfo TAB 255.1 MB.
- **Columnar formats load in a fraction of a second.** Feather 0.07 s and GeoParquet 0.08 s, GeoPackage 0.77 s, Shapefile 1.13 s, GeoJSON 2.82 s, KML 5.58 s.
- **An extract shows what an index is for.** A 2 by 2 km window with 350 buildings: FlatGeobuf 0.011 s, GeoPackage and GeoParquet 0.024 s each, Shapefile 0.29 s, and GeoJSON 2.2 s, not much less than the whole file.
- **Once zipped, the differences almost disappear.** All twelve sets then fall between 5.6 and 9.1 MB. The advantage of GeoParquet is that its compression is built in and it can be read without unpacking.
- **Shapefile loses information.** GDAL cut 11 of the 19 attribute names to 10 characters (`POCZATEKWERSJIOBIEKTU` became `POCZATEKWE`) and saved dates with a time as text.
- **SQL without importing.** DuckDB calculated the total area of all the buildings straight from the GeoParquet file in 0.03 s.

We also checked GUGiK's official files. The same buildings layer takes up 34.8 MB in GeoPackage, 91.2 MB in GML and 230.1 MB in Shapefile, of which 219 MB is the .dbf attribute table. The whole county package, once unpacked, is 238 MB in GeoPackage, 523 MB in GML and 1.34 GB in Shapefile. On top of that, GUGiK's Shapefile has its own abbreviated field names (`POCZ_WERSJ`), so a script written for the GeoPackage will not work on the Shapefile of the same layer.

This is a measurement on one dataset and one computer. A layer of points without attributes or a road network will give different proportions.
________________________________________

### 🖼️ Classic raster formats
#### GeoTIFF (.tif)
GeoTIFF is a TIFF image with georeferencing stored in the file's tags, an OGC standard in version 1.1 from 2019.
- **Pros** - practically every GIS program opens it. It supports lossless compression (LZW, DEFLATE, ZSTD, LERC) and lossy compression (JPEG, WebP), internal tiles and pyramids (overviews in GDAL), which are reduced copies of the image for fast previews.
- **Cons** - classic TIFF ends at around 4 GB, and larger files need the BigTIFF variant. GDAL's defaults are no compression and storage in strips, so a GeoTIFF saved without extra options is often needlessly large.
- **When** - the default format for any raster.
- **World file** (.tfw, .jgw, .wld) - six numbers in a text file next to the image. This is an older way of georeferencing, with no information about the coordinate reference system.

#### ASCII GRID (.asc) and ASCII XYZ
ASCII GRID and ASCII XYZ are rasters stored as text. An .asc file has a short header and rows of numbers, while in XYZ each cell takes a separate line with its coordinates and value. GUGiK provides its DTM sheets in the ARC/INFO ASCII GRID format.
- **Pros** - readable in a text editor, and any GDAL-based program will read them.
- **Cons** - large and slow. The .asc sheet we downloaded had no coordinate reference system recorded, because that information needs a separate .prj file. You have to know the CRS and set it by hand.

#### The other classic rasters in brief
- **ERDAS Imagine (.img)** - an older format from remote sensing software. GDAL reads and writes it.
- **ENVI (.dat with an .hdr header)** - raw binary data and a description in a text file.
- **JPEG 2000 (.jp2)** - wavelet compression, lossy or lossless. Sentinel-2 imagery is distributed in this format, each band in a separate file. The open source GDAL driver (JP2OpenJPEG) does not write floating-point numbers, so our DTM could not be saved in it.
- **ECW and MrSID** - proprietary wavelet formats from Hexagon and Extensis. To read them GDAL needs the vendor's libraries, which the default build does not include. Writing ECW requires a paid licence, and MrSID is read-only in GDAL. If you receive data in these formats, we advise converting it to GeoTIFF straight away.
- **DTED and SRTM HGT** - elevation model formats. DTED is a military specification with three levels of detail, and HGT files are SRTM mission tiles named after the coordinates of their corner.
- **Esri Grid** - a folder of .adf files. GDAL only reads it.
- **PNG and JPEG with a world file** - scans and basemaps. There is no coordinate reference system in the file.
________________________________________

### 🌐 Cloud-native and multidimensional rasters
#### COG (Cloud Optimized GeoTIFF)
COG is an ordinary GeoTIFF with tiles and pyramids arranged so that a program downloads only the fragments it needs over the network. It has been an OGC standard since 2023, and GDAL has had a separate COG driver since version 3.1.
- **Pros** - backward compatibility: any program that reads GeoTIFF will also open a COG. The same file works from disk and from the cloud.
- **Cons** - editing in place breaks the file layout, so after changes you write it again. Pyramids make the file larger: in our test the DTM as a COG took up 11.9 MB versus 8.4 MB without pyramids.
- **When** - orthophotos and terrain models shared over the network or kept in the cloud.

#### VRT
VRT is GDAL's virtual raster: a small XML file that points to other files. It lets you put together a mosaic of hundreds of sheets without copying data. It works as long as the source files stay where the paths point.

#### NetCDF, HDF5 and GRIB
NetCDF, HDF5 and GRIB store multidimensional data: many variables, height levels and time steps in one file. NetCDF is developed by Unidata, GRIB is the World Meteorological Organization's format for weather data, and HDF5 is a general container for scientific data. GDAL reads all three, and also writes NetCDF and GRIB2.

#### Zarr and GeoZarr
Zarr and GeoZarr are multidimensional arrays cut into compressed chunks, each of which is a separate object. This layout suits object storage in the cloud and libraries such as xarray.
- **Status** - the Zarr 3 specification was adopted in 2023. GeoZarr, the conventions for storing a coordinate reference system and georeferencing in Zarr, is still a draft OGC standard.
- **Read by** - GDAL since 3.4, ArcGIS Pro, xarray.

#### LERC
LERC is Esri's compression under the Apache 2.0 licence. The user sets the largest permitted error in the values: zero means lossless storage, and one centimetre for a terrain model reduces the file by roughly half. The newer codecs JPEG XL, AVIF and HEIF already have drivers in GDAL.
________________________________________

### 🧪 Our test: the same raster in a dozen or so variants
We downloaded two sheets with the same sheet designation from GUGiK: a 1 m DTM in ASCII GRID and a 25 cm orthophoto. We saved each in a dozen or so combinations of format and compression.

![two bar charts of file sizes: a DTM sheet from 171.7 MB in ASCII XYZ to 3.6 MB in GeoTIFF with LERC compression, and an orthophoto sheet from 269 MB without compression to 14 MB in GeoTIFF with JPEG 85 compression - our measurement](/images/blog/images/18/raster-formats-benchmark.jpg "full invert")

- **Text costs the most.** The DTM sheet is 43.2 MB in ASCII GRID and 171.7 MB in ASCII XYZ. The same sheet as an uncompressed GeoTIFF takes up 26.2 MB, with ZSTD compression 8.2 MB, with LERC 6.8 MB, and as Zarr 6.7 MB. All these variants return identical values.
- **Reading differs even more.** The whole sheet loads in 1.14 s from ASCII GRID, 0.08 s from a ZSTD GeoTIFF and more than 20 s from ASCII XYZ. A window of 512 by 512 cells: 0.71 s versus 0.013 s.
- **A controlled error pays off.** LERC with an error of up to 1 cm gave 3.6 MB, twelve times less than the source file.
- **The GUGiK orthophoto is already well packed.** The sheet we downloaded is a GeoTIFF with tiles, nine pyramid levels and JPEG compression at quality 95. It takes up 39 MB, and 269 MB once unpacked to an uncompressed form.
- **Compress images with loss, but not measurements.** Lossless compression in GeoTIFF reduced the orthophoto to 106-128 MB, and JPEG at quality 85 to 14 MB, with an average difference of 2.2 brightness levels out of 255. That is usually enough for a basemap. For a terrain model JPEG compression is out of the question, because it changes the elevations.

We ran the lossless compression of the orthophoto on pixels already unpacked from JPEG, so these figures show proportions, not the size of the original data.
________________________________________

### 🛰️ Point clouds and 3D models
- **LAS (.las)** - a binary standard from the ASPRS organization. Each point has coordinates, an intensity, a return number and a class: 2 is ground, 3-5 vegetation, 6 buildings. Version 1.4 dates from 2011. In August 2025 LAS 1.5 was approved, which removes older point formats and leaves WKT as the only way to store the coordinate reference system. For now the PDAL documentation lists versions 1.0-1.4.
- **LAZ (.laz)** - LAS compressed losslessly with the LASzip library. According to its authors, the file is 7-20% of the original size. LiDAR data from GUGiK is downloaded as LAZ. We wrote about classifying such clouds in [LiDAR point cloud classification in QGIS](/blog/10-lidar-classification-qgis).
- **COPC (.copc.laz)** - a LAZ 1.4 file in which the points are arranged in an octree. It remains a valid LAZ file, and a viewer downloads only the points needed at a given zoom level. QGIS has read COPC from disk and over the network since version 3.26.
- **EPT (Entwine Point Tile)** - the same octree, but as a folder of files. COPC was modelled on it.
- **E57 (.e57)** - an ASTM standard for terrestrial scanners. Besides points it stores images. PDAL and CloudCompare read it.
- **PLY and XYZ text** - simple exchange formats. PDAL and CloudCompare read them.
- **3D Tiles and I3S** - two OGC community standards for streaming 3D models, meshes and point clouds in the browser. 3D Tiles is at version 1.1, and I3S, with its .slpk file package, comes from Esri. QGIS reads 3D Tiles partially.

Tools for working with point clouds include QGIS (since version 3.18), PDAL, CloudCompare, LAStools and ArcGIS Pro. In LAStools, laszip, las2las and lasinfo are among the open tools, while most of the processing tools require a licence.
________________________________________

### 🧱 Tiles: MVT, MBTiles and PMTiles
- **Mapbox Vector Tiles (MVT)** - a way of storing a single vector tile (specification 2.1). The coordinates are integers in the tile's grid, so it is a format for display, not for measurement.
- **MBTiles (.mbtiles)** - an SQLite database with raster (PNG, JPEG, WebP) or vector tiles. It supports only the Web Mercator projection.
- **PMTiles (.pmtiles)** - a whole tile set in one file, read with byte-range requests. All you need to do is put it on ordinary file hosting, with no tile server. The file is read-only, and an update means writing it again. MapLibre reads it through a plugin, and GDAL since version 3.8 (vector tiles only).
- **Tiles in GeoPackage** - the same .gpkg file can hold raster tiles alongside vector layers.
________________________________________

### 🗄️ Spatial databases
A file is no longer enough when several people edit the data at once, when you need permissions and a change history, or when analyses are easier to write in SQL.

#### PostGIS
PostGIS is an extension of the PostgreSQL database under the GPL licence. Version 3.7.0 came out on 30 October 2026 and works with PostgreSQL 14-19.
- **What it can do** - the geometry (plane) and geography (calculations on the spheroid by default, results in metres) types, rasters, topology, and GiST, SP-GiST and BRIN spatial indexes. Around it there are pgRouting (routes in a road network), pgPointcloud (point clouds) and MobilityDB (moving objects).
- **Pros** - many users write at the same time, and there are transactions, permissions and full SQL. QGIS, ArcGIS Pro, GDAL and GeoServer connect to it, while pg_tileserv, pg_featureserv and Martin publish tiles and services from it.
- **Cons** - it needs a server, an administrator and backups.
- **When** - a team's central database and the back end of a geoportal. PostGIS also underpins the data catalogue we described in our post about [GeoLens](/blog/17-geolens-spatial-data-catalog).

#### SpatiaLite
SpatiaLite is an SQLite extension: a spatial database in one file, with SQL functions and an index, without a server.
- **Cons** - one writer at a time and no arcs in geometry. The last stable release of the library (5.1.0) dates from August 2023.
- **And GeoPackage?** - it is also an SQLite file, but one that follows an OGC standard and stores geometry differently. GeoPackage is the default QGIS format today. SpatiaLite remains a good choice when you need spatial SQL functions in the file.

#### DuckDB
DuckDB is an analytical columnar database that runs inside a process, for example a Python script, by default without a server. Version 2.0.1 came out on 20 November 2026.
- **What it can do** - the GEOMETRY type has been built in since version 1.5. The `spatial` extension adds ST_ functions, CRS transformations, an R-tree index and reading of vector files through a built-in GDAL.
- **Pros** - SQL queries directly on Parquet and GeoParquet files, without importing. In our test, counting the buildings in a 2 by 2 km window took 0.009 s.
- **Cons** - only one process can write. Geometries are calculated on a plane, and the extension does not support rasters. According to the release announcement, older versions of the program will not open a database file saved in version 2.0. QGIS has no built-in connection to DuckDB: there is the QDuckDB plugin, which provides read-only layers.
- **When** - analysis of large tables on one computer, conversions, and joining spatial data with ordinary tables.

#### The other databases in brief
- **Oracle Spatial** - according to an Oracle announcement from December 2019, it is part of the database with no separate licence. QGIS, GDAL and ArcGIS connect to it.
- **SQL Server** - geometry and geography types since the 2008 release. Supported by QGIS, GDAL and ArcGIS.
- **MySQL and MariaDB** - a subset of the OGC standard. MySQL has supported coordinate reference systems and geographic calculations since version 8.0.
- **SAP HANA and IBM Db2** - have their own spatial types. Both can also store an Esri geodatabase.
- **Esri geodatabase (enterprise geodatabase)** - not a separate engine but a set of Esri system tables in an Oracle, SQL Server, PostgreSQL, Db2 or SAP HANA database. It adds versioning and work by multiple editors. The older name of this technology is ArcSDE.
- **BigQuery, Snowflake, Redshift, Databricks** - cloud data warehouses with spatial types. BigQuery has only the GEOGRAPHY type in WGS 84, while Snowflake and Redshift also have GEOMETRY. In Databricks the GEOMETRY type has been generally available since 2026, and GEOGRAPHY is still in preview.
- **Apache Sedona, SedonaDB and Iceberg** - Sedona adds spatial functions to Apache Spark, and SedonaDB (since September 2025) is a single-computer engine written in Rust. Version 3 of the Apache Iceberg table format has geometry and geography types. These tools rely largely on Parquet files.
- **MongoDB, Elasticsearch and OpenSearch** - store points and shapes, usually as GeoJSON, and answer questions such as "what lies within a radius".
- **Others** - CockroachDB (some of the PostGIS functions), ClickHouse (its own point and polygon types), H2GIS (an extension of the H2 database for Java), GeoMesa (spatio-temporal data on Accumulo, HBase and Kafka) and TimescaleDB combined with PostGIS.
________________________________________

### 🇵🇱 Which formats GUGiK provides data in
- **BDOT10k** - county packages in GML, GeoPackage and Shapefile. The last two formats were added in February 2024.
- **BDOO** (Database of General Geographic Objects) - GML.
- **PRG** (boundaries and addresses) - Shapefile and GML.
- **EGiB** (cadastral parcels and buildings) - GeoParquet and GeoPackage.
- **DTM** - sheets in ARC/INFO ASCII GRID, and the WCS service also returns GeoTIFF.
- **DSM** (digital surface model) - a WCS service in ARC/INFO ASCII GRID.
- **Orthophoto** - the sheet we downloaded is a GeoTIFF with JPEG compression and pyramids.
- **LiDAR data** - LAZ files.

Before any longer work it is worth converting this data: ASCII GRID sheets to GeoTIFF with lossless compression, and GML to GeoPackage or GeoParquet. QGIS and GDAL can do this, as can [terrio](/blog/14-terrio-vs-qgis), which we described earlier.
________________________________________

### 🧭 What to choose: a cheat sheet
- **Work in your own QGIS and handing data over** - GeoPackage.
- **The recipient asks for "shp"** - Shapefile, after checking field names and dates.
- **Web map** - GeoJSON for small layers, PMTiles or FlatGeobuf for large ones.
- **Analysis of large tables in Python or SQL** - GeoParquet and DuckDB.
- **Raster on disk** - GeoTIFF with compression: ZSTD, DEFLATE or LERC for values, JPEG for images.
- **Raster on the network or in the cloud** - COG.
- **Weather data and time cubes** - NetCDF or Zarr.
- **Point cloud** - LAZ for archiving, COPC for viewing.
- **Many editors and a geoportal** - PostGIS.
- **Exchange with a public authority** - GML following the schema in force.
- **Exchange with an architect or design engineer** - DXF with a note stating the coordinate reference system.
________________________________________

### ⚠️ What to watch out for
- **Coordinate reference system** - DXF, CSV, ASCII GRID without a .prj file and world files do not store it. GeoJSON according to the RFC, KML and GPX know only WGS 84. With data in PL-1992 and PL-2000 you have to give the recipient the CRS separately.
- **Field names and dates in Shapefile** - truncated names and dates turned into text only come to light at the recipient's end.
- **Lossy compression** - suitable for images, not for elevations and other measurements.
- **Proprietary formats** - ECW, MrSID and DWG depend on the vendor's libraries and may not open in a standard installation.
- **Very new versions** - GeoParquet 2.0, LAS 1.5 and DuckDB 2.0 files are newer than the software many recipients have. Before sending, it is worth asking what the recipient can open.
- **One file is not a database** - GeoPackage and SpatiaLite accept one writer at a time.
- **Our figures** - come from one layer, two sheets and one computer. They show orders of magnitude, not a ranking.
________________________________________

### Summary 🎯
- **GeoPackage and GeoTIFF** are the safe default formats: open, read by QGIS, ArcGIS Pro and GDAL, without the limitations of Shapefile and text files.
- **The format changes size and speed by an order of magnitude.** In our test the same buildings took up from 8.1 MB (GeoParquet) to 255.1 MB (MapInfo TAB), and the DTM sheet from 3.6 to 171.7 MB.
- **Cloud-native formats** (GeoParquet, FlatGeobuf, COG, COPC, PMTiles, Zarr) let you read a fragment of a file over the network. GUGiK already provides EGiB parcels and buildings in GeoParquet.
- **A database instead of a file** makes sense when a team edits the data (PostGIS) or when you analyse large tables in SQL (DuckDB).
- **Check new versions with the recipient**: GeoParquet 2.0, LAS 1.5 and DuckDB 2.0 are very new, and programs are only beginning to support them.
________________________________________

### 📚 Sources
- OGC and IETF standards: [GeoPackage 1.4](https://www.geopackage.org/spec140/index.html), [GeoTIFF 1.1](https://docs.ogc.org/is/19-008r4/19-008r4.html), [Cloud Optimized GeoTIFF](https://docs.ogc.org/is/21-026/21-026.html), [KML 2.3](https://docs.ogc.org/is/12-007r2/12-007r2.html), [GML](https://www.ogc.org/standards/gml/), [3D Tiles 1.1](https://docs.ogc.org/cs/22-025r4/22-025r4.html), [I3S 1.3](https://docs.ogc.org/cs/17-014r9/17-014r9.html), [RFC 7946 GeoJSON](https://www.rfc-editor.org/rfc/rfc7946), [RFC 8142](https://www.rfc-editor.org/rfc/rfc8142),
- GDAL driver documentation: [vector](https://gdal.org/en/stable/drivers/vector/index.html) and [raster](https://gdal.org/en/stable/drivers/raster/index.html) (limitations of Shapefile, GeoJSON, GML, DXF, CSV, MapInfo, OpenFileGDB, Parquet, Arrow, GTiff, COG, JPEG 2000, ECW, MrSID, Zarr, PMTiles),
- columnar and cloud-native formats: [GeoParquet releases](https://github.com/opengeospatial/geoparquet/releases) (2.0.0 of 5 November 2026), [Parquet geospatial types](https://parquet.apache.org/docs/file-format/types/geospatial/), [GeoArrow](https://geoarrow.org/format.html), [geofeather](https://github.com/brendan-ward/geofeather), [GeoPandas changelog](https://github.com/geopandas/geopandas/blob/main/CHANGELOG.md), [FlatGeobuf](https://github.com/flatgeobuf/flatgeobuf), [PMTiles](https://docs.protomaps.com/pmtiles/), [Mapbox Vector Tiles](https://github.com/mapbox/vector-tile-spec/tree/master/2.1), [MBTiles](https://github.com/mapbox/mbtiles-spec), [Zarr](https://zarr.dev/), [GeoZarr](https://geozarr.org/), [LERC](https://github.com/Esri/lerc), [QGIS issue no. 48517](https://github.com/qgis/QGIS/issues/48517) about the Parquet driver,
- point clouds: [LAS specification](https://lasformat.org/latest/01_intro.html) and [ASPRS releases](https://github.com/ASPRSorg/LAS/releases), [LASzip](https://laszip.org/), [COPC](https://copc.io/), [Entwine Point Tile](https://entwine.io/en/latest/entwine-point-tile.html), [PDAL](https://pdal.org/en/stable/stages/readers.html), [LAStools](https://rapidlasso.de/product-overview/), changelogs for [QGIS 3.18](https://qgis.org/project/visual-changelogs/visualchangelog318/) and [3.26](https://qgis.org/project/visual-changelogs/visualchangelog326/),
- databases: [PostGIS 3.7.0](https://postgis.net/2026/10/PostGIS-3.7.0/) and [its documentation](https://postgis.net/docs/manual-dev/using_postgis_dbmanagement.html), [SpatiaLite](https://www.gaia-gis.it/fossil/libspatialite/index), [SQLite on concurrency](https://www.sqlite.org/faq.html), DuckDB: [the GEOMETRY type](https://duckdb.org/docs/2.0/sql/data_types/geometry.html), [the spatial extension](https://duckdb.org/docs/2.0/core_extensions/spatial/overview.html) and [concurrency](https://duckdb.org/docs/2.0/connect/concurrency.html), [the QDuckDB plugin](https://plugins.qgis.org/plugins/qduckdb/), [types of Esri geodatabases](https://doc.esri.com/en/arcgis-pro/latest/help/data/geodatabases/overview/types-of-geodatabases.html), [Oracle Spatial](https://blogs.oracle.com/database/spatial-now-included-with-all-editions-of-oracle-database), [SQL Server](https://learn.microsoft.com/en-us/sql/relational-databases/spatial/spatial-data-sql-server), [MySQL](https://dev.mysql.com/doc/refman/8.4/en/spatial-types.html), [BigQuery](https://docs.cloud.google.com/bigquery/docs/geospatial-data), [Snowflake](https://docs.snowflake.com/en/sql-reference/data-types-geospatial), [Redshift](https://docs.aws.amazon.com/redshift/latest/dg/geospatial-overview.html), [Databricks](https://www.databricks.com/blog/geospatial-unbounded-spatial-sql-ga-aibi-maps-delta-sharing-and-iceberg-v3), [Apache Sedona and SedonaDB](https://sedona.apache.org/sedonadb/latest/), [Apache Iceberg](https://iceberg.apache.org/spec/),
- format descriptions at the US Library of Congress: [Shapefile](https://www.loc.gov/preservation/digital/formats/fdd/fdd000280.shtml), [DWG](https://www.loc.gov/preservation/digital/formats/fdd/fdd000445.shtml), [MapInfo](https://www.loc.gov/preservation/digital/formats/fdd/fdd000300.shtml), and [Shapefile limitations according to Esri](https://desktop.arcgis.com/en/arcmap/latest/manage-data/shapefiles/geoprocessing-considerations-for-shapefile-output.htm),
- GUGiK: [BDOT10k](https://www.geoportal.gov.pl/pl/dane/baza-danych-obiektow-topograficznych-bdot10k/) and [new BDOT10k formats](https://www.gov.pl/web/gugik/nowe-formaty-bdot10k-do-pobierania-w-serwisie-wwwgeoportalgovpl), [BDOO](https://www.geoportal.gov.pl/pl/dane/baza-danych-obiektow-ogolnogeograficznych-bdoo/), [PRG](https://www.geoportal.gov.pl/pl/dane/panstwowy-rejestr-granic-prg/), [EGiB](https://www.geoportal.gov.pl/pl/dane/ewidencja-gruntow-i-budynkow-egib/), [DTM](https://www.geoportal.gov.pl/pl/dane/numeryczny-model-terenu-nmt/), [DSM](https://www.geoportal.gov.pl/pl/dane/numeryczny-model-pokrycia-terenu-nmpt/), [orthophoto](https://www.geoportal.gov.pl/pl/dane/ortofotomapa-orto/), [LiDAR data](https://www.geoportal.gov.pl/pl/dane/dane-pomiarowe-lidar-lidar/),
- Vortex (as of 29 November 2026): [project website](https://vortex.dev) and [frequently asked questions](https://vortex.dev/faq) (project benchmarks, format stability), [repository](https://github.com/vortex-data/vortex) and [releases](https://github.com/vortex-data/vortex/releases), [vortex-spatial package documentation](https://docs.rs/vortex-spatial/latest/vortex_spatial/) and [the vortex extension in DuckDB](https://duckdb.org/docs/2.0/core_extensions/vortex.html),
- our test (23 November 2026): BDOT10k packages for Puławy County in GML, GeoPackage and Shapefile, plus DTM and orthophoto sheets M-34-32-B-b-2-3 from the server opendata.geoportal.gov.pl. Vectors: GeoPandas 1.2.0, pyogrio 0.13 with GDAL 3.12.4, pyarrow 26, DuckDB 2.0.1. Rasters: rasterio 1.5.2 with GDAL 3.12.2. Ryzen 7 5700X, Windows 11, median of three reads.
- The illustration with the three data models and both charts come from our scripts, based on GUGiK data. The diagram of format families is for illustration only.
