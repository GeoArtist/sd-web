---
title: "AI w GIS"
description:
- 'Ortofotomapy, chmury punktów LiDAR (ze skaningu laserowego), zdjęcia z drona i zobrazowania satelitarne zawierają znacznie więcej informacji, niż da się z nich odczytać ręcznie w rozsądnym czasie. Modele sztucznej inteligencji wykrywają na nich obiekty i zmiany, a my sprawdzamy wynik i oddajemy go w postaci gotowej do pracy: jako warstwę GIS, zestawienie albo mapę.'
- 'W tym zakresie wykonujemy m.in.:'
- '- **Inwentaryzację obiektów z ortofotomap i LiDAR** — drzewa, budynki, dachy, panele fotowoltaiczne, nawierzchnie i inne obiekty jako warstwa wektorowa z atrybutami oraz raportem dokładności, liczonym na próbie sprawdzonej ręcznie,'
- '- **Wykrywanie zmian w terenie** — porównanie dwóch terminów: nowa zabudowa, wycinki, zmiany użytkowania i pokrycia terenu. Wynikiem jest mapa i wykaz różnic, jednorazowo albo cyklicznie,'
- '- **Wybór najlepszej lokalizacji** — analiza wielokryterialna: mapa przydatności terenu i ranking miejsc według kryteriów oraz wag uzgodnionych z klientem, np. dla inwestycji, punktu usługowego lub instalacji OZE. W razie potrzeby z analizą dojazdu i wyznaczeniem najkrótszych albo najkorzystniejszych tras,'
- '- **Asystenta AI w geoportalu** — pytania zadawane zwykłym językiem do warstw i bazy PostGIS, z odpowiedzią na mapie i w tabeli, bez znajomości SQL i narzędzi GIS,'
- '- **Mapy i skany do postaci cyfrowej** — wektoryzację oraz odczyt treści map i dokumentów skanowanych, wspomagane przez AI i sprawdzane przez człowieka.'

- 'Jak pracujemy:'
- '- **Dane** — korzystamy z danych klienta, z zasobów publicznych (ortofotomapy, numeryczne modele terenu i pokrycia terenu, dane LiDAR) albo pozyskujemy nowe,'
- '- **Model** — dobieramy gotowy model lub dostosowujemy go do rodzaju obiektów i jakości danych,'
- '- **Kontrola** — wynik automatycznej detekcji sprawdzamy i poprawiamy; dokładność podajemy na podstawie próby kontrolnej, a nie deklaracji producenta modelu,'
- '- **Wynik** — warstwy w formatach GIS (GeoPackage, GeoJSON, Shapefile, GeoParquet), baza PostGIS, raport lub geoportal.'

- 'Opracowania wykonane z pomocą AI mają charakter pomocniczy: nie zastępują pomiaru geodezyjnego ani dokumentacji przyjmowanej do zasobu. Tam, gdzie potrzebny jest pomiar, wykonujemy go w ramach usług geodezyjnych.'
time: "Wycena i termin indywidualnie — zależą od obszaru, rodzaju obiektów i jakości danych."
---
