import type { Localized, MaybeLocalized } from "@/types/localized";
import type { StaticImageData } from "next/image";

import gdalLogo from "@/public/logos/technology/data/gdal-logo.svg";
import pandasLogo from "@/public/logos/technology/data/pandas-logo.png";
import geopandasLogo from "@/public/logos/technology/data/geopandas_logo.png";
import sagaGisLogo from "@/public/logos/technology/data/saga-gis-logo.png";
import numpyLogo from "@/public/logos/technology/data/numpy-logo.png";
import scikitlearnLogo from "@/public/logos/technology/data/scikitlearn-logo.png";
import tensorflowLogo from "@/public/logos/technology/data/tensorflow-logo.png";
import influxLogo from "@/public/logos/technology/db/influx-logo.svg";
import mongodbLogo from "@/public/logos/technology/db/mongodb-logo.svg";
import postgisLogo from "@/public/logos/technology/db/postgis_logo.png";
import postgresLogo from "@/public/logos/technology/db/postgres_logo.png";
import redisLogo from "@/public/logos/technology/db/regis-logo.png";
import sqlLogo from "@/public/logos/technology/db/sql-logo.jpg";
import ewmapaLogo from "@/public/logos/technology/geo/ewmapa.logo.png";
import turbomapLogo from "@/public/logos/technology/geo/turbomap-logo.png";
import cgmlLogo from "@/public/logos/technology/geo/cgml-logo.png";
import coderLogo from "@/public/logos/technology/geo/coder-logo.png";
import autocadLogo from "@/public/logos/technology/geo/autocad-logo.png";
import qgisLogo from "@/public/logos/technology/geo/qgis-logo.svg";
import gitLogo from "@/public/logos/technology/tech/git-logo.svg";
import jiraLogo from "@/public/logos/technology/tech/jira-logo.png";
import linuxLogo from "@/public/logos/technology/tech/linux-logo.png";
import nodeLogo from "@/public/logos/technology/tech/node-logo.png";
import psLogo from "@/public/logos/technology/tech/ps-logo.png";
import vscLogo from "@/public/logos/technology/tech/vsc-logo.svg";
import cssLogo from "@/public/logos/technology/web/css-logo.png";
import dashLogo from "@/public/logos/technology/web/dash-logo.png";
import djangoLogo from "@/public/logos/technology/web/django-logo.png";
import fastapiLogo from "@/public/logos/technology/web/fastapi-logo.png";
import flaskLogo from "@/public/logos/technology/web/flask-logo.png";
import geoserverLogo from "@/public/logos/technology/web/geoserver-logo.png";
import jsTsLogo from "@/public/logos/technology/web/js-ts-logo.jpg";
import leafletLogo from "@/public/logos/technology/web/leaflet-logo.png";
import nextJsLogo from "@/public/logos/technology/web/next-js-seeklogo.svg";
import streamlitLogo from "@/public/logos/technology/web/streamlit-logo.png";
import claudeLogo from "@/public/logos/technology/ai/claude.svg";
import codexLogo from "@/public/logos/technology/ai/codex.jpg";
import geminiLogo from "@/public/logos/technology/ai/gemini.jpg";
import ollamaLogo from "@/public/logos/technology/ai/ollama.jpg";
import bielikLogo from "@/public/logos/technology/ai/bielik.jpg";
import herdrLogo from "@/public/logos/technology/ai/herdr.png";
import t3CodeLogo from "@/public/logos/technology/ai/t3code.png";
import hermesLogo from "@/public/logos/technology/ai/hermes.jpg";
import lmStudioLogo from "@/public/logos/technology/ai/lmstudio.jpg";
import handyLogo from "@/public/logos/technology/ai/handy.jpg";
import whisperflowLogo from "@/public/logos/technology/ai/whisperflow.png";
import orcaLogo from "@/public/logos/technology/ai/orca.png";
import rexLogo from "@/public/logos/technology/ai/rex.png";
import piLogo from "@/public/logos/technology/ai/pi.svg";
import n8nLogo from "@/public/logos/technology/ai/n8n.svg";
import dbeaverLogo from "@/public/logos/technology/db/dbeaver.png";
import duckdbLogo from "@/public/logos/technology/db/duckdb.png";
import smartgmlLogo from "@/public/logos/technology/geo/smartgml.png";
import arcgisProLogo from "@/public/logos/technology/geo/arcgis-pro.svg";
import rustgisLogo from "@/public/logos/technology/geo/rustgis.svg";
import geolibreLogo from "@/public/logos/technology/geo/geolibre.png";
import globalMapperLogo from "@/public/logos/technology/geo/global-mapper.png";
import tailscaleLogo from "@/public/logos/technology/tech/tailscale.svg";
import rustyfilesLogo from "@/public/logos/technology/tech/rustyfiles.svg";
import drawioLogo from "@/public/logos/technology/tech/drawio.svg";
import notionLogo from "@/public/logos/technology/tech/notion.svg";
import vueLogo from "@/public/logos/technology/web/vue.svg";
import nuxtLogo from "@/public/logos/technology/web/nuxt.png";
import polarsLogo from "@/public/logos/technology/data/polars.svg";
import panderaLogo from "@/public/logos/technology/data/pandera.png";
import pydanticLogo from "@/public/logos/technology/data/pydantic.svg";
import opencvLogo from "@/public/logos/technology/data/opencv.svg";
import scipyLogo from "@/public/logos/technology/data/scipy.svg";
import pytorchLogo from "@/public/logos/technology/data/pytorch.svg";
import numbaLogo from "@/public/logos/technology/data/numba.svg";
import cupyLogo from "@/public/logos/technology/data/cupy.png";
import daskLogo from "@/public/logos/technology/data/dask.svg";
import dagsterLogo from "@/public/logos/technology/data/dagster.png";
import luigiLogo from "@/public/logos/technology/data/luigi.png";
import airflowLogo from "@/public/logos/technology/data/apache-airflow.svg";
import sparkLogo from "@/public/logos/technology/data/apache-spark.svg";
import figmaLogo from "@/public/logos/technology/web/figma.svg";
import astroLogo from "@/public/logos/technology/web/astro.svg";
import sassLogo from "@/public/logos/technology/web/sass.svg";
import mermaidLogo from "@/public/logos/technology/tech/mermaid.svg";
import fallowLogo from "@/public/logos/technology/tech/fallow.svg";
import vitePlusLogo from "@/public/logos/technology/tech/vite-plus.svg";
import pyreflyLogo from "@/public/logos/technology/tech/pyrefly.svg";
import uvLogo from "@/public/logos/technology/tech/uv.svg";
import tyLogo from "@/public/logos/technology/tech/ty.svg";
import mysqlLogo from "@/public/logos/technology/db/mysql.svg";
import sqlalchemyLogo from "@/public/logos/technology/db/sqlalchemy.svg";
import deepseekLogo from "@/public/logos/technology/ai/deepseek.svg";
import jevLogo from "@/public/logos/technology/ai/jev.png";
import qwenLogo from "@/public/logos/technology/ai/qwen.svg";
import kimiLogo from "@/public/logos/technology/ai/kimi.svg";
import minimaxLogo from "@/public/logos/technology/ai/minimax.svg";
import maplibreLogo from "@/public/logos/technology/web/maplibre.svg";
import geodjangoLogo from "@/public/logos/technology/web/geodjango.svg";
import seleniumLogo from "@/public/logos/technology/web/selenium.svg";
import cypressLogo from "@/public/logos/technology/web/cypress.svg";
import playwrightLogo from "@/public/logos/technology/web/playwright.svg";
import fasthtmlLogo from "@/public/logos/technology/web/fasthtml.svg";
import opentelemetryLogo from "@/public/logos/technology/web/opentelemetry.svg";
import grafanaLogo from "@/public/logos/technology/web/grafana.svg";
import nginxLogo from "@/public/logos/technology/web/nginx.svg";
import prometheusLogo from "@/public/logos/technology/web/prometheus.svg";
import restLogo from "@/public/logos/technology/db/rest.svg";
import djangoNinjaLogo from "@/public/logos/technology/db/django-ninja.svg";
import websocketLogo from "@/public/logos/technology/db/websocket.svg";
import graphqlLogo from "@/public/logos/technology/db/graphql.svg";
import celeryLogo from "@/public/logos/technology/db/celery.png";
import kafkaLogo from "@/public/logos/technology/db/apache-kafka.svg";
import rabbitmqLogo from "@/public/logos/technology/db/rabbitmq.svg";
import grpcLogo from "@/public/logos/technology/db/grpc.png";
import jupyterLogo from "@/public/logos/technology/data/jupyter.svg";
import marimoLogo from "@/public/logos/technology/data/marimo.png";
import mljarStudioLogo from "@/public/logos/technology/data/mljar-studio.png";

