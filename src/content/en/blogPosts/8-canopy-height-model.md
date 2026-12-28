---
id: 8
title: Canopy Height Model (CHM)
addDate: 2025-09-07
modifyDate: 2025-09-07
keywords:
    - land surveying
    - it
summary: "Canopy Height Model, a digital model of vegetation - how to create it and use it in GIS"
thumbnail: /images/blog/thumbnails/canopy-height-model-thumbnail.jpg
thumbnailAlt: "canopy height model thumbnail"
---

A **Canopy Height Model (CHM)** is a digital map of the height of vegetation above the ground surface. A CHM shows how high the trees or other vegetation reach in a given area. 
It is a key product in forest analysis, spatial planning, environmental change monitoring and ecological research.

![canopy height model in colour](/images/blog/images/8/canopy-height-model-colorized.jpg)
________________________________________

### Data sources📡
A CHM is most often created from a LiDAR (Light Detection and Ranging) point cloud. LiDAR measures the distance from the sensor to objects with laser pulses 🔦.
Typical data sources:
1. Public LiDAR databases:
    - [USGS 3DEP](https://www.usgs.gov/core-science-systems/ngp/3dep)
    - [OpenTopography](https://opentopography.org)
    - [Polish national Geoportal]( https://mapy.geoportal.gov.pl/imap/?gpmap=gp0) 
2. Your own measurements: 
    - drones with LiDAR, 
    - terrestrial laser scanners (TLS), 
    - airborne laser scanning (ALS) from aircraft 
3. Satellite measurements: some satellites (e.g. GEDI on the ISS, ICESat-2) provide forest height profiles 
4. Radio / radar data: SAR (Synthetic Aperture Radar) can give approximate information about vegetation height (less accurate than LiDAR, but useful over large areas)


The **LiDAR data formats** most commonly used in GIS are:
- LAS – the standard point cloud format, uncompressed.
- LAZ – a compressed version of LAS, with a smaller file size.

**LAS/LAZ files** contain a lot of information, but for creating a CHM the most important items are:
- XYZ coordinates of the points,
- Return intensity,
- Point classifications (ground, low vegetation, high vegetation, buildings etc.) 


This makes LAS/LAZ the standard in GIS and forestry, allowing points to be filtered by class and products such as DTM, DSM and CHM to be created.


________________________________________

### How do you create one?🛠️

In simplified terms, the **process of creating a CHM** consists of a few steps:
1. Loading the point cloud – e.g. from a LAS/LAZ file.
2. Filtering the points – we use vegetation points (classes 3–5) and ground points (class 2).
3. Building the DTM (Digital Terrain Model) – interpolating the ground elevation from points in the ground class.
4. Calculating HAG (Height Above Ground) – the height of vegetation above the terrain.
5. Rasterization – interpolating HAG values onto a pixel grid (e.g. 0.5 m).
6. Saving to GeoTIFF – the resulting CHM can be loaded into QGIS or ArcGIS, or used in further analyses.

An example of creating a CHM in Python: [CHM - Soft-Data - Kaggle notebook](https://www.kaggle.com/code/marekszczepkowski/chm-generator-soft-data)

________________________________________

### Visualization 🎨
Once a CHM has been created, we usually save it as a GeoTIFF raster. By default such a raster is displayed in greyscale – each pixel corresponds to the height of the vegetation in metres.
- Light pixels → taller trees 🌳
- Dark pixels → lower vegetation 🌿

To make the raster easier to read, you can “colour” it in GIS software or in Python:
- QGIS / ArcGIS – a colour gradient can be applied (e.g. light green → dark green)
- Python – with libraries such as matplotlib or plotly, you can create colour-coded 2D and 3D visualizations.

Colouring the raster makes it easier to interpret vegetation height and to identify tall trees, clusters or areas with low vegetation.
![canopy height model in greyscale](/images/blog/images/8/canopy-height-model-bc.jpg)

________________________________________

### Applications🌱 
The Canopy Height Model has a very wide range of applications in many fields, such as:
- Forestry: assessing tree height, forest structure and biomass.
- Ecology: studying animal habitats, monitoring vegetation succession.
- Spatial planning: identifying green areas, assessing tree shade in cities.
- Disaster management: analysing the effects of windstorms and forest fires.
- Agriculture: crop height, orchard structure.


A CHM can also be the basis for further spatial analyses, e.g.: 
- delineating the extent of tree crowns, 
- clustering trees, 
- modelling visibility in the landscape,
- analysing changes in vegetation over time.

________________________________________

The **Canopy Height Model** is one of the most important products derived from LiDAR data, making it possible to assess the height and structure of vegetation precisely and digitally. 
With public LiDAR data, satellite and radar measurements and open source tools, creating a CHM is becoming ever easier, and it is widely used in science, forestry and GIS.

**Soft-Data** specializes in preparing and creating Canopy Height Models - digital vegetation models - and in carrying out a wide variety of spatial analyses.
