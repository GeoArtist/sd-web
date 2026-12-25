import { OfferCategory, OfferSubCategory } from "@/types/offerCategory";

// IMAGES
import mdcp from "@/public/images/offer/mdcp-v2-min.jpg";
import tyczenia from "@/public/images/offer/tyczenia-v2-min.jpg";
import inwentaryzacje from "@/public/images/offer/inwentaryzacje-v2-min.jpg";
import wznowienia from "@/public/images/offer/wznowienia-v3-min.jpg";
import podzialy from "@/public/images/offer/podzialy-v3-min.jpg";
import rozgraniczenie from "@/public/images/offer/rozgraniczenia-v2-min.jpg";
import prawne from "@/public/images/offer/prawne-v2-min.jpg";
import inne from "@/public/images/offer/inne-v2-min.jpg";
import obiektowanie from "@/public/images/offer/obiektowanie-v2-min.jpg";
import raster from "@/public/images/offer/rastrowe-v2-min.jpg";
import vector from "@/public/images/offer/wektorowe-v2-min.jpg";
import spatialAnalysis from "@/public/images/offer/analizy-przestrzenne-v2-min.jpg";
import spatialDB from "@/public/images/offer/spatial-db-v2-min.jpg";
import geoportale from "@/public/images/offer/geoportale-v2-min.jpg";
import aiWGis from "@/public/images/offer/ai-w-gis-v2-min.jpg";
import przetwarzanie from "@/public/images/offer/przetwarzanie-v2-min.jpg";
import harmonizacja from "@/public/images/offer/harmonizacja-v2-min.jpg";
import wizualizacje from "@/public/images/offer/wizualizacje-v2-min.jpg";
import prognozy from "@/public/images/offer/prognozy-min.jpg";
import duzeZbiory from "@/public/images/offer/duze-zbiory-min.jpg";
import stronyIAplikacje from "@/public/images/offer/strony-i-aplikacje-min.jpg";
import integracjeAi from "@/public/images/offer/integracje-ai-min.jpg";
import agenci from "@/public/images/offer/agenci-min.jpg";
import bazaWiedzy from "@/public/images/offer/baza-wiedzy-min.jpg";
import doradztwo from "@/public/images/offer/doradztwo-min.jpg";