export type Technology = {
  name: MaybeLocalized;
  /** What we use it for, in one short line. */
  text: Localized;
  logo: StaticImageData;
  /** Home page of the tool. */
  href: MaybeLocalized;
};

type TechnologyGroup = {
  id: string;
  title: Localized;
  text: Localized;
  items: Technology[];
};

/**
 * The tools we work with, by their use: the single source for the whole site. The groups
 * stand in the order of the offer. The page sorts the tools of a group by name; the strip
 * of the home page takes them as they stand here, so the best known come first.
 */
export const technologyGroups: TechnologyGroup[] = [
  {
    id: "geodezja",
    title: { pl: "Geodezja", en: "Surveying" },
    text: {
      pl: "Mapy numeryczne, obliczenia geodezyjne, pliki GML i rysunki CAD.",
      en: "Digital maps, surveying calculations, GML files and CAD drawings.",
    },
    items: [
      {
        name: "AutoCAD",
        text: {
          pl: "Rysunki CAD, wymiana plików DWG i DXF.",
          en: "CAD drawings, exchange of DWG and DXF files.",
        },
        logo: autocadLogo,
        href: "https://www.autodesk.com/products/autocad/overview",
      },
      {
        name: "EWMAPA",
        text: {
          pl: "Mapy numeryczne i dane ewidencyjne.",
          en: "Digital maps and cadastral data.",
        },
        logo: ewmapaLogo,
        href: "https://geobid.pl/",
      },
      {
        name: "TurboMAP",
        text: {
          pl: "Tworzenie i konwersja map numerycznych.",
          en: "Creating and converting digital maps.",
        },
        logo: turbomapLogo,
        href: "https://geomatyka-krakow.pl/portal/index.php/oprogramowanie/13-turbomap",
      },
      {
        name: "C-GML",
        text: {
          pl: "Edycja map obiektowych zapisanych w GML.",
          en: "Editing object-based maps saved in GML.",
        },
        logo: cgmlLogo,
        href: "https://softline.geo.pl/index.php/oferta?view=article&id=22&catid=8",
      },
      {
        name: { pl: "WinKalk i MikroMap", en: "WinKalk and MikroMap" },
        text: {
          pl: "Obliczenia geodezyjne, mapy i szkice.",
          en: "Surveying calculations, maps and sketches.",
        },
        logo: coderLogo,
        href: "https://www.coder.pl",
      },
      {
        name: "SmartGML",
        text: {
          pl: "Podgląd i edycja plików GML baz EGiB, GESUT i BDOT500.",
          en: "Viewing and editing GML files of Polish surveying databases.",
        },
        logo: smartgmlLogo,
        href: "https://smartgml.pl/",
      },
    ],
  },
  {
    id: "gis-i-mapy",
    title: { pl: "GIS i mapy", en: "GIS and maps" },
    text: {
      pl: "Programy GIS, dane przestrzenne i mapy interaktywne.",
      en: "GIS software, spatial data and interactive maps.",
    },
    items: [
      {
        name: "QGIS",
        text: {
          pl: "Analizy przestrzenne, mapy i własne wtyczki.",
          en: "Spatial analysis, maps and our own plugins.",
        },
        logo: qgisLogo,
        href: "https://www.qgis.org/",
      },
      {
        name: "GDAL",
        text: {
          pl: "Odczyt i konwersja danych rastrowych i wektorowych.",
          en: "Reading and converting raster and vector data.",
        },
        logo: gdalLogo,
        href: "https://gdal.org/en/stable/",
      },
      {
        name: "ArcGIS Pro",
        text: {
          pl: "Mapy i analizy przestrzenne w środowisku Esri.",
          en: "Maps and spatial analysis in the Esri environment.",
        },
        logo: arcgisProLogo,
        href: "https://www.esri.com/en-us/arcgis/products/arcgis-pro/overview",
      },
      {
        name: "GeoServer",
        text: {
          pl: "Udostępnianie map przez usługi WMS i WFS.",
          en: "Publishing maps through WMS and WFS services.",
        },
        logo: geoserverLogo,
        href: "https://geoserver.org/",
      },
      {
        name: "Leaflet",
        text: {
          pl: "Mapy interaktywne na stronach.",
          en: "Interactive maps on websites.",
        },
        logo: leafletLogo,
        href: "https://leafletjs.com/",
      },
      {
        name: "GeoPandas",
        text: {
          pl: "Dane przestrzenne w tabelach Pythona.",
          en: "Spatial data in Python tables.",
        },
        logo: geopandasLogo,
        href: "https://geopandas.org/",
      },
      {
        name: "MapLibre",
        text: {
          pl: "Mapy wektorowe na stronach i w aplikacjach.",
          en: "Vector maps on websites and in applications.",
        },
        logo: maplibreLogo,
        href: "https://maplibre.org/",
      },
      {
        name: "GeoLibre",
        text: {
          pl: "Otwarty GIS w przeglądarce i na komputerze.",
          en: "Open-source GIS in the browser and on the desktop.",
        },
        logo: geolibreLogo,
        href: "https://geolibre.app/",
      },
      {
        name: "RustGIS",
        text: {
          pl: "Otwarty GIS w języku Rust: mapy, edycja danych i analizy.",
          en: "Open-source GIS in Rust: maps, data editing and analysis.",
        },
        logo: rustgisLogo,
        href: "https://rustgis.app/",
      },
      {
        name: "Global Mapper",
        text: {
          pl: "Dane wysokościowe, chmury punktów i konwersja formatów.",
          en: "Elevation data, point clouds and format conversion.",
        },
        logo: globalMapperLogo,
        href: "https://www.bluemarblegeo.com/global-mapper/",
      },
      {
        name: "GeoDjango",
        text: {
          pl: "Dane przestrzenne w aplikacjach Django.",
          en: "Spatial data in Django applications.",
        },
        logo: geodjangoLogo,
        href: "https://docs.djangoproject.com/en/stable/ref/contrib/gis/",
      },
      {
        name: "SAGA GIS",
        text: {
          pl: "Analizy terenu i danych rastrowych.",
          en: "Analysis of terrain and raster data.",
        },
        logo: sagaGisLogo,
        href: "https://www.saga-gis.org/en/index.html",
      },
    ],
  },
  {
    id: "analiza-danych",
    title: { pl: "Analiza danych", en: "Data analysis" },
    text: {
      pl: "Tabele, obliczenia, notatniki i uczenie maszynowe.",
      en: "Tables, calculations, notebooks and machine learning.",
    },
    items: [
      {
        name: "pandas",
        text: {
          pl: "Porządkowanie i analiza tabel.",
          en: "Cleaning and analysing tables.",
        },
        logo: pandasLogo,
        href: "https://pandas.pydata.org/",
      },
      {
        name: "NumPy",
        text: {
          pl: "Obliczenia na dużych tablicach liczb.",
          en: "Calculations on large arrays of numbers.",
        },
        logo: numpyLogo,
        href: "https://numpy.org/",
      },
      {
        name: "PyTorch",
        text: {
          pl: "Trenowanie i uruchamianie sieci neuronowych.",
          en: "Training and running neural networks.",
        },
        logo: pytorchLogo,
        href: "https://pytorch.org/",
      },
      {
        name: "Jupyter Notebook",
        text: {
          pl: "Notatniki z kodem, wykresami i opisem.",
          en: "Notebooks with code, charts and text.",
        },
        logo: jupyterLogo,
        href: "https://jupyter.org/",
      },
      {
        name: "OpenCV",
        text: {
          pl: "Przetwarzanie i analiza obrazów.",
          en: "Image processing and analysis.",
        },
        logo: opencvLogo,
        href: "https://opencv.org/",
      },
      {
        name: "Polars",
        text: {
          pl: "Szybka praca z dużymi tabelami.",
          en: "Fast work with large tables.",
        },
        logo: polarsLogo,
        href: "https://polars.io/",
      },
      {
        name: "scikit-learn",
        text: {
          pl: "Prognozy, klasyfikacja i grupowanie danych.",
          en: "Forecasting, classification and clustering of data.",
        },
        logo: scikitlearnLogo,
        href: "https://scikit-learn.org/stable/",
      },
      {
        name: "TensorFlow",
        text: {
          pl: "Sieci neuronowe, np. do rozpoznawania obiektów.",
          en: "Neural networks, e.g. for object recognition.",
        },
        logo: tensorflowLogo,
        href: "https://www.tensorflow.org/",
      },
      {
        name: "SciPy",
        text: {
          pl: "Obliczenia naukowe: statystyka, interpolacja, optymalizacja.",
          en: "Scientific computing: statistics, interpolation, optimisation.",
        },
        logo: scipyLogo,
        href: "https://scipy.org/",
      },
      {
        name: "Pandera",
        text: {
          pl: "Sprawdzanie poprawności tabel z danymi.",
          en: "Checking that data tables are correct.",
        },
        logo: panderaLogo,
        href: "https://pandera.readthedocs.io/en/stable/",
      },
      {
        name: "Numba",
        text: {
          pl: "Przyspieszanie obliczeń w Pythonie.",
          en: "Speeding up calculations in Python.",
        },
        logo: numbaLogo,
        href: "https://numba.pydata.org/",
      },
      {
        name: "CuPy",
        text: {
          pl: "Obliczenia w stylu NumPy na karcie graficznej.",
          en: "NumPy-style calculations on the graphics card.",
        },
        logo: cupyLogo,
        href: "https://cupy.dev/",
      },
      {
        name: "marimo",
        text: {
          pl: "Notatniki Pythona, które same się przeliczają.",
          en: "Python notebooks that recalculate themselves.",
        },
        logo: marimoLogo,
        href: "https://marimo.io/",
      },
      {
        name: "MLJAR Studio",
        text: {
          pl: "Analiza plików i baz danych z pomocą AI.",
          en: "Analysing files and databases with the help of AI.",
        },
        logo: mljarStudioLogo,
        href: "https://mljar.com/",
      },
    ],
  },
  {
    id: "przeplywy-danych",
    title: { pl: "Przepływy danych", en: "Data pipelines" },
    text: {
      pl: "Harmonogramy, strumienie i przetwarzanie dużych zbiorów.",
      en: "Schedules, streams and processing of large datasets.",
    },
    items: [
      {
        name: "Apache Airflow",
        text: {
          pl: "Uruchamianie procesów według harmonogramu.",
          en: "Running workflows on a schedule.",
        },
        logo: airflowLogo,
        href: "https://airflow.apache.org/",
      },
      {
        name: "Apache Kafka",
        text: {
          pl: "Strumienie zdarzeń w czasie rzeczywistym.",
          en: "Event streams in real time.",
        },
        logo: kafkaLogo,
        href: "https://kafka.apache.org/",
      },
      {
        name: "Dagster",
        text: {
          pl: "Planowanie i monitorowanie przetwarzania danych.",
          en: "Scheduling and monitoring data pipelines.",
        },
        logo: dagsterLogo,
        href: "https://dagster.io/",
      },
      {
        name: "PySpark",
        text: {
          pl: "Przetwarzanie bardzo dużych zbiorów na wielu maszynach.",
          en: "Processing very large datasets on many machines.",
        },
        logo: sparkLogo,
        href: "https://spark.apache.org/docs/latest/api/python/",
      },
      {
        name: "Dask",
        text: {
          pl: "Równoległe przetwarzanie dużych zbiorów danych.",
          en: "Parallel processing of large datasets.",
        },
        logo: daskLogo,
        href: "https://dask.org/",
      },
      {
        name: "Luigi",
        text: {
          pl: "Łączenie zadań w ciągi przetwarzania danych.",
          en: "Chaining tasks into data pipelines.",
        },
        logo: luigiLogo,
        href: "https://github.com/spotify/luigi",
      },
    ],
  },
  {
    id: "bazy-danych",
    title: { pl: "Bazy danych", en: "Databases" },
    text: {
      pl: "Bazy relacyjne, przestrzenne i nierelacyjne oraz praca z nimi.",
      en: "Relational, spatial and non-relational databases and tools for them.",
    },
    items: [
      {
        name: "PostgreSQL",
        text: { pl: "Relacyjna baza danych.", en: "A relational database." },
        logo: postgresLogo,
        href: "https://www.postgresql.org/",
      },
      {
        name: "PostGIS",
        text: {
          pl: "Dane przestrzenne w PostgreSQL.",
          en: "Spatial data in PostgreSQL.",
        },
        logo: postgisLogo,
        href: "https://postgis.net/",
      },
      {
        name: "DuckDB",
        text: {
          pl: "Szybkie analizy dużych plików z danymi.",
          en: "Fast analysis of large data files.",
        },
        logo: duckdbLogo,
        href: "https://duckdb.org/",
      },
      {
        name: "Redis",
        text: {
          pl: "Szybka pamięć podręczna i kolejki.",
          en: "A fast cache and queues.",
        },
        logo: redisLogo,
        href: "https://redis.io/",
      },
      {
        name: "MySQL",
        text: {
          pl: "Relacyjna baza danych aplikacji webowych.",
          en: "A relational database for web applications.",
        },
        logo: mysqlLogo,
        href: "https://www.mysql.com/",
      },
      {
        name: "MongoDB",
        text: {
          pl: "Baza danych z dokumentami w stylu JSON.",
          en: "A database of JSON-like documents.",
        },
        logo: mongodbLogo,
        href: "https://www.mongodb.com/",
      },
      {
        name: "SQL",
        text: {
          pl: "Język zapytań do baz danych.",
          en: "A database query language.",
        },
        logo: sqlLogo,
        href: "https://www.w3schools.com/sql/sql_intro.asp",
      },
      {
        name: "InfluxDB",
        text: {
          pl: "Szeregi czasowe, np. pomiary z czujników.",
          en: "Time series, e.g. sensor measurements.",
        },
        logo: influxLogo,
        href: "https://www.influxdata.com/",
      },
      {
        name: "SQLAlchemy",
        text: {
          pl: "Praca z bazami danych w Pythonie.",
          en: "Working with databases in Python.",
        },
        logo: sqlalchemyLogo,
        href: "https://www.sqlalchemy.org/",
      },
      {
        name: "DBeaver",
        text: {
          pl: "Przeglądanie i edycja różnych baz danych.",
          en: "Browsing and editing various databases.",
        },
        logo: dbeaverLogo,
        href: "https://dbeaver.io/",
      },
    ],
  },
  {
    id: "strony-i-aplikacje",
    title: { pl: "Strony i aplikacje", en: "Websites and apps" },
    text: {
      pl: "Wygląd i działanie stron, aplikacji webowych i dashboardów.",
      en: "The look and behaviour of websites, web applications and dashboards.",
    },
    items: [
      {
        name: "Next.js",
        text: {
          pl: "Strony i aplikacje oparte na React.",
          en: "Websites and applications built on React.",
        },
        logo: nextJsLogo,
        href: "https://nextjs.org/",
      },
      {
        name: {
          pl: "JavaScript i TypeScript",
          en: "JavaScript and TypeScript",
        },
        text: {
          pl: "Języki aplikacji działających w przeglądarce.",
          en: "The languages of applications that run in the browser.",
        },
        logo: jsTsLogo,
        href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      },
      {
        name: "Vue.js",
        text: {
          pl: "Interfejsy aplikacji webowych.",
          en: "Web application interfaces.",
        },
        logo: vueLogo,
        href: "https://vuejs.org/",
      },
      {
        name: "CSS",
        text: {
          pl: "Wygląd i animacje stron.",
          en: "How websites look and animate.",
        },
        logo: cssLogo,
        href: "https://developer.mozilla.org/en-US/docs/Web/CSS",
      },
      {
        name: "Figma",
        text: {
          pl: "Projekty stron i interfejsów.",
          en: "Website and interface design.",
        },
        logo: figmaLogo,
        href: "https://www.figma.com/",
      },
      {
        name: "Nuxt",
        text: {
          pl: "Strony i aplikacje oparte na Vue.",
          en: "Websites and applications built on Vue.",
        },
        logo: nuxtLogo,
        href: "https://nuxt.com/",
      },
      {
        name: "Astro",
        text: {
          pl: "Szybkie strony z treścią, np. blogi i dokumentacje.",
          en: "Fast content websites, e.g. blogs and documentation.",
        },
        logo: astroLogo,
        href: "https://astro.build/",
      },
      {
        name: "Streamlit",
        text: {
          pl: "Proste aplikacje do pracy z danymi.",
          en: "Simple applications for working with data.",
        },
        logo: streamlitLogo,
        href: "https://streamlit.io/",
      },
      {
        name: "Dash",
        text: {
          pl: "Interaktywne dashboardy w Pythonie.",
          en: "Interactive dashboards in Python.",
        },
        logo: dashLogo,
        href: "https://dash.plotly.com/",
      },
      {
        name: "Sass/SCSS",
        text: {
          pl: "Style stron pisane w rozszerzonym CSS.",
          en: "Website styles written in extended CSS.",
        },
        logo: sassLogo,
        href: "https://sass-lang.com/",
      },
      {
        name: "Adobe Photoshop",
        text: {
          pl: "Obróbka grafiki i zdjęć.",
          en: "Editing graphics and photos.",
        },
        logo: psLogo,
        href: {
          pl: "https://www.adobe.com/pl/products/photoshop.html",
          en: "https://www.adobe.com/products/photoshop.html",
        },
      },
    ],
  },
  {
    id: "backend-i-api",
    title: { pl: "Backend i API", en: "Backend and APIs" },
    text: {
      pl: "Część serwerowa aplikacji, wymiana danych i zadania w tle.",
      en: "The server side of applications, data exchange and background tasks.",
    },
    items: [
      {
        name: "Django",
        text: {
          pl: "Rozbudowane aplikacje webowe w Pythonie.",
          en: "Large web applications in Python.",
        },
        logo: djangoLogo,
        href: "https://www.djangoproject.com/",
      },
      {
        name: "FastAPI",
        text: {
          pl: "API w Pythonie z automatyczną dokumentacją.",
          en: "APIs in Python with automatic documentation.",
        },
        logo: fastapiLogo,
        href: "https://fastapi.tiangolo.com/",
      },
      {
        name: "Node.js",
        text: {
          pl: "Uruchamianie JavaScriptu na serwerze.",
          en: "Running JavaScript on a server.",
        },
        logo: nodeLogo,
        href: "https://nodejs.org/en/",
      },
      {
        name: "GraphQL",
        text: {
          pl: "API, w którym klient wybiera potrzebne pola.",
          en: "An API where the client picks the fields it needs.",
        },
        logo: graphqlLogo,
        href: "https://graphql.org/",
      },
      {
        name: "Flask",
        text: {
          pl: "Lekkie aplikacje i usługi w Pythonie.",
          en: "Lightweight applications and services in Python.",
        },
        logo: flaskLogo,
        href: "https://flask.palletsprojects.com/",
      },
      {
        name: "Celery",
        text: {
          pl: "Zadania w tle i harmonogramy w Pythonie.",
          en: "Background tasks and schedules in Python.",
        },
        logo: celeryLogo,
        href: "https://docs.celeryq.dev/en/stable/",
      },
      {
        name: "RabbitMQ",
        text: {
          pl: "Kolejki wiadomości między usługami.",
          en: "Message queues between services.",
        },
        logo: rabbitmqLogo,
        href: "https://www.rabbitmq.com/",
      },
      {
        name: "Pydantic",
        text: {
          pl: "Walidacja danych na podstawie typów Pythona.",
          en: "Data validation based on Python types.",
        },
        logo: pydanticLogo,
        href: "https://pydantic.dev/",
      },
      {
        name: "Django Ninja",
        text: {
          pl: "API w aplikacjach Django z walidacją danych.",
          en: "APIs in Django applications with data validation.",
        },
        logo: djangoNinjaLogo,
        href: "https://django-ninja.dev/",
      },
      {
        name: "REST",
        text: {
          pl: "Styl budowy API opartych na HTTP.",
          en: "A style of building APIs over HTTP.",
        },
        logo: restLogo,
        href: "https://developer.mozilla.org/en-US/docs/Glossary/REST",
      },
      {
        name: "WebSocket",
        text: {
          pl: "Dwukierunkowa komunikacja na żywo.",
          en: "Live two-way communication.",
        },
        logo: websocketLogo,
        href: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API",
      },
      {
        name: "gRPC",
        text: {
          pl: "Wywoływanie funkcji w innych usługach.",
          en: "Calling functions in other services.",
        },
        logo: grpcLogo,
        href: "https://grpc.io/",
      },
      {
        name: "FastHTML",
        text: {
          pl: "Proste aplikacje webowe w samym Pythonie.",
          en: "Simple web applications in pure Python.",
        },
        logo: fasthtmlLogo,
        href: "https://fastht.ml/",
      },
    ],
  },
  {
    id: "kod-i-testy",
    title: { pl: "Kod i testy", en: "Code and testing" },
    text: {
      pl: "Pisanie kodu, historia zmian, testy i kontrola jakości.",
      en: "Writing code, version history, testing and quality checks.",
    },
    items: [
      {
        name: "Git",
        text: {
          pl: "Historia zmian w kodzie.",
          en: "The history of changes in code.",
        },
        logo: gitLogo,
        href: "https://git-scm.com/",
      },
      {
        name: "Visual Studio Code",
        text: { pl: "Edytor kodu.", en: "A code editor." },
        logo: vscLogo,
        href: "https://code.visualstudio.com/",
      },
      {
        name: "Playwright",
        text: {
          pl: "Testy stron w różnych przeglądarkach.",
          en: "Testing websites across browsers.",
        },
        logo: playwrightLogo,
        href: "https://playwright.dev/",
      },
      {
        name: "uv",
        text: {
          pl: "Pakiety i środowiska Pythona.",
          en: "Python packages and environments.",
        },
        logo: uvLogo,
        href: "https://docs.astral.sh/uv/",
      },
      {
        name: "Vite+",
        text: {
          pl: "Budowanie, testy i kontrola kodu aplikacji webowych.",
          en: "Building, testing and checking the code of web applications.",
        },
        logo: vitePlusLogo,
        href: "https://viteplus.dev/",
      },
      {
        name: "Selenium",
        text: {
          pl: "Automatyzacja przeglądarki i testy stron.",
          en: "Browser automation and website testing.",
        },
        logo: seleniumLogo,
        href: "https://www.selenium.dev/",
      },
      {
        name: "Cypress",
        text: {
          pl: "Testy aplikacji webowych w przeglądarce.",
          en: "Testing web applications in the browser.",
        },
        logo: cypressLogo,
        href: "https://www.cypress.io/",
      },
      {
        name: "Pyrefly",
        text: {
          pl: "Kontrola typów w dużych projektach Pythona.",
          en: "Type checking in large Python projects.",
        },
        logo: pyreflyLogo,
        href: "https://pyrefly.org/",
      },
      {
        name: "ty",
        text: {
          pl: "Kontrola typów w Pythonie od twórców uv.",
          en: "Type checking in Python from the makers of uv.",
        },
        logo: tyLogo,
        href: "https://docs.astral.sh/ty/",
      },
      {
        name: "Fallow",
        text: {
          pl: "Wykrywanie zbędnego i powtórzonego kodu JS i TS.",
          en: "Finding unused and duplicated JS and TS code.",
        },
        logo: fallowLogo,
        href: "https://fallow.tools/",
      },
    ],
  },
  {
    id: "serwery-i-monitoring",
    title: { pl: "Serwery i monitoring", en: "Servers and monitoring" },
    text: {
      pl: "Serwery, sieć i nadzór nad działaniem aplikacji.",
      en: "Servers, networking and monitoring of applications.",
    },
    items: [
      {
        name: "Linux",
        text: {
          pl: "System operacyjny serwerów i komputerów.",
          en: "An operating system for servers and computers.",
        },
        logo: linuxLogo,
        href: "https://www.linux.org/",
      },
      {
        name: "Grafana",
        text: {
          pl: "Wykresy i alerty z monitoringu.",
          en: "Monitoring charts and alerts.",
        },
        logo: grafanaLogo,
        href: "https://grafana.com/",
      },
      {
        name: "NGINX",
        text: {
          pl: "Serwer WWW i reverse proxy.",
          en: "A web server and reverse proxy.",
        },
        logo: nginxLogo,
        href: "https://nginx.org/",
      },
      {
        name: "Prometheus",
        text: {
          pl: "Metryki i monitoring serwerów i aplikacji.",
          en: "Metrics and monitoring of servers and applications.",
        },
        logo: prometheusLogo,
        href: "https://prometheus.io/",
      },
      {
        name: "Tailscale",
        text: {
          pl: "Bezpieczna sieć prywatna między urządzeniami.",
          en: "A secure private network between devices.",
        },
        logo: tailscaleLogo,
        href: "https://tailscale.com/",
      },
      {
        name: "OpenTelemetry",
        text: {
          pl: "Ślady, metryki i logi z działania aplikacji.",
          en: "Traces, metrics and logs from running applications.",
        },
        logo: opentelemetryLogo,
        href: "https://opentelemetry.io/",
      },
    ],
  },
  {
    id: "modele-ai",
    title: { pl: "Modele AI", en: "AI models" },
    text: {
      pl: "Modele językowe w chmurze i do uruchomienia lokalnie.",
      en: "Language models in the cloud and to run locally.",
    },
    items: [
      {
        name: "Claude",
        text: {
          pl: "Modele i agent Claude Code do pracy z kodem i dokumentami.",
          en: "Models and the Claude Code agent for code and documents.",
        },
        logo: claudeLogo,
        href: "https://claude.com/",
      },
      {
        name: "Gemini",
        text: {
          pl: "Modele językowe Google.",
          en: "Google’s language models.",
        },
        logo: geminiLogo,
        href: "https://gemini.google.com/",
      },
      {
        name: "Bielik",
        text: {
          pl: "Polskie otwarte modele językowe.",
          en: "Open Polish language models.",
        },
        logo: bielikLogo,
        href: "https://www.bielik.ai/",
      },
      {
        name: "DeepSeek",
        text: {
          pl: "Modele językowe do kodu i rozumowania.",
          en: "Language models for code and reasoning.",
        },
        logo: deepseekLogo,
        href: "https://www.deepseek.com/",
      },
      {
        name: "Qwen",
        text: {
          pl: "Modele językowe Alibaby, w dużej części otwarte.",
          en: "Language models by Alibaba, many of them open.",
        },
        logo: qwenLogo,
        href: "https://qwen.ai/",
      },
      {
        name: "Kimi",
        text: {
          pl: "Modele Moonshot AI do kodu i pracy agentów.",
          en: "Moonshot AI models for code and agents.",
        },
        logo: kimiLogo,
        href: "https://www.kimi.com/",
      },
      {
        name: "MiniMax",
        text: {
          pl: "Modele do tekstu, głosu, obrazu i wideo.",
          en: "Models for text, voice, images and video.",
        },
        logo: minimaxLogo,
        href: "https://www.minimax.io/",
      },
      {
        name: "Jev",
        text: {
          pl: "Model do szybkich decyzji w programach.",
          en: "A model for fast decisions inside software.",
        },
        logo: jevLogo,
        href: "https://typesafe.ai/",
      },
    ],
  },
  {
    id: "narzedzia-ai",
    title: { pl: "Narzędzia AI", en: "AI tools" },
    text: {
      pl: "Agenci do programowania, modele na własnym komputerze i automatyzacja.",
      en: "Coding agents, models on your own computer and automation.",
    },
    items: [
      {
        name: "Codex",
        text: {
          pl: "Agent OpenAI do programowania.",
          en: "OpenAI’s coding agent.",
        },
        logo: codexLogo,
        href: "https://openai.com/codex/",
      },
      {
        name: "Ollama",
        text: {
          pl: "Uruchamianie modeli językowych na własnym komputerze.",
          en: "Running language models on your own computer.",
        },
        logo: ollamaLogo,
        href: "https://ollama.com/",
      },
      {
        name: "n8n",
        text: {
          pl: "Automatyzacja procesów i łączenie usług, także z AI.",
          en: "Automating processes and connecting services, also with AI.",
        },
        logo: n8nLogo,
        href: "https://n8n.io/",
      },
      {
        name: "Herdr",
        text: {
          pl: "Agenci do programowania działający w tle.",
          en: "Coding agents running in the background.",
        },
        logo: herdrLogo,
        href: "https://herdr.dev/",
      },
      {
        name: "Orca",
        text: {
          pl: "Wiele agentów naraz, każdy na własnej kopii projektu.",
          en: "Many agents at once, each on its own copy of the project.",
        },
        logo: orcaLogo,
        href: "https://orca.dev/",
      },
      {
        name: "T3 Code",
        text: {
          pl: "Różni agenci do programowania w jednej aplikacji.",
          en: "Different coding agents in one application.",
        },
        logo: t3CodeLogo,
        href: "https://t3.codes/",
      },
      {
        name: "Hermes Agent",
        text: {
          pl: "Otwarty agent AI, który zapamiętuje sposoby pracy.",
          en: "An open-source AI agent that remembers how to do tasks.",
        },
        logo: hermesLogo,
        href: "https://hermesagent.com/",
      },
      {
        name: "Rex",
        text: {
          pl: "Terminal do pracy na wielu komputerach, także z agentami.",
          en: "A terminal for working on many machines, also with agents.",
        },
        logo: rexLogo,
        href: "https://www.superlogical.com/rex",
      },
      {
        name: "Pi | Pi Roam",
        text: {
          pl: "Agent do kodu w terminalu i wspólna przestrzeń pracy.",
          en: "A terminal coding agent and a shared workspace.",
        },
        logo: piLogo,
        href: "https://pi.dev/",
      },
      {
        name: "LM Studio",
        text: {
          pl: "Rozmowa z lokalnymi modelami i ich udostępnianie.",
          en: "Chatting with local models and serving them.",
        },
        logo: lmStudioLogo,
        href: "https://lmstudio.ai/",
      },
    ],
  },
  {
    id: "organizacja-pracy",
    title: { pl: "Organizacja pracy", en: "Work tools" },
    text: {
      pl: "Zadania, notatki, diagramy, dyktowanie i pliki.",
      en: "Tasks, notes, diagrams, dictation and files.",
    },
    items: [
      {
        name: "Jira",
        text: {
          pl: "Planowanie zadań i śledzenie postępu prac.",
          en: "Planning tasks and tracking progress.",
        },
        logo: jiraLogo,
        href: "https://www.atlassian.com/software/jira",
      },
      {
        name: "Notion",
        text: {
          pl: "Notatki, dokumentacja i baza wiedzy.",
          en: "Notes, documentation and a knowledge base.",
        },
        logo: notionLogo,
        href: "https://www.notion.com/",
      },
      {
        name: "draw.io",
        text: { pl: "Diagramy i schematy.", en: "Diagrams and flowcharts." },
        logo: drawioLogo,
        href: "https://www.drawio.com/",
      },
      {
        name: "Mermaid",
        text: {
          pl: "Diagramy zapisane jako tekst.",
          en: "Diagrams written as text.",
        },
        logo: mermaidLogo,
        href: "https://mermaid.js.org/",
      },
      {
        name: "Handy",
        text: {
          pl: "Dyktowanie na własnym komputerze, otwarty kod.",
          en: "Dictation on your own computer, open source.",
        },
        logo: handyLogo,
        href: "https://handy.computer/",
      },
      {
        name: "Wispr Flow",
        text: {
          pl: "Dyktowanie tekstu w dowolnej aplikacji.",
          en: "Dictating text in any application.",
        },
        logo: whisperflowLogo,
        href: "https://wisprflow.ai/",
      },
      {
        name: "rustyfiles",
        text: {
          pl: "Menedżer plików z kartami i dwoma panelami.",
          en: "A file manager with tabs and dual panes.",
        },
        logo: rustyfilesLogo,
        href: "https://rustyfiles.com/",
      },
    ],
  },
];

export const technologies = technologyGroups.flatMap((group) => group.items);

/** The same tools, one from each group in turn: a strip of them shows the whole range at once. */
export const technologiesMixed: Technology[] = Array.from(
  { length: Math.max(...technologyGroups.map(({ items }) => items.length)) },
  (_, index) => technologyGroups.flatMap(({ items }) => items[index] ?? []),
).flat();
