---
id: 3
title: DTM, DSM, nDSM
addDate: 2025-03-30
modifyDate: 2025-08-16
keywords:
    - land surveying
    - it
summary: "What is the difference between DTM, DSM and nDSM? Which elevation model should you choose for a given task?"
thumbnail: /images/blog/thumbnails/dtm-dsm-ndsm-thumbnail.jpg
thumbnailAlt: "digital models of the terrain surface thumbnail"
---

**DTM, DSM and nDSM** – Key Tools in Spatial Data Analysis
Modern geoinformatics gives us tools for precisely modelling the Earth's surface and all the objects on it. Data, especially geospatial data in the form of various terrain models, is the basis for analytical work in surveying/GIS, urban planning, engineering, environmental monitoring and many other fields.

________________________________________

### Data sources
Digital terrain models need input data – the horizontal X, Y coordinates of characteristic terrain points and their elevations. This data can be acquired directly, or it may need special processing before it can be used to generate terrain and surface models. Data sources for creating terrain models include:
1. **LiDAR (Light Detection and Ranging)** – acquired from various platforms:
    - drones (UAV LiDAR),
    - helicopters (ALS – Airborne Laser Scanning),
    - aeroplanes (e.g. scanning as part of national projects),
    - satellites (e.g. ICESat-2, GEDI).
2. **Direct measurements** taken by surveyors:
    - total stations,
    - GNSS RTK,
    - precise levelling.
3. **Photogrammetric data:**
    - images from drones and helicopters with stereoscopic overlap,
    - aerial photographs from aeroplanes,
    - high-resolution satellite images.
4. **Radar data (SAR – Synthetic Aperture Radar):**
    - spaceborne missions (e.g. SRTM, TanDEM-X).
5. **Archive resources:**
    - topographic and elevation maps in digital form,
    - data from earlier field surveys
________________________________________

### Types of elevation models
There are three basic types of elevation models:
- Digital Terrain Model (DTM)
- Digital Surface Model (DSM)
- Normalized Digital Surface Model (nDSM)

Each of them provides unique information, and the choice depends on the nature of the project and the purpose of the analysis.

![comparison of three models: DTM (bare terrain), DSM (terrain with buildings and trees) and nDSM (only buildings and trees on a flat base)](/images/blog/images/3/compare_terrain_models.jpg)

________________________________________

### Digital Terrain Model (DTM) 🌍
A DTM is a digital representation of the Earth's surface in its “pure” form – stripped of all objects above the ground, such as buildings, bridges and trees. It represents only the natural shape of the terrain: mountains, valleys, plains and slopes.
How is a DTM created?
The acquired source data undergoes preprocessing, for example:
- Removal of noise and erroneous measurements.
- Point classification (ground, vegetation, buildings, technical structures).
- Georeferencing correction (fitting to the appropriate coordinate reference system).
- Filtering and interpolation of missing points.

![digital terrain model](/images/blog/images/3/dtm.jpg)

DTM applications:
- 🌊 Modelling water runoff and analysing flood risk.
- 🚧 Planning transport and transmission infrastructure.
- 🏔️ Analysing slope stability and designing landslide protection.
________________________________________
### Digital Surface Model (DSM) 🏙️
A DSM covers the shape of the terrain together with all the objects on its surface – buildings, trees, bridges, masts and so on. This gives a full picture of the real space.
How is a DSM created?
- LiDAR (keeping all returns, including those from tree crowns and building roofs).
- Photogrammetry (3D models from drones, helicopters, aeroplanes and even satellites).
- Point clouds from interferometric SAR (InSAR).
- 3D models from mobile scanning technology (MMS – Mobile Mapping System).

![digital surface model](/images/blog/images/3/dsm.jpg)

DSM applications:
- 🏗️ Urban planning and shading analysis.
- 📡 Modelling the propagation of radio and telecommunications signals.
- 🌾 Monitoring changes in land use.
________________________________________
### Normalized Digital Surface Model (nDSM) 🌲
An nDSM is created by subtracting the DTM from the DSM, which gives the heights of objects above the ground. It is the key model when we are interested in the spatial structure of objects rather than their absolute position relative to sea level.

![normalized digital surface model](/images/blog/images/3/ndsm.jpg)


nDSM applications:
- 🌳 Analysing tree stand height and forest structure.
- 🏘️ Assessing the density of urban development.
- 🍃 Estimating biomass and ecological research.
________________________________________
### Terrain model as a raster – how does it work?
Digital terrain and surface models are often stored in raster format.
A raster is simply a grid of squares (called pixels) with the same side length – e.g. 1 m, 5 m or 30 m – which together cover the whole area being analysed.
Each pixel has an assigned value describing a given property of the terrain.
In a DTM or DSM, that property is elevation (usually in metres above sea level); in an nDSM it is height above the ground.
This makes calculations, spatial analyses and visualizations simple – because the computer can treat such a raster as a “height map” and perform mathematical operations on it.
For example:
- Pixel (50, 100) may have a value of 128.5 m – which means that the elevation of this piece of terrain is 128.5 m above sea level.
- In an nDSM this value would mean the height of an object above the ground surface – e.g. 15.3 m, which could correspond to the height of a tree.
The smaller the pixel size, the more accurate the model (more detail), but also the larger the file and the greater the computing requirements.

________________________________________

### Why are these models so important?
Each model provides different information:
- **DTM** – pure topography, essential in geomorphological and hydrological analyses.
- **DSM** – a full picture of the terrain together with the features covering it.
- **nDSM** – analysis of the relative heights of objects.
In practice these models are often combined to obtain a comprehensive analysis and the maximum amount of information.

________________________________________
The best results are achieved when the process of creating terrain models is fully automated – from loading the data, through filtering and interpolation, to generating maps and reports. With Python (GDAL, PDAL, PyLiDAR, Rasterio) and GIS tools, processing time can be cut from days to hours.

At **Soft-Data** we create, process and analyse elevation models using modern technologies and data sources. We combine expertise in land surveying, GIS, data science and programming to deliver comprehensive, lightweight, tailor-made solutions.
From data acquisition, through data processing, to integration with geoportals and databases – we provide full support at every stage of the project.
