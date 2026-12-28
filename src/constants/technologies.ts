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

/** The tools we work with, by their use: the single source for the whole site. */
export const technologyGroups: TechnologyGroup[] = [
  {
    id: "ai",
    title: { pl: "AI", en: "AI" },
    text: {
      pl: "Modele językowe i narzędzia do pracy z nimi: w chmurze i uruchamiane lokalnie.",
      en: "Language models and tools for working with them: in the cloud and running locally.",
    },
    items: [
      {
        name: "Claude",
        text: {
          pl: "Modele i agent Claude Code do pracy z kodem i dokumentami.",
          en: "Models and the Claude Code agent for working with code and documents.",
        },
        logo: claudeLogo,
        href: "https://claude.com/",
      },
      {
        name: "Codex",
        text: {
          pl: "Agent OpenAI do programowania.",
          en: "OpenAI’s programming agent.",
        },
        logo: codexLogo,
        href: "https://openai.com/codex/",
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
        name: "Ollama",
        text: {
          pl: "Uruchamianie modeli językowych na własnym komputerze.",
          en: "Running language models on your own computer.",
        },
        logo: ollamaLogo,
        href: "https://ollama.com/",
      },
      {
        name: "Bielik",
        text: { pl: "Polski model językowy.", en: "A Polish language model." },
        logo: bielikLogo,
        href: "https://www.bielik.ai/",
      },
      {
        name: "Herdr",
        text: {
          pl: "Aplikacja do pracy z wieloma agentami naraz.",
          en: "An application for working with many agents at once.",
        },
        logo: herdrLogo,
        href: "https://www.herdr.dev/",
      },
      {
        name: "T3 Code",
        text: {
          pl: "Zarządzanie agentami do programowania.",
          en: "Managing programming agents.",
        },
        logo: t3CodeLogo,
        href: "https://t3.codes/",
      },
      {
        name: "Hermes",
        text: {
          pl: "Otwarty agent AI z pamięcią i umiejętnościami.",
          en: "An open-source AI agent with memory and skills.",
        },
        logo: hermesLogo,
        href: "https://hermes-agent.nousresearch.com/",
      },
      {
        name: "LM Studio",
        text: {
          pl: "Modele lokalne z wygodnym interfejsem.",
          en: "Local models with a convenient interface.",
        },
        logo: lmStudioLogo,
        href: "https://lmstudio.ai/",
      },
      {
        name: "Handy",
        text: {
          pl: "Zamiana mowy na tekst, otwarty kod.",
          en: "Speech to text, open source.",
        },
        logo: handyLogo,
        href: "https://handy.computer/",
      },
      {
        name: "Wispr Flow",
        text: {
          pl: "Dyktowanie tekstu głosem.",
          en: "Dictating text by voice.",
        },
        logo: whisperflowLogo,
        href: "https://wisprflow.ai/",
      },
    ],
  },
  {
    id: "geodezja",
    title: { pl: "Geodezja", en: "Surveying" },
    text: {
      pl: "Oprogramowanie do map numerycznych i opracowań geodezyjnych, CAD i GIS.",
      en: "Software for digital maps and surveying work, CAD and GIS.",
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
        name: "EWMAPA",
        text: {
          pl: "Mapy numeryczne i dane ewidencyjne.",
          en: "Digital maps and cadastral data.",
        },
        logo: ewmapaLogo,
        href: "https://geobid.pl/",
      },
      {
        name: "TurboMap",
        text: {
          pl: "Mapy numeryczne i obiektowe.",
          en: "Digital and object-based maps.",
        },
        logo: turbomapLogo,
        href: "https://geomatyka-krakow.pl/portal/index.php/oprogramowanie/13-turbomap",
      },
      {
        name: "C-GML",
        text: {
          pl: "Dane geodezyjne w formacie GML.",
          en: "Surveying data in GML format.",
        },
        logo: cgmlLogo,
        href: "https://softline.geo.pl/index.php/oferta?view=article&id=22&catid=8",
      },
      {
        name: { pl: "WinKalk i MikroMap", en: "WinKalk and MikroMap" },
        text: {
          pl: "Obliczenia geodezyjne i mapy firmy Coder.",
          en: "Surveying calculations and maps by Coder.",
        },
        logo: coderLogo,
        href: "https://www.coder.pl",
      },
      {
        name: "AutoCAD",
        text: {
          pl: "Rysunki CAD, wymiana plików DWG i DXF.",
          en: "CAD drawings, exchange of DWG and DXF files.",
        },
        logo: autocadLogo,
        href: "https://www.autodesk.com/products/autocad/overview",
      },
    ],
  },
  {
    id: "strony-aplikacje-mapy",
    title: {
      pl: "Strony, aplikacje i mapy",
      en: "Websites, applications and maps",
    },
    text: {
      pl: "Strony i aplikacje webowe, dashboardy oraz mapy interaktywne.",
      en: "Websites and web applications, dashboards and interactive maps.",
    },
    items: [
      {
        name: "Next.js",
        text: {
          pl: "Szybkie strony i aplikacje webowe.",
          en: "Fast websites and web applications.",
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
        name: "CSS",
        text: {
          pl: "Wygląd i animacje stron.",
          en: "The look and animations of websites.",
        },
        logo: cssLogo,
        href: "https://developer.mozilla.org/en-US/docs/Web/CSS",
      },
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
        text: { pl: "Szybkie API w Pythonie.", en: "Fast APIs in Python." },
        logo: fastapiLogo,
        href: "https://fastapi.tiangolo.com/",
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
        name: "Dash",
        text: {
          pl: "Interaktywne dashboardy w Pythonie.",
          en: "Interactive dashboards in Python.",
        },
        logo: dashLogo,
        href: "https://dash.plotly.com/",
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
        name: "Leaflet",
        text: {
          pl: "Mapy interaktywne na stronach.",
          en: "Interactive maps on websites.",
        },
        logo: leafletLogo,
        href: "https://leafletjs.com/",
      },
      {
        name: "GeoServer",
        text: {
          pl: "Udostępnianie map i danych przestrzennych.",
          en: "Publishing maps and spatial data.",
        },
        logo: geoserverLogo,
        href: "https://geoserver.org/",
      },
    ],
  },
  {
    id: "analiza-danych",
    title: {
      pl: "Analiza i przetwarzanie danych",
      en: "Data analysis and processing",
    },
    text: {
      pl: "Przetwarzanie danych przestrzennych i tabelarycznych, uczenie maszynowe.",
      en: "Processing of spatial and tabular data, machine learning.",
    },
    items: [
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
        name: "GeoPandas",
        text: {
          pl: "Dane przestrzenne w tabelach Pythona.",
          en: "Spatial data in Python tables.",
        },
        logo: geopandasLogo,
        href: "https://geopandas.org/",
      },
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
        name: "SAGA GIS",
        text: {
          pl: "Analizy terenu i danych rastrowych.",
          en: "Analysis of terrain and raster data.",
        },
        logo: sagaGisLogo,
        href: "https://www.saga-gis.org/en/index.html",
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
    ],
  },
  {
    id: "bazy-danych",
    title: { pl: "Bazy danych", en: "Databases" },
    text: {
      pl: "Bazy relacyjne i przestrzenne, bazy szeregów czasowych oraz bazy nierelacyjne.",
      en: "Relational and spatial databases, time series databases and non-relational databases.",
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
        name: "SQL",
        text: {
          pl: "Język zapytań do baz danych.",
          en: "A database query language.",
        },
        logo: sqlLogo,
        href: "https://www.w3schools.com/sql/sql_intro.asp",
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
        name: "InfluxDB",
        text: {
          pl: "Szeregi czasowe, np. pomiary z czujników.",
          en: "Time series, e.g. sensor measurements.",
        },
        logo: influxLogo,
        href: "https://www.influxdata.com/",
      },
      {
        name: "MongoDB",
        text: { pl: "Baza dokumentowa.", en: "A document database." },
        logo: mongodbLogo,
        href: "https://www.mongodb.com/",
      },
    ],
  },
  {
    id: "narzedzia",
    title: { pl: "Narzędzia", en: "Tools" },
    text: {
      pl: "Kontrola wersji, edytor kodu, zarządzanie zadaniami i środowisko pracy.",
      en: "Version control, a code editor, task management and the working environment.",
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
        name: "Jira",
        text: {
          pl: "Planowanie zadań i postępu prac.",
          en: "Planning tasks and tracking progress.",
        },
        logo: jiraLogo,
        href: "https://www.atlassian.com/software/jira",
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
        name: "Linux",
        text: {
          pl: "System serwerów i środowisk pracy.",
          en: "The operating system of our servers and working environments.",
        },
        logo: linuxLogo,
        href: "https://www.linux.org/",
      },
      {
        name: "Adobe Photoshop",
        text: {
          pl: "Obróbka grafiki i zdjęć.",
          en: "Editing graphics and photos.",
        },
        logo: psLogo,
        href: {
          pl: "https://www.adobe.com/pl/products/photoshop.html#modal-hash",
          en: "https://www.adobe.com/products/photoshop.html",
        },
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
