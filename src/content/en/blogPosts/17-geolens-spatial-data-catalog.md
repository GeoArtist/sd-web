---
id: 17
title: GeoLens - your own spatial data catalogue
addDate: 2026-11-23
modifyDate: 2026-11-23
keywords:
    - land surveying
    - gis
    - geolens
    - data catalogue
    - postgis
    - ogc api
    - stac
    - qgis
    - geoportal
    - open source
summary: "GeoLens 1.31 is an open-source spatial data catalogue and map builder that you run on your own server. It brings files, PostGIS tables, services and STAC assets into one search, records where each dataset came from and checks whether the source is up to date."
seoDescription: "GeoLens 1.31 is an open-source spatial data catalogue and map builder for your own server. Files, PostGIS, services and STAC assets in one search."
thumbnail: /images/blog/thumbnails/geolens-catalog-thumbnail.jpg
thumbnailAlt: "dataset cards in a catalogue and a magnifying glass over a three-dimensional city map, thumbnail"
---

**GeoLens 🔎** is an open-source spatial data catalogue combined with a map builder that you run on your own server. It answers a question every GIS team knows: where is the current version of this layer, where did we get it, and when did someone last refresh it?

Spatial data in a company or public authority rarely sits in one place. Some of it is on a network drive, some in a PostGIS database, some comes from web services, and satellite imagery comes from STAC catalogues. GeoLens gathers all of this in one search, records the provenance of every dataset, and lets QGIS, scripts and AI agents read the same data through open standards. We describe version 1.31.0 of 10 November 2026 and add our own API test on the public demo.

![GeoLens map builder: Manhattan buildings extruded to roof height and coloured by construction era, the subway network, a layer list and a legend - screenshot from the project README](/images/blog/images/17/geolens-map-builder-manhattan.jpg "full")
________________________________________

### 🧭 What GeoLens is and what it is not
GeoLens is not just one more GIS program. In earlier posts we described [GeoLibre](/blog/12-geolibre-vs-qgis), where data stays on the user's computer, and compared [four tools for working with data](/blog/15-qgis-geolibre-rustgis-terrio). GeoLens is a different category: a server for the whole team that stores data, describes it and makes it available to other programs.

It has three parts:
- **catalogue** - a dataset search with metadata, provenance and version history,
- **map builder** - maps in the browser with styles, 3D, simple analysis, story maps and dashboards,
- **open API** - the same data for QGIS, scripts and other portals.

The project is under the Apache 2.0 licence, sends no telemetry and runs in Docker Compose. The first version, 1.0.0, came out on 3 May 2026, and there have been more than sixty releases since then.

![three-column diagram: data sources (files, PostGIS tables, services, STAC catalogues), GeoLens (catalogue, map builder, open API) and consumers (browser, GIS programs, code, AI agents) - for illustration only](/images/blog/images/17/geolens-architecture-diagram.jpg "full invert")
________________________________________

### 📥 Where it gets data from
- **Files** - Shapefile, GeoPackage, GeoJSON, GeoParquet, FlatGeobuf, KML/KMZ, zipped File Geodatabase, CSV, Excel and GeoTIFF, which is converted to Cloud-Optimized GeoTIFF (COG, a GeoTIFF laid out so that parts of it can be read over the network). COPC point clouds and 3D Tiles models are hosted for CesiumJS, QGIS and Potree.
- **PostGIS tables** - tables already in the GeoLens database are served in place, without copying.
- **Services** - WFS, ArcGIS and OGC API Features layers are imported as a copy that you refresh on demand. Before the import GeoLens shows the columns and the first rows.
- **STAC** - assets from remote imagery catalogues are attached by reference. The image stays where it is, and tiles are created on demand.
- **SQL Server** - since version 1.31 an administrator can designate SQL Server databases from which users import spatial tables.
- **Drawing** - you can also draw a new dataset in the browser.

The search works in two ways: fuzzy (it tolerates typos) and by meaning, if the administrator connects an embedding model. In the README example the query "where storms hit the coast" finds hurricane tracks and coastal exposure layers, even though none of them has those words in its title.

![GeoLens catalogue search for the query where storms hit the coast: six results with type, source, number of features and coordinate reference system, and dataset filters on the left - screenshot from the project README](/images/blog/images/17/geolens-catalog-search.jpg "full")
________________________________________

