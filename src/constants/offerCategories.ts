import { categoryPath, offerCategoryNav } from "@/constants/offerNav";
import { OfferCategory, OfferSubCategory } from "@/types/offerCategory";

// IMAGES
import mdcp from "@/public/images/offer/mdcp-v4-min.jpg";
import tyczenia from "@/public/images/offer/tyczenia-v4-min.jpg";
import inwentaryzacje from "@/public/images/offer/inwentaryzacje-v4-min.jpg";
import wznowienia from "@/public/images/offer/wznowienia-v4-min.jpg";
import podzialy from "@/public/images/offer/podzialy-v4-min.jpg";
import rozgraniczenie from "@/public/images/offer/rozgraniczenia-v4-min.jpg";
import prawne from "@/public/images/offer/prawne-v4-min.jpg";
import inne from "@/public/images/offer/inne-v4-min.jpg";
import obiektowanie from "@/public/images/offer/obiektowanie-v4-min.jpg";
import raster from "@/public/images/offer/rastrowe-v4-min.jpg";
import vector from "@/public/images/offer/wektorowe-v4-min.jpg";
import spatialAnalysis from "@/public/images/offer/analizy-przestrzenne-v4-min.jpg";
import spatialDB from "@/public/images/offer/spatial-db-v4-min.jpg";
import geoportale from "@/public/images/offer/geoportale-v4-min.jpg";
import aiWGis from "@/public/images/offer/ai-w-gis-v4-min.jpg";
import przetwarzanie from "@/public/images/offer/przetwarzanie-v4-min.jpg";
import harmonizacja from "@/public/images/offer/harmonizacja-v4-min.jpg";
import wizualizacje from "@/public/images/offer/wizualizacje-v4-min.jpg";
import prognozy from "@/public/images/offer/prognozy-v4-min.jpg";
import duzeZbiory from "@/public/images/offer/duze-zbiory-v4-min.jpg";
import stronyIAplikacje from "@/public/images/offer/strony-i-aplikacje-v4-min.jpg";
import integracjeAi from "@/public/images/offer/integracje-ai-v4-min.jpg";
import agenci from "@/public/images/offer/agenci-v4-min.jpg";
import bazaWiedzy from "@/public/images/offer/baza-wiedzy-v4-min.jpg";
import doradztwo from "@/public/images/offer/doradztwo-v4-min.jpg";

// the same pictures with English labels
import agenciEn from "@/public/images/en/offer/agents-and-automation.jpg";
import aiWGisEn from "@/public/images/en/offer/ai-in-gis.jpg";
import spatialAnalysisEn from "@/public/images/en/offer/spatial-analysis.jpg";
import bazaWiedzyEn from "@/public/images/en/offer/documents-and-knowledge-base.jpg";
import doradztwoEn from "@/public/images/en/offer/consulting-and-training.jpg";
import duzeZbioryEn from "@/public/images/en/offer/big-data-and-sensors.jpg";
import geoportaleEn from "@/public/images/en/offer/geoportals.jpg";
import harmonizacjaEn from "@/public/images/en/offer/data-harmonization.jpg";
import inneEn from "@/public/images/en/offer/other-surveys.jpg";
import integracjeAiEn from "@/public/images/en/offer/ai-integrations.jpg";
import inwentaryzacjeEn from "@/public/images/en/offer/as-built-surveys.jpg";
import mdcpEn from "@/public/images/en/offer/maps-for-design-purposes.jpg";
import obiektowanieEn from "@/public/images/en/offer/object-based-maps.jpg";
import podzialyEn from "@/public/images/en/offer/property-subdivision.jpg";
import prawneEn from "@/public/images/en/offer/maps-for-legal-purposes.jpg";
import prognozyEn from "@/public/images/en/offer/forecasting-and-decisions.jpg";
import przetwarzanieEn from "@/public/images/en/offer/data-processing.jpg";
import rasterEn from "@/public/images/en/offer/raster-data.jpg";
import rozgraniczenieEn from "@/public/images/en/offer/boundary-delimitation.jpg";
import spatialDBEn from "@/public/images/en/offer/spatial-databases.jpg";
import stronyIAplikacjeEn from "@/public/images/en/offer/websites-and-apps.jpg";
import tyczeniaEn from "@/public/images/en/offer/construction-setting-out.jpg";
import vectorEn from "@/public/images/en/offer/vector-data.jpg";
import wizualizacjeEn from "@/public/images/en/offer/data-visualization.jpg";
import wznowieniaEn from "@/public/images/en/offer/boundary-restoration.jpg";

