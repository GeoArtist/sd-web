---
id: 2
title: Digital Terrain Model (DTM) on a regular grid
addDate: 2025-03-08
modifyDate: 2025-08-15
keywords:
    - land surveying
    - it
summary: What is a Digital Terrain Model? How is it created? What is it used for? Find out here.
thumbnail: /images/blog/thumbnails/dtm-usage-thumbnail.jpg
thumbnailAlt: "digital terrain model and its applications thumbnail"
---
The Digital Terrain Model (DTM) is one of the key forms of digital representation of the Earth's surface, widely used in land surveying, geoinformatics and GIS. It is the basis for many environmental, engineering and planning analyses.
One of the most popular forms of DTM is the grid model – a regular data structure in which the terrain surface is represented by square cells (pixels), each with an assigned elevation value.
This structure makes it possible to process and analyse geospatial data very efficiently. Each “square” in the grid becomes a small piece of terrain of known elevation, which allows mathematical calculations, topographic analyses and spatial simulations.

![digital terrain model on a regular grid](/images/blog/images/2/nmt.jpg)
________________________________________
### Where does the data for a gridded DTM come from?
The data sources for building a Digital Terrain Model are varied and include both direct measurements and data acquired from the air or from space. The most commonly used are:
- **LiDAR data (Light Detection and Ranging)** - acquired from drones, aeroplanes, helicopters and satellites. It is very accurate (down to a few centimetres) and allows high-resolution models to be created.
- **photogrammetric data** - based on the analysis of aerial and satellite images, acquired from drones, helicopters or aeroplanes. Photogrammetric techniques make it possible to reproduce the three-dimensional shape of the surface.
- **ground survey measurements** - taken with total stations, GNSS RTK receivers and other surveying instruments. They provide precise elevation points.
- **spaceborne radar data (e.g. from the SRTM and TanDEM-X missions)** - makes it possible to obtain an elevation model on a global scale.
________________________________________
### Why is the grid model so effective?
- Simple, regular data structure – the division into squares makes mathematical processing, statistical analysis and integration with other spatial data easier.
- Space saving – a regular grid allows efficient compression and fast data reading.
- Easy visualization – grid data can be presented directly as a raster, as colour maps, hillshading or three-dimensional models.
- Versatility – the scale and resolution of the data can easily be adjusted to suit the needs of the analysis.
- Quick integration with GIS tools – full compatibility with popular programs such as QGIS, ArcGIS and GRASS GIS.
________________________________________
### The grid – what does it look like in practice?
Imagine terrain divided into an even grid of squares, each with an assigned elevation in metres above sea level. These squares can vary in size (e.g. 1 m, 5 m, 10 m), and the smaller they are, the more accurate the model.
In the case of a DTM, this structure makes it possible, among other things, to generate terrain cross-sections, analyse slopes and model stormwater runoff.

![grid](/images/blog/images/2/grid.jpg)

________________________________________
### Example applications of a gridded DTM
1.	**Hypsometric map** - Shows differences in terrain elevation as a colour gradient. Used in relief analysis, geomorphological research and infrastructure planning.
2.	**Slope map** - represents the angle of inclination of the surface. Key in landslide analysis, road design, planning the routes of power networks and erosion research.
3.	**Contour map** - created from a DTM, it presents lines of equal elevation, giving a clear picture of the terrain in cartographic documentation.
4.	**Aspect map** - shows the compass direction that slopes face. Used in agriculture (crop selection), urban planning (sunlight on buildings) and solar energy planning.
5.	**Stormwater runoff modelling** – identifying areas at risk of flooding.
6.	**Visibility analysis (viewshed)** – determining the areas visible from a given point (e.g. for siting telecommunications masts).
7.	**Environmental simulations** – modelling erosion, mass movements or changes in snow cover.
8.	**Infrastructure planning** – optimizing the routes of roads, railway lines or transmission networks.
9.	**Archaeology** – detecting ancient earthworks hidden under vegetation.

![digital terrain model practical applications - part 1](/images/blog/images/2/nmt-zastosowania_1.jpg)
![digital terrain model practical applications - part 2](/images/blog/images/2/nmt-zastosowania_2.jpg)
________________________________________
A gridded Digital Terrain Model is an indispensable tool in spatial analysis. With its clear structure, easy integration and wide range of applications, it is the foundation of modern engineering, planning and environmental projects.

At **Soft-Data** we create and analyse DTMs tailored to the client's needs – from simple maps to complex terrain models that support key decision-making processes.
