---
id: 9
title: Detecting trees from a CHM
addDate: 2025-10-05
modifyDate: 2025-10-05
keywords:
    - land surveying
    - it
summary: "Detecting trees based on a CHM - Canopy Height Model"
thumbnail: /images/blog/thumbnails/trees-detection-thumbnail.jpg
thumbnailAlt: "tree detection model thumbnail"
---

**Tree detection 🌳** is crucial in forestry, ecology, urban planning and environmental monitoring. 
Modern remote sensing technologies give us access to rich data for analysing forests. 
One of the most effective data sources for detecting trees is the Canopy Height Model (CHM), a model of the height of tree crowns. 
In this article we explain step by step how trees are detected from a CHM, and compare this method with other approaches such as LiDAR, optical imaging and artificial intelligence methods.

![detected tree tops on a canopy height model](/images/blog/images/9/trees-detection.jpg)
________________________________________

### Canopy Height Model (CHM)
A CHM is a raster in which each cell represents the height of vegetation above ground level. It is most often created from LiDAR data by subtracting the Digital Terrain Model (DTM) from the Digital Surface Model (DSM), with buildings left out (e.g. using only points in the vegetation classes):
- The DSM shows the height of all surfaces – trees, buildings, terrain.
- The DTM represents only the terrain, without vegetation or structures.
- The CHM isolates the height of vegetation, which is ideal for detecting individual trees.

A CHM can also be created from photogrammetry (the Structure-from-Motion method) or stereo satellite images, but LiDAR remains the most accurate source.
![canopy height model in greyscale](/images/blog/images/8/canopy-height-model-bc.jpg)
________________________________________

### How are trees detected from a CHM? 🛠️

**1. CHM preprocessing** 
A CHM often contains noise: small irregularities in the foliage, undergrowth or shadows. Preprocessing reduces this interference. The process includes:
- Downsampling 📉 - a high-resolution CHM (e.g. 0.25 m/pixel) can be a very large file. Reducing the resolution shortens computing time while preserving the significant tree tops.
- Smoothing 🌀 - a Gaussian filter is most often used; it smooths out small irregularities, e.g. with a sigma of 2–3 pixels, to merge small foliage peaks into a single tree top.

**2. Local maxima detection** 
The smoothed CHM is analysed for local maxima, which correspond to tree tops.
- Maximum filter 🔍 - each pixel is compared with its neighbours in a window whose size corresponds to the minimum distance between trees.
- Minimum height threshold 📏 - peaks below a certain height (e.g. 5 m) are ignored, which eliminates undergrowth and low shrubs.

The result of this stage is a list of points corresponding to probable tree tops.

**3. Tree crown segmentation** 
Sometimes local maxima are not enough, especially when tree crowns overlap. Segmentation is then used:
- Watershed 🌊 - treats the CHM as a surface on which the tree tops are “peaks”. Segmentation assigns pixels to individual crowns.
- Filtering out small segments 🗑 - Segments with an area smaller than a set threshold (e.g. 3 m²) are rejected, which eliminates false detections.

For simpler applications you can limit yourself to the tree top points alone, without creating crown polygons.

![close-up of detected tree tops labelled with their heights in metres](/images/blog/images/9/trees-detection-zoom.jpg)

An example of detecting trees from a CHM in Python: [Tree Detection from CHM - Soft-Data - Kaggle notebook](https://www.kaggle.com/code/marekszczepkowski/tree-tops-detector-soft-data)
________________________________________

### Comparison of tree detection methods
There are several ways to detect trees, each with its own advantages and limitations:
- 🌳 CHM / LiDAR - the most accurate method for detecting tree tops and measuring their height. It works well in natural forests and varied structures. It requires LiDAR data, which is expensive but gives high precision.
- 🛰 Optical imaging - uses satellite or drone images. It allows large areas to be covered quickly. The drawbacks are the lack of information about tree height and difficulties in dense forests, where shadows and terrain slope can cause errors.
- 🤖 AI / Deep Learning - machine learning methods can automatically detect trees and their species from RGB images, multispectral images or a CHM. They are very promising, but they require training data and may not work well in a new environment if the model has not previously been trained on similar forests.
- 📡 Classic LiDAR - detection based on the LiDAR point cloud. It allows full crown segmentation, forest structure analysis and accurate height measurements. However, it requires advanced processing and specialist software.
________________________________________

### Summary 🎨
Detecting trees from a CHM is an effective method for natural and urban forests:
- A CHM makes it possible to detect tree top points and segment crowns.
- Initial smoothing and minimum height filtering help limit false detections.
- The method is more precise than detection from optical images alone and gives the height of trees, which traditional photographs do not.
- Combining a CHM with AI methods or classic LiDAR allows even more accurate analysis of forest structure and tree health.


**Soft-Data** specializes in the detection, segmentation and classification of trees and shrubs, and in tree stand analyses and simulations.