export const offerServices: OfferSubCategory[] = [
  {
    path: "mapa-do-celow-projektowych",
    mdFileName: "mdcp",
    navName: {
      pl: "Mapa do celów projektowych",
      en: "Maps for design purposes",
    },
    category: "geodezja",
    imgUrl: { pl: mdcp, en: mdcpEn },
    imgAlt: {
      pl: "mapa do celów projektowych: granice działki, sieci uzbrojenia terenu, rzeźba terenu i obrys projektowanego budynku",
      en: "map for design purposes: parcel boundaries, utility networks, terrain relief and the footprint of the planned building",
    },
  },
  {
    path: "tyczenia-obiektow-budowlanych",
    mdFileName: "tyczenia",
    navName: {
      pl: "Tyczenie obiektów budowlanych",
      en: "Construction setting out",
    },
    category: "geodezja",
    imgUrl: { pl: tyczenia, en: tyczeniaEn },
    imgAlt: {
      pl: "tyczenie budynku: tachimetr na placu budowy, wytyczone narożniki i osie budynku",
      en: "setting out a building: a total station on a construction site, the set-out corners and axes of the building",
    },
  },
  {
    path: "pomiary-inwentaryzacyjne",
    mdFileName: "inwentaryzacje",
    navName: { pl: "Pomiary inwentaryzacyjne", en: "As-built surveys" },
    category: "geodezja",
    imgUrl: { pl: inwentaryzacje, en: inwentaryzacjeEn },
    imgAlt: {
      pl: "inwentaryzacja powykonawcza: wybudowany dom, przyłącza pod ziemią i odbiornik GNSS",
      en: "as-built survey: a finished house, underground service connections and a GNSS receiver",
    },
  },
  {
    path: "wznowienia-granic",
    mdFileName: "wznowienia",
    navName: {
      pl: "Wznowienie i wyznaczenie granic",
      en: "Boundary restoration and marking",
    },
    category: "geodezja",
    imgUrl: { pl: wznowienia, en: wznowieniaEn },
    imgAlt: {
      pl: "wznowienie granic: kamienny znak graniczny, linia granicy i dokumentacja z zasobu",
      en: "boundary restoration: a stone boundary marker, the boundary line and official survey records",
    },
  },
  {
    path: "podzialy-nieruchomosci",
    mdFileName: "podzialy",
    navName: { pl: "Podziały nieruchomości", en: "Property subdivision" },
    category: "geodezja",
    imgUrl: { pl: podzialy, en: podzialyEn },
    imgAlt: {
      pl: "podział nieruchomości: działka pierwotna podzielona na nowe działki z drogą dojazdową",
      en: "property subdivision: the original parcel divided into new parcels with an access road",
    },
  },
  {
    path: "rozgraniczenie-nieruchomosci",
    mdFileName: "rozgraniczenie",
    navName: {
      pl: "Rozgraniczenie nieruchomości",
      en: "Boundary delimitation",
    },
    category: "geodezja",
    imgUrl: { pl: rozgraniczenie, en: rozgraniczenieEn },
    imgAlt: {
      pl: "rozgraniczenie nieruchomości: dwie sąsiednie posesje, pas sporny i ustalona granica",
      en: "boundary delimitation: two neighbouring properties, the disputed strip and the established boundary",
    },
  },
  {
    path: "mapa-do-celow-prawnych",
    mdFileName: "prawne",
    navName: { pl: "Mapa do celów prawnych", en: "Maps for legal purposes" },
    category: "geodezja",
    imgUrl: { pl: prawne, en: prawneEn },
    imgAlt: {
      pl: "mapa do celów prawnych: projekt podziału, służebność gruntowa, połączenie działek oraz wykazy i rejestry",
      en: "map for legal purposes: subdivision plan, land easement, merged parcels, lists and registers",
    },
  },
  {
    path: "inne-opracowania",
    mdFileName: "inne",
    navName: { pl: "Inne opracowania", en: "Other surveys" },
    category: "geodezja",
    imgUrl: { pl: inne, en: inneEn },
    imgAlt: {
      pl: "inne opracowania: pomiar dronem, numeryczny model terenu, objętość mas ziemnych i inwentaryzacja drzew",
      en: "other surveys: drone survey, digital terrain model, earthwork volume and tree inventory",
    },
  },
  {
    path: "obiektowanie-map",
    mdFileName: "obiektowanie",
    navName: { pl: "Obiektowanie map", en: "Object-based maps" },
    category: "geodezja",
    imgUrl: { pl: obiektowanie, en: obiektowanieEn },
    imgAlt: {
      pl: "obiektowanie map: budynek, sieć i działka wyodrębnione z mapy jako obiekty z atrybutami",
      en: "object-based maps: a building, a network and a parcel extracted from a map as objects with attributes",
    },
  },
  {
    path: "opracowania-rastrowe",
    mdFileName: "rastrowe",
    navName: { pl: "Opracowania rastrowe", en: "Raster data" },
    category: "gis",
    imgUrl: { pl: raster, en: rasterEn },
    imgAlt: {
      pl: "dane rastrowe: model terenu z komórek rastra, kanały spektralne i mapa roślinności",
      en: "raster data: a terrain model made of raster cells, spectral bands and a vegetation map",
    },
  },
  {
    path: "opracowania-wektorowe",
    mdFileName: "wektorowe",
    navName: { pl: "Opracowania wektorowe", en: "Vector data" },
    category: "gis",
    imgUrl: { pl: vector, en: vectorEn },
    imgAlt: {
      pl: "dane wektorowe: punkt, linia i poligon na mapie miasta, z tabelą atrybutów",
      en: "vector data: a point, a line and a polygon on a city map, with an attribute table",
    },
  },
  {
    path: "analizy-przestrzenne",
    mdFileName: "analizyPrzestrzenne",
    navName: { pl: "Analizy przestrzenne", en: "Spatial analysis" },
    category: "gis",
    imgUrl: { pl: spatialAnalysis, en: spatialAnalysisEn },
    imgAlt: {
      pl: "analizy przestrzenne: strefa buforowa, najkrótsza trasa, mapa gęstości, teren zalewowy i analiza wielokryterialna",
      en: "spatial analysis: buffer zone, shortest route, density map, flood-prone area and multi-criteria analysis",
    },
  },
  {
    path: "przestrzenne-bazy-danych",
    mdFileName: "spatialDB",
    navName: { pl: "Przestrzenne bazy danych", en: "Spatial databases" },
    category: "gis",
    imgUrl: { pl: spatialDB, en: spatialDBEn },
    imgAlt: {
      pl: "przestrzenna baza danych: warstwy danych, indeks przestrzenny, zapytanie i wynik na mapie",
      en: "spatial database: data layers, a spatial index, a query and its result on a map",
    },
  },
  {
    path: "geoportale",
    mdFileName: "geoportale",
    navName: { pl: "Geoportale", en: "Geoportals" },
    category: "gis",
    imgUrl: { pl: geoportale, en: geoportaleEn },
    imgAlt: {
      pl: "geoportal: mapa z warstwami tematycznymi, pomiarem odległości, osią czasu i logowaniem",
      en: "geoportal: a map with thematic layers, distance measurement, a timeline and a sign-in panel",
    },
  },
  {
    path: "ai-w-gis",
    mdFileName: "aiWGis",
    navName: { pl: "AI w GIS", en: "AI in GIS" },
    category: "gis",
    imgUrl: { pl: aiWGis, en: aiWGisEn },
    imgAlt: {
      pl: "AI w GIS: ortofotomapa, detekcja obiektów i wykryte zmiany oraz warstwa wektorowa GIS",
      en: "AI in GIS: an orthophoto, detected objects and changes, and a GIS vector layer",
    },
  },

  {
    path: "przetwarzanie-danych",
    mdFileName: "przetwarzanie",
    navName: { pl: "Przetwarzanie danych", en: "Data processing" },
    category: "analiza-danych",
    imgUrl: { pl: przetwarzanie, en: przetwarzanieEn },
    imgAlt: {
      pl: "schemat przetwarzania danych: czyszczenie, transformacja, łączenie, nowe atrybuty i eksport",
      en: "diagram of data processing: cleaning, transformation, joining, new attributes and export",
    },
  },
  {
    path: "harmonizacja-danych",
    mdFileName: "harmonizacja",
    navName: { pl: "Harmonizacja danych", en: "Data harmonization" },
    category: "analiza-danych",
    imgUrl: { pl: harmonizacja, en: harmonizacjaEn },
    imgAlt: {
      pl: "schemat harmonizacji danych: różne formaty i układy współrzędnych sprowadzone do jednego spójnego źródła",
      en: "diagram of data harmonization: different formats and coordinate reference systems brought into one consistent source",
    },
  },
  {
    path: "wizualizacje-danych",
    mdFileName: "wizualizacje",
    navName: { pl: "Wizualizacje danych", en: "Data visualization" },
    category: "analiza-danych",
    imgUrl: { pl: wizualizacje, en: wizualizacjeEn },
    imgAlt: {
      pl: "wizualizacja danych: mapa 3D, mapa ciepła, dashboard i wykresy z komentarzem AI",
      en: "data visualization: a 3D map, a heat map, a dashboard and charts with an AI commentary",
    },
  },
  {
    path: "prognozy-i-decyzje",
    mdFileName: "prognozy",
    navName: { pl: "Prognozy i decyzje", en: "Forecasting and decisions" },
    category: "analiza-danych",
    imgUrl: { pl: prognozy, en: prognozyEn },
    imgAlt: {
      pl: "schemat prognozy: dane historyczne, wykryta anomalia, prognoza z przedziałem błędu i trzy scenariusze",
      en: "diagram of a forecast: historical data, a detected anomaly, a forecast with an error range and three scenarios",
    },
  },
  {
    path: "duze-zbiory-i-czujniki",
    mdFileName: "duzeZbiory",
    navName: {
      pl: "Duże zbiory i dane z czujników",
      en: "Big data and sensor data",
    },
    category: "analiza-danych",
    imgUrl: { pl: duzeZbiory, en: duzeZbioryEn },
    imgAlt: {
      pl: "schemat: dane z czujników terenowych trafiają do bazy kolumnowej, obok wykres szeregów czasowych i mapa punktów pomiarowych",
      en: "diagram: data from field sensors goes to a columnar database, next to a time series chart and a map of measurement points",
    },
  },

  {
    path: "strony-i-aplikacje",
    mdFileName: "stronyIAplikacje",
    navName: {
      pl: "Strony internetowe i aplikacje",
      en: "Websites and applications",
    },
    category: "programowanie",
    imgUrl: { pl: stronyIAplikacje, en: stronyIAplikacjeEn },
    imgAlt: {
      pl: "telefon ze stroną firmową, laptop z aplikacją z mapą i monitor z aplikacją desktopową, w tle kod i testy",
      en: "a phone with a company website, a laptop with a map application and a monitor with a desktop application, code and tests in the background",
    },
  },
  {
    path: "integracje-ai",
    mdFileName: "integracjeAi",
    navName: { pl: "Integracje AI", en: "AI integrations" },
    category: "programowanie",
    imgUrl: { pl: integracjeAi, en: integracjeAiEn },
    imgAlt: {
      pl: "schemat integracji: model AI połączony przez serwer MCP z bazą danych, systemem zgłoszeń, repozytorium kodu, CRM i dokumentami",
      en: "diagram of an integration: an AI model connected through an MCP server with a database, an issue tracker, a code repository, a CRM and documents",
    },
  },

  {
    path: "agenci-i-automatyzacja",
    mdFileName: "agenci",
    navName: { pl: "Agenci i automatyzacja", en: "Agents and automation" },
    category: "uslugi-ai",
    imgUrl: { pl: agenci, en: agenciEn },
    imgAlt: {
      pl: "schemat procesu agenta AI: dokumenty i poczta, narzędzia firmy, szkic raportu i zatwierdzenie przez człowieka",
      en: "diagram of an AI agent’s process: documents and mail, company tools, a draft report and human approval",
    },
  },
  {
    path: "dokumenty-i-baza-wiedzy",
    mdFileName: "bazaWiedzy",
    navName: {
      pl: "Dokumenty i baza wiedzy",
      en: "Documents and knowledge base",
    },
    category: "uslugi-ai",
    imgUrl: { pl: bazaWiedzy, en: bazaWiedzyEn },
    imgAlt: {
      pl: "schemat bazy wiedzy: dokumenty i skany odczytane do bazy, pytanie i odpowiedź ze wskazaniem dokumentu źródłowego",
      en: "diagram of a knowledge base: documents and scans read into a database, a question and an answer that indicates the source document",
    },
  },
  {
    path: "doradztwo-i-szkolenia",
    mdFileName: "doradztwo",
    navName: { pl: "Doradztwo i szkolenia", en: "Consulting and training" },
    category: "uslugi-ai",
    imgUrl: { pl: doradztwo, en: doradztwoEn },
    imgAlt: {
      pl: "trzy etapy doradztwa: przegląd procesów, prototyp z oceną kosztu i ryzyka, warsztaty zespołu",
      en: "three stages of consulting: process review, prototype with a cost and risk assessment, team workshops",
    },
  },
];

export const OfferCategories: OfferCategory[] = offerCategoryNav.map(
  ({ slug, firstService }) => ({
    slug,
    path: categoryPath(slug),
    mainCategoryPage: firstService,
    subcategories: offerServices.filter((offer) => offer.category === slug),
  }),
);
