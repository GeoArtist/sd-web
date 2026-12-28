---
title: "Big data and sensor data"
description:
- 'When a spreadsheet no longer opens and a database query takes a quarter of an hour, you usually do not have to buy an expensive data warehouse straight away. A different storage format, a columnar database and well-written queries are often enough. We work with columnar data every day, because this is also how large spatial datasets are stored today.'
- 'This includes:'
- '- **Large datasets without an expensive warehouse** — data in the open Parquet and GeoParquet formats and fast queries in DuckDB, ClickHouse or BigQuery, chosen to suit the size of the dataset and the way it is used,'
- '- **Cheaper and faster queries** — a review of the most expensive queries, partitioning, indexes, cost limits, and a comparison of time and cost before and after the changes,'
- '- **Data from sensors and measurements over time** — a time series database (e.g. TimescaleDB together with PostGIS), automatic data feeds, charts and a map of measurement points: monitoring of the environment, structures, networks and equipment,'
- '- **Loading and processing data** — ETL/ELT processes that fetch, check and load data on their own and report errors.'

- 'Examples of the technologies we use:'
- '- **Databases** — PostgreSQL / PostGIS, TimescaleDB, DuckDB, ClickHouse, BigQuery,'
- '- **Formats** — Parquet, GeoParquet, Feather, GeoPackage, Cloud Optimized GeoTIFF, Cloud Optimized Point Cloud (COPC),'
- '- **Processing** — Python (Pandas, Polars, GeoPandas, Scikit-Learn), SQL, FME,'
- '- **Data pipelines** — Prefect, Dagster, Apache Airflow.'

- 'Benefits:'
- '- **Lower costs** — you pay for the data you actually use, not for spare capacity,'
- '- **Speed** — analyses that take seconds instead of minutes,'
- '- **Open formats** — your data is not locked into one tool or one supplier.'
time: "Price and timescale quoted individually."
---