### 🧾 Provenance and freshness: the most interesting part
Every dataset has a record of how it got into the catalogue: as an uploaded file, a database table, a layer from a service, a STAC item or a drawing from the browser. For imported datasets GeoLens also remembers when they were last refreshed.

- **Freshness** - once you set an update frequency, the dataset gets a label: fresh, due or overdue.
- **Source health** - for services and STAC, GeoLens checks whether the source still responds.
- **Schema change** - for services it detects a change of columns at the provider before it reaches your maps.
- **When a service disappears** - the imported copy keeps working.
- **Version history** - every file replacement stays in the history, and you can restore a previous version.

![Source tab of the USGS earthquakes dataset in GeoLens: ArcGIS FeatureServer service type, source address, time of the last refresh and check, 1912 features and the labels Healthy, Fresh and No drift - screenshot from the project README](/images/blog/images/17/geolens-provenance-source-tab.jpg "full")

![dataset version history in GeoLens: three versions of a GeoJSON file with dates and feature counts, the current one labelled Current, with a Restore button next to the previous one - screenshot from the project README](/images/blog/images/17/geolens-version-history.jpg "full")
________________________________________

### 🗺️ Map builder
- **Layers** - points, symbols, heatmaps, clusters, lines, arrows, fills, 3D extrusions, rasters and hillshade, with data-driven styles, labels, filters and pop-ups with feature information.
- **3D terrain** - from your own elevation models. We explained what a DTM is in the post [DTM, DSM and nDSM](/blog/3-dtm-dsm-ndsm).
- **Analysis** - buffer, centroid, clip, dissolve, spatial join, select by location, measure and intersect. Each result is saved as a new dataset in the catalogue.
- **Story maps and dashboards** - a story told scene by scene, or indicators and charts next to the map.
- **Sharing** - a private, team or public map, with a link and code for embedding on another page.

![GeoLens map builder with a three-dimensional model of the Matterhorn from swissALTI3D data, labelled peaks, climbing routes, a layer list and a legend - screenshot from the project README](/images/blog/images/17/geolens-matterhorn-terrain.jpg "full")
________________________________________

### 🔌 Data in QGIS and in code
GeoLens does not lock your data in. Vector datasets are collections in OGC API Features (the successor to WFS, and one that responds with plain GeoJSON), the catalogue itself is available as OGC API Records and STAC, and the metadata also in DCAT and GeoDCAT-AP, the formats harvested by national and EU open data portals. Every layer has a tile address for MapLibre, OpenLayers and Leaflet.

QGIS adds GeoLens like any other OGC API Features connection, without a plugin. A separate GeoLens plugin for QGIS (MIT licence) adds catalogue search, private datasets and editing that is saved back to the server.

![QGIS 4 with the GeoLens demo added as an OGC API Features connection: a list of collections in the browser panel, and earthquakes, volcanic eruptions, tectonic plate boundaries and countries on a world map - screenshot from the project README](/images/blog/images/17/geolens-qgis-ogc-api.jpg "full")

For developers there is the `geolens` command-line tool, libraries for Python and TypeScript, and an MCP server for AI agents. The MCP server is read-only: an agent can search for datasets, read their structure and features and calculate statistics, but it cannot change anything.

**Our test on the public demo (13 November 2026):**
- The demo catalogue contained 42 items. The query "volcanic eruptions" returned two: a dataset of significant volcanic eruptions and the collection it belongs to.
- The CQL2 filter `vei >= 6` (a volcanic explosivity index of at least 6) on this dataset matched 41 eruptions in 0.9 seconds. First on the list were Tambora in 1815 and Santorini around 1610 BC.
- The server declares 17 conformance classes: OGC API Features with CQL2 filtering and OGC API Records.
- **The API returns coordinates only in WGS 84.** A request for PL-1992 (EPSG:2180), one of Poland's national coordinate reference systems, ended with a 400 error saying that only CRS84 is supported. You can, however, set the target CRS when exporting a file (the `target_crs` parameter with an EPSG code), except for GeoParquet and PMTiles, whose CRS is fixed.
________________________________________

### 🤖 Optional artificial intelligence
GeoLens can answer questions about a dataset, edit a map from an instruction written in plain language, draft metadata and search by meaning. It works with any server compatible with the OpenAI API, including a local model through Ollama, and with Claude through Anthropic, Microsoft Foundry, Amazon Bedrock and Google Vertex AI.

