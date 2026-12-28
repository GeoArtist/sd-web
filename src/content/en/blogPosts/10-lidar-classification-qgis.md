---
id: 10
title: LiDAR point cloud classification in QGIS with AI
addDate: 2026-09-28
modifyDate: 2026-09-28
keywords:
    - land surveying
    - gis
    - lidar
    - qgis
    - ai
summary: "Aerial LiDAR Classifier - a free QGIS plugin for point cloud classification"
thumbnail: /images/blog/thumbnails/lidar-classification-thumbnail.jpg
thumbnailAlt: "classified LiDAR point cloud thumbnail"
---

A **LiDAR point cloud ☁️** is millions of points measured with a laser from an aeroplane or a drone. Each of them has an exact position and elevation, but on its own it does not tell you whether it lies on a roof, a tree crown or a road. For the data to become useful, every point has to be assigned to a class. This step is **classification**, one of the most labour-intensive stages of working with LiDAR data.

A new, free QGIS plugin, **Aerial LiDAR Classifier**, does it automatically with the help of artificial intelligence 🤖. In this article we show what it can do and what to watch out for when using it.

![LiDAR point cloud before and after classification - for illustration only](/images/blog/images/10/lidar-before-after-classification.jpg)
________________________________________

### 🧩 Why classify a point cloud?
It is hard to calculate anything from a raw point cloud. Only once the points are divided into classes can you, for example:
- generate a **Digital Terrain Model** from ground points alone (more in the article [DTM, DSM and nDSM](/blog/3-dtm-dsm-ndsm)),
- build a **vegetation height model** and count trees (see [Canopy Height Model](/blog/8-canopy-height-model) and [detecting trees from a CHM](/blog/9-trees-detection)),
- extract **buildings** for 3D city models and inventories,
- check **power lines**, e.g. whether branches are getting too close to the wires.

Classifying a large area manually often takes days or weeks. An AI model can do most of this work automatically and with high accuracy. 
Verification, of course, remains up to the user.
________________________________________

### 🔎 What does the plugin recognize?
Aerial LiDAR Classifier assigns each point to one of these classes:
- 🟫 **ground**
- 🌳 **vegetation**
- 🏠 **buildings**
- ⚡ **power lines**
- 🗼 **poles**
- 🚗 **vehicles** and 🚧 **fences**

The result is saved using the standard **ASPRS LAS 1.4** class codes, so the file will open without any problems in QGIS, CloudCompare, PDAL, LAStools or Potree. The ASPRS standard has no separate codes for vehicles and fences, so by default they go into the “unclassified” class. If you need them, the plugin can save the result in a separate field, and these classes then remain distinct.

The output file has the same number of points, the same coordinates, the same coordinate reference system and all the other attributes. By default, however, the plugin replaces the existing classification in the output file. If the file was already classified and you want to keep the original classes, save the result in a separate field.
________________________________________

### 🧠 Two artificial intelligence models
Under the hood there are two neural networks that have learned to recognize objects from previously labelled data:
- **LitePT-L** is the default model. It was developed at ETH Zurich, and the plugin's author trained it on the DALES dataset (aerial LiDAR from the USA). It works at a resolution of 10 cm, distinguishes 8 classes (cars and lorries separately) and requires an NVIDIA graphics card. On an RTX 3090 it processes about 60 thousand points per second.
- **SegFormer 3D** comes from the TreeAIBox project of Natural Resources Canada, a department of the Canadian government. It works at a resolution of 30 cm, distinguishes 7 classes (all vehicles together) and **also runs on an ordinary processor**, without a graphics card. On the processor alone it is noticeably slower than on a graphics card, but you can run it on any computer.

The plugin checks for itself which model will work on a given computer. If the selected model cannot run, it explains why and switches to the other one with a single click.
________________________________________

### ⚙️ Key features
- **One-click installation** - on first launch the plugin downloads the AI libraries it needs (1-3 GB, usually 5-15 minutes) to a separate folder. No administrator rights are needed, and QGIS works normally in the meantime.
- **Support for LAS, LAZ and COPC** - just drag the files onto the panel or select layers already loaded in the project.
- **Large files** - the data is split into overlapping tiles, and the streaming mode can process even files larger than the computer's RAM.
- **Background processing** - QGIS does not freeze, you can see the progress, and the task can be cancelled at any time.
- **Automation** - you can run the classification from the Processing Toolbox, plug it into the Model Designer or call it from the command line (`qgis_process`) and process whole batches of files.
- **Safe saving** - the result goes to a new file only after the calculations are finished, so the original data is never overwritten.
- **3D preview** - classified files can be loaded straight into QGIS as layers coloured by class, ready to explore in the 3D view.

![Classify Aerial LiDAR Point Cloud algorithm window in QGIS](/images/blog/images/10/lidar-gui-screenshot.jpg)
________________________________________

### 🚀 How do you get started?
1. In QGIS (version 3.34 or later, including QGIS 4) open **Plugins > Manage and Install Plugins** and search for **Aerial LiDAR Classifier**.
2. On first launch click **Install Dependencies** and wait for the installation to finish.
3. Drag `.las` / `.laz` files onto the panel, choose the output folder and click **Run classification**.

When it is done, QGIS will show the computing time and a button that opens the results folder.

![Aerial LiDAR Classifier plugin in the QGIS plugin manager](/images/blog/images/10/lidar-plugin-screenshot.jpg)
________________________________________

### ⚠️ What to keep in mind
- **Model licence** - the plugin itself is free and open (GPL), but the trained AI models are released under the **CC BY-NC 4.0** licence, which means non-commercial use only. Commercial use requires separate permission from the authors of the models.
- **Training data** - the LitePT-L model was trained on data from the USA. On its own test set it achieves very good results (approx. 98% of points classified correctly), but on data with a different density or a different type of development, e.g. Polish data, the result may be weaker. It is worst at recognizing lorries.
- **Hardware** - the LitePT-L model requires an NVIDIA card. On the latest RTX 50 cards only SegFormer 3D works for now, and support for Mac computers has not been tested yet.
- **Quality control** - as with any automatic classification, it is worth reviewing the result and correcting it where the AI got it wrong.

Polish LiDAR data from GUGiK (Poland's Head Office of Geodesy and Cartography) is stored in metres, in LAS/LAZ formats, so the plugin will accept it without any additional conversion. It will be especially useful for data from your own flights, e.g. with drones, which you usually have to classify yourself.
________________________________________

### Summary 🎯
Aerial LiDAR Classifier lets you classify point clouds in QGIS, which is free:
- it recognizes ground, vegetation, buildings, power lines and poles,
- it works with or without a graphics card,
- it installs everything it needs by itself,
- it saves the result in a standard that other programs understand.

You will find the plugin and its documentation on [GitHub](https://github.com/akharroubi/AerialLidarClassifier).