export const offerServices: OfferSubCategory[] = [
  {
    path: "mapa-do-celow-projektowych",
    mdFileName: "mdcp",
    navName: "Mapa do celów projektowych",
    category: "geodezja",
    imgUrl: mdcp,
    imgAlt:
      "mapa do celów projektowych: granice działki, sieci uzbrojenia terenu, rzeźba terenu i obrys projektowanego budynku",
  },
  {
    path: "tyczenia-obiektow-budowlanych",
    mdFileName: "tyczenia",
    navName: "Tyczenie obiektów budowlanych",
    category: "geodezja",
    imgUrl: tyczenia,
    imgAlt:
      "tyczenie budynku: tachimetr na placu budowy, wytyczone narożniki i osie budynku",
  },
  {
    path: "pomiary-inwentaryzacyjne",
    mdFileName: "inwentaryzacje",
    navName: "Pomiary inwentaryzacyjne",
    category: "geodezja",
    imgUrl: inwentaryzacje,
    imgAlt:
      "inwentaryzacja powykonawcza: wybudowany dom, przyłącza pod ziemią i odbiornik GNSS",
  },
  {
    path: "wznowienia-granic",
    mdFileName: "wznowienia",
    navName: "Wznowienie / wyznaczenie granic",
    category: "geodezja",
    imgUrl: wznowienia,
    imgAlt:
      "wznowienie granic: kamienny znak graniczny, linia granicy i dokumentacja z zasobu",
  },
  {
    path: "podzialy-nieruchomosci",
    mdFileName: "podzialy",
    navName: "Podziały nieruchomości",
    category: "geodezja",
    imgUrl: podzialy,
    imgAlt:
      "podział nieruchomości: działka pierwotna podzielona na nowe działki z drogą dojazdową",
  },
  {
    path: "rozgraniczenie-nieruchomosci",
    mdFileName: "rozgraniczenie",
    navName: "Rozgraniczenie nieruchomości",
    category: "geodezja",
    imgUrl: rozgraniczenie,
    imgAlt:
      "rozgraniczenie nieruchomości: dwie sąsiednie posesje, pas sporny i ustalona granica",
  },
  {
    path: "mapa-do-celow-prawnych",
    mdFileName: "prawne",
    navName: "Mapa do celów prawnych",
    category: "geodezja",
    imgUrl: prawne,
    imgAlt:
      "mapa do celów prawnych: projekt podziału, służebność gruntowa, połączenie działek oraz wykazy i rejestry",
  },
  {
    path: "inne-opracowania",
    mdFileName: "inne",
    navName: "Inne opracowania",
    category: "geodezja",
    imgUrl: inne,
    imgAlt:
      "inne opracowania: pomiar dronem, numeryczny model terenu, objętość mas ziemnych i inwentaryzacja drzew",
  },
  {
    path: "obiektowanie-map",
    mdFileName: "obiektowanie",
    navName: "Obiektowanie Map",
    category: "geodezja",
    imgUrl: obiektowanie,
    imgAlt:
      "obiektowanie map: budynek, sieć i działka wyodrębnione z mapy jako obiekty z atrybutami",
  },
  {
    path: "opracowania-rastrowe",
    mdFileName: "rastrowe",
    navName: "Opracowania rastrowe",
    category: "gis",
    imgUrl: raster,
    imgAlt:
      "dane rastrowe: model terenu z komórek rastra, kanały spektralne i mapa roślinności",
  },
  {
    path: "opracowania-wektorowe",
    mdFileName: "wektorowe",
    navName: "Opracowania wektorowe",
    category: "gis",
    imgUrl: vector,
    imgAlt:
      "dane wektorowe: punkt, linia i poligon na mapie miasta, z tabelą atrybutów",
  },
  {
    path: "analizy-przestrzenne",
    mdFileName: "analizyPrzestrzenne",
    navName: "Analizy Przestrzenne",
    category: "gis",
    imgUrl: spatialAnalysis,
    imgAlt:
      "analizy przestrzenne: strefa buforowa, najkrótsza trasa, mapa gęstości, teren zalewowy i analiza wielokryterialna",
  },
  {
    path: "przestrzenne-bazy-danych",
    mdFileName: "spatialDB",
    navName: "Przestrzenne Bazy Danych",
    category: "gis",
    imgUrl: spatialDB,
    imgAlt:
      "przestrzenna baza danych: warstwy danych, indeks przestrzenny, zapytanie i wynik na mapie",
  },
  {
    path: "geoportale",
    mdFileName: "geoportale",
    navName: "Geoportale",
    category: "gis",
    imgUrl: geoportale,
    imgAlt:
      "geoportal: mapa z warstwami tematycznymi, pomiarem odległości, osią czasu i logowaniem",
  },
  {
    path: "ai-w-gis",
    mdFileName: "aiWGis",
    navName: "AI w GIS",
    category: "gis",
    imgUrl: aiWGis,
    imgAlt:
      "AI w GIS: ortofotomapa, detekcja obiektów i wykryte zmiany oraz warstwa wektorowa GIS",
  },

  {
    path: "przetwarzanie-danych",
    mdFileName: "przetwarzanie",
    navName: "Przetwarzanie Danych",
    category: "analiza-danych",
    imgUrl: przetwarzanie,
    imgAlt:
      "schemat przetwarzania danych: czyszczenie, transformacja, łączenie, nowe atrybuty i eksport",
  },
  {
    path: "harmonizacja-danych",
    mdFileName: "harmonizacja",
    navName: "Harmonizacja Danych",
    category: "analiza-danych",
    imgUrl: harmonizacja,
    imgAlt:
      "schemat harmonizacji danych: różne formaty i układy współrzędnych sprowadzone do jednego spójnego źródła",
  },
  {
    path: "wizualizacje-danych",
    mdFileName: "wizualizacje",
    navName: "Wizualizacje Danych",
    category: "analiza-danych",
    imgUrl: wizualizacje,
    imgAlt:
      "wizualizacja danych: mapa 3D, mapa ciepła, dashboard i wykresy z komentarzem AI",
  },
  {
    path: "prognozy-i-decyzje",
    mdFileName: "prognozy",
    navName: "Prognozy i decyzje",
    category: "analiza-danych",
    imgUrl: prognozy,
    imgAlt:
      "schemat prognozy: dane historyczne, wykryta anomalia, prognoza z przedziałem błędu i trzy scenariusze",
  },
  {
    path: "duze-zbiory-i-czujniki",
    mdFileName: "duzeZbiory",
    navName: "Duże zbiory i czujniki",
    category: "analiza-danych",
    imgUrl: duzeZbiory,
    imgAlt:
      "schemat: dane z czujników terenowych trafiają do bazy kolumnowej, obok wykres szeregów czasowych i mapa punktów pomiarowych",
  },

  {
    path: "strony-i-aplikacje",
    mdFileName: "stronyIAplikacje",
    navName: "Strony i aplikacje",
    category: "programowanie",
    imgUrl: stronyIAplikacje,
    imgAlt:
      "telefon ze stroną firmową, laptop z aplikacją z mapą i monitor z aplikacją desktopową, w tle kod i testy",
  },
  {
    path: "integracje-ai",
    mdFileName: "integracjeAi",
    navName: "Integracje AI",
    category: "programowanie",
    imgUrl: integracjeAi,
    imgAlt:
      "schemat integracji: model AI połączony przez serwer MCP z bazą danych, systemem zgłoszeń, repozytorium kodu, CRM i dokumentami",
  },

  {
    path: "agenci-i-automatyzacja",
    mdFileName: "agenci",
    navName: "Agenci i automatyzacja",
    category: "uslugi-ai",
    imgUrl: agenci,
    imgAlt:
      "schemat procesu agenta AI: dokumenty i poczta, narzędzia firmy, szkic raportu i zatwierdzenie przez człowieka",
  },
  {
    path: "dokumenty-i-baza-wiedzy",
    mdFileName: "bazaWiedzy",
    navName: "Dokumenty i baza wiedzy",
    category: "uslugi-ai",
    imgUrl: bazaWiedzy,
    imgAlt:
      "schemat bazy wiedzy: dokumenty i skany odczytane do bazy, pytanie i odpowiedź ze wskazaniem dokumentu źródłowego",
  },
  {
    path: "doradztwo-i-szkolenia",
    mdFileName: "doradztwo",
    navName: "Doradztwo i szkolenia",
    category: "uslugi-ai",
    imgUrl: doradztwo,
    imgAlt:
      "trzy etapy doradztwa: przegląd procesów, prototyp z oceną kosztu i ryzyka, warsztaty zespołu",
  },
];

export const OfferCategories: OfferCategory[] = [
  {
    name: "Geodezja",
    path: "/oferta/geodezja",
    mainCategoryPage: "mapa-do-celow-projektowych",
    subcategories: offerServices.filter(
      (offer) => offer.category === "geodezja",
    ),
  },
  {
    name: "GIS",
    path: "/oferta/gis",
    mainCategoryPage: "opracowania-rastrowe",
    subcategories: offerServices.filter((offer) => offer.category === "gis"),
  },
  {
    name: "Analiza-Danych",
    path: "/oferta/analiza-danych",
    mainCategoryPage: "przetwarzanie-danych",
    subcategories: offerServices.filter(
      (offer) => offer.category === "analiza-danych",
    ),
  },
  {
    name: "Programowanie",
    path: "/oferta/programowanie",
    mainCategoryPage: "strony-i-aplikacje",
    subcategories: offerServices.filter(
      (offer) => offer.category === "programowanie",
    ),
  },
  {
    name: "Usługi AI",
    path: "/oferta/uslugi-ai",
    mainCategoryPage: "agenci-i-automatyzacja",
    subcategories: offerServices.filter(
      (offer) => offer.category === "uslugi-ai",
    ),
  },
];