AI is off until the administrator configures a provider, and every feature of the program works without it. With a cloud provider, questions and fragments of data are sent to that provider, so for sensitive data the option is a local model.

![Ask AI panel next to a hurricane tracks dataset in GeoLens: asked how many hurricanes made landfall, it answers 119 out of 202, with a table and a stated assumption about the landfall column - screenshot from the project README](/images/blog/images/17/geolens-ask-ai.jpg "full")
________________________________________

### 🚀 How to get started
The easiest way is to open the [demo](https://demo.getgeolens.com), which needs no installation or account (the map builder requires signing in with a Google, GitHub or Microsoft account). Demo data may be wiped at any time.

For your own installation you need Git, curl and Docker with the Compose plugin. The installation script downloads the images, generates passwords and starts everything at `localhost:8080`. It also warns you when Docker has less than 8 GB of memory. Inside are PostgreSQL with PostGIS and pgvector, GDAL and PROJ, TiTiler for raster tiles, FastAPI, and MapLibre and deck.gl in the browser.

The data stays readable without GeoLens: vector datasets are ordinary PostGIS tables, and rasters are COG files on your own disk, in S3 or in Azure Blob. The database is backed up daily.
________________________________________

### ⚠️ What to watch out for
- **A single maintainer** - the project's governance document says plainly that one person maintains it and that community support has no guaranteed response times. The copyright belongs to Carto Concepts, LLC and the contributors. On 13 November the repository had 297 stars, so this is a young, niche project.
- **Pace of change** - nine releases came out between 24 October and 10 November. The project's own REST API may change between versions; the standards endpoints follow their specifications, and breaking changes are announced in the CHANGELOG.
- **Some features are paid** - SAML, attribute-based access control, publication approval, saved credentials for sources and **automatic scheduled refresh** belong to the Enterprise edition. In the free version you refresh datasets by hand. The authors declare that features already released as free will stay free.
- **Coordinate reference systems** - the API works only in WGS 84 (our test above). That is enough for viewing and maps; for surveying work in PL-2000 you have to export the data in the right CRS.
- **No WMS or WMTS among the sources** - the documentation lists import from WFS, ArcGIS and OGC API Features. We did not test importing from the services of Geoportal, Poland's national geoportal.
- **One organization and one server** - the supported Docker Compose installation runs on a single host. High availability needs your own configuration with an external database and shared file storage.
- **Terrain in metres** - elevation models in other units will be displayed with vertical exaggeration.
- **Basemaps from the internet** - the default basemap comes from the OpenFreeMap server. In a network cut off from the internet you have to replace it with your own, as described in the EGRESS document.
- **No Polish interface** - the available languages are English, Spanish, French, German and Simplified Chinese.
________________________________________

### Summary 🎯
- **GeoLens 1.31** is a spatial data catalogue and map builder for your own server, under the Apache 2.0 licence, with no telemetry.
- What sets it apart is **provenance tracking**: for every dataset you can see the source, refresh date, service health and schema changes, and you can restore a previous version.
- Data goes out through **OGC API, STAC and DCAT**, so QGIS reads it without a plugin, and if you switch GeoLens off you are left with ordinary PostGIS tables and COG files.
- In our test the demo answered a query with a CQL2 filter in 0.9 seconds, but **the API returns only WGS 84**.
- This is a young one-person project with a fast release cycle and paid scheduled refresh. It is worth trying on the demo, and reading the list of limitations before a production rollout.
________________________________________

### 📚 Sources
- [GeoLens repository](https://github.com/geolens-io/geolens): README, CHANGELOG (version 1.31.0 of 10 November 2026), EDITIONS, GOVERNANCE and EGRESS,
- [GeoLens documentation](https://docs.getgeolens.com) and [guide for QGIS](https://docs.getgeolens.com/guides/api/qgis/),
- [GeoLens plugin for QGIS](https://github.com/geolens-io/qgis-geolens-plugin),
- [public demo](https://demo.getgeolens.com), on which we ran API queries on 13 November 2026 (catalogue search, CQL2 filter, conformance classes, coordinate reference system),
- star and release counts from the GitHub API (13 November 2026); we checked the `target_crs` export parameter in the source code.
- Screenshots come from the GeoLens project README (Apache 2.0 licence). The three-column diagram is for illustration only, based on the README.
