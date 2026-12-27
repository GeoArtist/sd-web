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
  name: string;
  /** What we use it for, in one short line. */
  text: string;
  logo: StaticImageData;
  /** Home page of the tool. */
  href: string;
};

type TechnologyGroup = {
  id: string;
  title: string;
  text: string;
  items: Technology[];
};

/** The tools we work with, by their use: the single source for the whole site. */
export const technologyGroups: TechnologyGroup[] = [
  {
    id: "ai",
    title: "AI",
    text: "Modele językowe i narzędzia do pracy z nimi: w chmurze i uruchamiane lokalnie.",
    items: [
      {
        name: "Claude",
        text: "Modele i agent Claude Code do pracy z kodem i dokumentami.",
        logo: claudeLogo,
        href: "https://claude.com/",
      },
      {
        name: "Codex",
        text: "Agent OpenAI do programowania.",
        logo: codexLogo,
        href: "https://openai.com/codex/",
      },
      {
        name: "Gemini",
        text: "Modele językowe Google.",
        logo: geminiLogo,
        href: "https://gemini.google.com/",
      },
      {
        name: "Ollama",
        text: "Uruchamianie modeli językowych na własnym komputerze.",
        logo: ollamaLogo,
        href: "https://ollama.com/",
      },
      {
        name: "Bielik",
        text: "Polski model językowy.",
        logo: bielikLogo,
        href: "https://www.bielik.ai/",
      },
      {
        name: "Herdr",
        text: "Aplikacja do pracy z wieloma agentami naraz.",
        logo: herdrLogo,
        href: "https://www.herdr.dev/",
      },
      {
        name: "T3 Code",
        text: "Zarządzanie agentami do programowania.",
        logo: t3CodeLogo,
        href: "https://t3.codes/",
      },
      {
        name: "Hermes",
        text: "Otwarty agent AI z pamięcią i umiejętnościami.",
        logo: hermesLogo,
        href: "https://hermes-agent.nousresearch.com/",
      },
      {
        name: "LM Studio",
        text: "Modele lokalne z wygodnym interfejsem.",
        logo: lmStudioLogo,
        href: "https://lmstudio.ai/",
      },
      {
        name: "Handy",
        text: "Zamiana mowy na tekst, otwarty kod.",
        logo: handyLogo,
        href: "https://handy.computer/",
      },
      {
        name: "Wispr Flow",
        text: "Dyktowanie tekstu głosem.",
        logo: whisperflowLogo,
        href: "https://wisprflow.ai/",
      },
    ],
  },
  {
    id: "geodezja",
    title: "Geodezja",
    text: "Oprogramowanie do map numerycznych i opracowań geodezyjnych, CAD i GIS.",
    items: [
      {
        name: "QGIS",
        text: "Analizy przestrzenne, mapy i własne wtyczki.",
        logo: qgisLogo,
        href: "https://www.qgis.org/",
      },
      {
        name: "EWMAPA",
        text: "Mapy numeryczne i dane ewidencyjne.",
        logo: ewmapaLogo,
        href: "https://geobid.pl/",
      },
      {
        name: "TurboMap",
        text: "Mapy numeryczne i obiektowe.",
        logo: turbomapLogo,
        href: "https://geomatyka-krakow.pl/portal/index.php/oprogramowanie/13-turbomap",
      },
      {
        name: "C-GML",
        text: "Dane geodezyjne w formacie GML.",
        logo: cgmlLogo,
        href: "https://softline.geo.pl/index.php/oferta?view=article&id=22&catid=8",
      },
      {
        name: "WinKalk i MikroMap",
        text: "Obliczenia geodezyjne i mapy firmy Coder.",
        logo: coderLogo,
        href: "https://www.coder.pl",
      },
      {
        name: "AutoCAD",
        text: "Rysunki CAD, wymiana plików DWG i DXF.",
        logo: autocadLogo,
        href: "https://www.autodesk.com/products/autocad/overview",
      },
    ],
  },
  {
    id: "strony-aplikacje-mapy",
    title: "Strony, aplikacje i mapy",
    text: "Strony i aplikacje webowe, dashboardy oraz mapy interaktywne.",
    items: [
      {
        name: "Next.js",
        text: "Szybkie strony i aplikacje webowe.",
        logo: nextJsLogo,
        href: "https://nextjs.org/",
      },
      {
        name: "JavaScript i TypeScript",
        text: "Języki aplikacji działających w przeglądarce.",
        logo: jsTsLogo,
        href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      },
      {
        name: "CSS",
        text: "Wygląd i animacje stron.",
        logo: cssLogo,
        href: "https://developer.mozilla.org/en-US/docs/Web/CSS",
      },
      {
        name: "Django",
        text: "Rozbudowane aplikacje webowe w Pythonie.",
        logo: djangoLogo,
        href: "https://www.djangoproject.com/",
      },
      {
        name: "FastAPI",
        text: "Szybkie API w Pythonie.",
        logo: fastapiLogo,
        href: "https://fastapi.tiangolo.com/",
      },
      {
        name: "Flask",
        text: "Lekkie aplikacje i usługi w Pythonie.",
        logo: flaskLogo,
        href: "https://flask.palletsprojects.com/",
      },
      {
        name: "Dash",
        text: "Interaktywne dashboardy w Pythonie.",
        logo: dashLogo,
        href: "https://dash.plotly.com/",
      },
      {
        name: "Streamlit",
        text: "Proste aplikacje do pracy z danymi.",
        logo: streamlitLogo,
        href: "https://streamlit.io/",
      },
      {
        name: "Leaflet",
        text: "Mapy interaktywne na stronach.",
        logo: leafletLogo,
        href: "https://leafletjs.com/",
      },
      {
        name: "GeoServer",
        text: "Udostępnianie map i danych przestrzennych.",
        logo: geoserverLogo,
        href: "https://geoserver.org/",
      },
    ],
  },
  {
    id: "analiza-danych",
    title: "Analiza i przetwarzanie danych",
    text: "Przetwarzanie danych przestrzennych i tabelarycznych, uczenie maszynowe.",
    items: [
      {
        name: "GDAL",
        text: "Odczyt i konwersja danych rastrowych i wektorowych.",
        logo: gdalLogo,
        href: "https://gdal.org/en/stable/",
      },
      {
        name: "GeoPandas",
        text: "Dane przestrzenne w tabelach Pythona.",
        logo: geopandasLogo,
        href: "https://geopandas.org/",
      },
      {
        name: "pandas",
        text: "Porządkowanie i analiza tabel.",
        logo: pandasLogo,
        href: "https://pandas.pydata.org/",
      },
      {
        name: "NumPy",
        text: "Obliczenia na dużych tablicach liczb.",
        logo: numpyLogo,
        href: "https://numpy.org/",
      },
      {
        name: "SAGA GIS",
        text: "Analizy terenu i danych rastrowych.",
        logo: sagaGisLogo,
        href: "https://www.saga-gis.org/en/index.html",
      },
      {
        name: "scikit-learn",
        text: "Prognozy, klasyfikacja i grupowanie danych.",
        logo: scikitlearnLogo,
        href: "https://scikit-learn.org/stable/",
      },
      {
        name: "TensorFlow",
        text: "Sieci neuronowe, np. do rozpoznawania obiektów.",
        logo: tensorflowLogo,
        href: "https://www.tensorflow.org/",
      },
    ],
  },
  {
    id: "bazy-danych",
    title: "Bazy danych",
    text: "Bazy relacyjne i przestrzenne, bazy szeregów czasowych oraz bazy nierelacyjne.",
    items: [
      {
        name: "PostgreSQL",
        text: "Relacyjna baza danych.",
        logo: postgresLogo,
        href: "https://www.postgresql.org/",
      },
      {
        name: "PostGIS",
        text: "Dane przestrzenne w PostgreSQL.",
        logo: postgisLogo,
        href: "https://postgis.net/",
      },
      {
        name: "SQL",
        text: "Język zapytań do baz danych.",
        logo: sqlLogo,
        href: "https://www.w3schools.com/sql/sql_intro.asp",
      },
      {
        name: "Redis",
        text: "Szybka pamięć podręczna i kolejki.",
        logo: redisLogo,
        href: "https://redis.io/",
      },
      {
        name: "InfluxDB",
        text: "Szeregi czasowe, np. pomiary z czujników.",
        logo: influxLogo,
        href: "https://www.influxdata.com/",
      },
      {
        name: "MongoDB",
        text: "Baza dokumentowa.",
        logo: mongodbLogo,
        href: "https://www.mongodb.com/",
      },
    ],
  },
  {
    id: "narzedzia",
    title: "Narzędzia",
    text: "Kontrola wersji, edytor kodu, zarządzanie zadaniami i środowisko pracy.",
    items: [
      {
        name: "Git",
        text: "Historia zmian w kodzie.",
        logo: gitLogo,
        href: "https://git-scm.com/",
      },
      {
        name: "Visual Studio Code",
        text: "Edytor kodu.",
        logo: vscLogo,
        href: "https://code.visualstudio.com/",
      },
      {
        name: "Jira",
        text: "Planowanie zadań i postępu prac.",
        logo: jiraLogo,
        href: "https://www.atlassian.com/software/jira",
      },
      {
        name: "Node.js",
        text: "Uruchamianie JavaScriptu na serwerze.",
        logo: nodeLogo,
        href: "https://nodejs.org/en/",
      },
      {
        name: "Linux",
        text: "System serwerów i środowisk pracy.",
        logo: linuxLogo,
        href: "https://www.linux.org/",
      },
      {
        name: "Adobe Photoshop",
        text: "Obróbka grafiki i zdjęć.",
        logo: psLogo,
        href: "https://www.adobe.com/pl/products/photoshop.html#modal-hash",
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
