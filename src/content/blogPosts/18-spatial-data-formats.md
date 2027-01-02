---
id: 18
title: Formaty danych przestrzennych - od Shapefile i GeoTIFF po GeoParquet, COG i DuckDB
seoTitle: "Formaty danych GIS: Shapefile, GeoParquet, COG"
addDate: 2026-11-29
modifyDate: 2026-11-29
keywords:
    - geodezja
    - gis
    - formaty danych
    - shapefile
    - geopackage
    - geojson
    - geoparquet
    - vortex
    - flatgeobuf
    - geotiff
    - cog
    - las
    - laz
    - postgis
    - duckdb
    - gugik
summary: "Ponad siedemdziesiąt formatów i baz danych przestrzennych w jednym miejscu: wektory, rastry, chmury punktów, kafle i bazy. Przy każdym zalety, wady, zastosowanie i programy, które go czytają, a do tego nasz pomiar rozmiaru i szybkości na danych GUGiK."
seoDescription: "Ponad siedemdziesiąt formatów i baz danych przestrzennych: zalety, wady, zastosowanie i programy, a do tego nasz pomiar rozmiaru i szybkości."
thumbnail: /images/blog/thumbnails/spatial-data-formats-thumbnail.jpg
thumbnailAlt: "ten sam teren jako dane wektorowe, raster i chmura punktów miniaturka"
---

**Format danych przestrzennych 🗂️** decyduje o tym, czy plik otworzy się u odbiorcy, ile miejsca zajmie i czy za dziesięć lat ktoś go jeszcze przeczyta. W naszym teście te same budynki z bazy BDOT10k zajęły od 8 do 255 MB. Różnił je tylko format zapisu.

Zebraliśmy w jednym miejscu ponad siedemdziesiąt formatów i baz danych: wektorowe, rastrowe, chmury punktów, kafle i bazy przestrzenne, od Shapefile z lat 90. po GeoParquet 2.0 z listopada 2026 r. Przy każdym piszemy, do czego służy, co ma dobrego, gdzie zawodzi i jakie programy go czytają. Na końcu jest ściąga, co wybrać w typowej sytuacji. Liczby z testów pochodzą z naszych pomiarów na BDOT10k, numerycznym modelu terenu i ortofotomapie GUGiK z okolic Kazimierza Dolnego.

![ten sam fragment terenu koło Kazimierza Dolnego w trzech modelach danych: mapa wektorowa z budynkami i drogami BDOT10k, ortofotomapa 25 cm i numeryczny model terenu 1 m, a pod nimi powiększenia z wierzchołkami budynku, pikselami obrazu i komórkami z wysokością - opracowanie własne na danych GUGiK](/images/blog/images/18/vector-raster-models.jpg "full")
________________________________________

### 🧭 Wektor, raster i reszta
Wszystkie formaty z tego wpisu należą do jednej z pięciu rodzin:
- **Wektor** - obiekty opisane współrzędnymi: punkty, linie i poligony, każdy z wierszem atrybutów. Tak zapisuje się budynki, działki i osie dróg.
- **Raster** - siatka komórek (pikseli) o stałym rozmiarze. W każdej komórce jest wartość: kolor na ortofotomapie albo wysokość w numerycznym modelu terenu. O kanałach ortofotomapy pisaliśmy we wpisie [Ortofotomapa i kanał NIR](/blog/4-ortophotomap-nir), a o modelach wysokościowych w [NMT, NMPT i zNMPT](/blog/3-dtm-dsm-ndsm).
- **Chmura punktów** - miliony punktów XYZ ze skaningu laserowego, każdy z klasą i intensywnością odbicia.
- **Kafle** - dane pocięte na małe kwadraty w kilku poziomach szczegółowości, przygotowane do szybkiego wyświetlania na mapie internetowej.
- **Baza danych przestrzennych** - nie plik, lecz system, który trzyma geometrie w tabelach i odpowiada na zapytania SQL.

Trzy pojęcia wracają w całym tekście:
- **Format otwarty i własnościowy** - otwarty ma publiczną specyfikację, często jako standard OGC (Open Geospatial Consortium), i każdy może napisać program, który go czyta. Własnościowy zależy od biblioteki producenta.
- **GDAL** - otwarta biblioteka, przez którą pliki czytają QGIS, GeoPandas i wiele innych programów. Jeśli GDAL ma sterownik do formatu, zwykle otworzy go także QGIS.
- **Format chmurowy (cloud-native)** - plik ułożony tak, że program pobiera przez sieć tylko potrzebny fragment, a nie całość. Służą do tego zapytania HTTP o zakres bajtów.

![schemat pięciu rodzin formatów opisanych we wpisie: wektor, raster, chmury punktów i 3D, kafle oraz bazy danych, każda z podziałem na formaty klasyczne i nowoczesne, chmurowe - wizualizacja poglądowa](/images/blog/images/18/spatial-formats-map.jpg "full invert")
________________________________________

### 📁 Klasyczne formaty wektorowe
#### Shapefile (.shp)
Shapefile to format firmy Esri z lat 90., opisany publicznie w 1998 r. W rzeczywistości jest zestawem plików: geometria (.shp), indeks (.shx), atrybuty (.dbf), układ współrzędnych (.prj) i kodowanie znaków (.cpg).
- **Zalety** - otwiera go praktycznie każdy program GIS, dlatego wciąż jest najczęstszym formatem wymiany.
- **Wady** - nazwy pól do 10 znaków, najwyżej 255 pól, limit 2 GB na każdy plik składowy, jeden typ geometrii w warstwie, brak wartości pustej (NULL) i brak pola na datę z godziną. Zgubienie jednego pliku z zestawu psuje całość.
- **Kiedy** - gdy odbiorca wprost o niego prosi albo ma starsze oprogramowanie.
- **Czyta** - QGIS, ArcGIS i GDAL.

#### GeoPackage (.gpkg)
GeoPackage to standard OGC (wersja 1.4 opublikowana w lutym 2024 r.) i pojedynczy plik bazy SQLite. Mieści wiele warstw wektorowych, kafle rastrowe i zwykłe tabele.
- **Zalety** - jeden plik, długie nazwy pól, pełne typy danych, indeks przestrzenny, obsługa łuków. W QGIS to domyślny format wektorowy.
- **Wady** - zapisywać może tylko jeden proces naraz, więc plik na dysku sieciowym nie zastąpi bazy dla zespołu. Po usunięciu danych plik nie maleje, dopóki nie wykona się polecenia `VACUUM`.
- **Kiedy** - domyślny wybór do pracy na własnym komputerze i do przekazywania danych.
- **Czyta** - QGIS, ArcGIS Pro, GDAL, GeoPandas.

#### GeoJSON (.geojson)
GeoJSON to format tekstowy oparty na JSON, opisany w dokumencie RFC 7946 z 2016 r.
- **Zalety** - czytelny dla człowieka i wygodny w przeglądarce oraz w API. Odpowiadają nim między innymi usługi OGC API Features.
- **Wady** - standard dopuszcza wyłącznie układ WGS 84 (długość i szerokość geograficzna). Plik jest duży i wolny w odczycie, a bez indeksu wycinek kosztuje prawie tyle co całość.
- **Uwaga na układ** - GDAL domyślnie zapisuje starszy wariant z 2008 r. i zostawia w pliku układ źródłowy, na przykład PL-1992. QGIS taki plik otworzy, ale narzędzie trzymające się ściśle RFC 7946 nie musi tego układu rozpoznać.
- **Odmiany** - GeoJSONSeq (.geojsonl, jeden obiekt w linii, RFC 8142), wygodny do strumieniowania i dopisywania, oraz TopoJSON, który wspólne granice zapisuje raz. GDAL czyta TopoJSON, ale go nie zapisuje.

#### KML i KMZ
KML to format XML znany z Google Earth, dziś standard OGC (wersja 2.3 z 2015 r.). Obsługuje tylko WGS 84 i przechowuje style obiektów w pliku. KMZ to archiwum ZIP z plikiem KML oraz ikonami. Dobrze nadaje się do pokazania danych osobie bez programu GIS. W naszym teście był najwolniejszy w odczycie.

#### GML (.gml, .xml)
GML to standard OGC i ISO 19136: gramatyka XML, na której każda dziedzina buduje własny schemat aplikacyjny.
- **Zalety** - precyzyjnie opisuje strukturę danych i relacje między obiektami. W Polsce to format urzędowej wymiany: GUGiK publikuje schematy GML między innymi dla BDOT10k i EGiB.
- **Wady** - rozwlekły i wolny. Zwykły sterownik GML w GDAL czyta tylko to, co da się sprowadzić do prostych obiektów. Do złożonych schematów jest osobny sterownik GMLAS.
- **Czyta** - QGIS i GDAL.

#### Pozostałe formaty wektorowe w skrócie
- **GPX** - XML dla odbiorników GPS: punkty, trasy i ślady w WGS 84, wersja 1.1 z 2004 r. Pola spoza standardu GDAL domyślnie pomija.
- **DXF i DWG** - formaty CAD firmy Autodesk. DXF ma opublikowaną specyfikację i GDAL czyta go bez dodatków. DWG jest zamknięty i wymaga bibliotek ODA. Żaden nie przechowuje układu współrzędnych, a GDAL wrzuca wszystkie obiekty do jednej warstwy „entities”.
- **CSV z WKT** - tabela tekstowa z geometrią zapisaną jako WKT, czyli tekstem w rodzaju `POINT(21.95 51.32)`. Binarny odpowiednik to WKB, używany wewnątrz baz danych i GeoParquet. CSV otworzy nawet arkusz kalkulacyjny, ale plik nie przechowuje typów kolumn ani układu współrzędnych.
- **MapInfo TAB i MIF/MID** - własnościowe formaty programu MapInfo (dziś firmy Precisely) bez pełnej oficjalnej specyfikacji. GDAL czyta je i zapisuje. Pola tekstowe mają stałą szerokość, domyślnie 254 znaki.
- **File Geodatabase (.gdb)** - folder plików Esri, format własnościowy. Domyślnie mieści do 1 TB na zbiór i pozwala edytować jednej osobie naraz. GDAL czyta go, a od wersji 3.6 także zapisuje, więc QGIS otworzy geobazę bez ArcGIS.
- **Personal i mobile geodatabase** - starsza geobaza w pliku Access (.mdb) nie jest już obsługiwana w ArcGIS Pro. Nowsza geobaza mobilna (.geodatabase) to pojedynczy plik SQLite do 2 TB.
- **OSM PBF (.osm.pbf)** - binarny zrzut danych OpenStreetMap. GDAL go czyta i rozkłada na pięć stałych warstw.
________________________________________

### ☁️ Nowoczesne formaty wektorowe
#### FlatGeobuf (.fgb)
FlatGeobuf to format binarny z wbudowanym indeksem przestrzennym (specyfikacja 3.0.1).
- **Zalety** - program odczytuje z niego wycinek bez wczytywania reszty, także przez sieć. W naszym teście wycinek 2 na 2 km wczytał się najszybciej ze wszystkich formatów.
- **Wady** - brak kompresji, jedna warstwa w pliku i brak edycji w miejscu: zmiana oznacza zapis od nowa.
- **Kiedy** - duża warstwa wystawiona na serwerze plików, z której mapa pobiera to, co widać na ekranie.
- **Czyta** - GDAL od 3.1, QGIS od 3.16, GeoServer, PostGIS od 3.2.

#### GeoParquet (.parquet)
GeoParquet to Apache Parquet, czyli kolumnowy format analityczny, uzupełniony o opis geometrii. Kolumnowy znaczy, że wartości jednej kolumny leżą obok siebie. Dzięki temu dobrze się kompresują, a program czyta tylko te kolumny, o które prosi.
- **Wersje** - 1.0 z września 2023 r., 1.1 z czerwca 2024 r. (dodała kolumnę z prostokątem ograniczającym każdy obiekt, która przyspiesza filtrowanie przestrzenne) i 2.0 z 5 listopada 2026 r. Wersja 2.0 opiera się na typach GEOMETRY i GEOGRAPHY, które sam Parquet ma od wydania 2.11 z marca 2025 r.
- **Zalety** - w naszym teście najmniejszy plik i prawie najszybszy odczyt. Obsługują go też hurtownie danych i silniki analityczne.
- **Wady** - to format do odczytu i analiz, a nie do edycji obiekt po obiekcie. Obsługa zależy od wersji i sposobu zbudowania programu: sterownik GDAL wymaga biblioteki Arrow, a według zgłoszeń użytkowników część pakietów QGIS dla Linuksa jej nie zawiera.
- **Wersja 2.0 jest świeża** - GeoPandas 1.2 już ją czyta i zapisuje, ale domyślnie nadal pisze 1.1. DuckDB domyślnie zapisuje wersję 1, a dokumentacja GDAL 3.13 o wersji 2.0 jeszcze nie wspomina. Do wymiany danych bezpieczniej dziś wybrać 1.1.
- **Czyta** - GeoPandas, DuckDB, GDAL od 3.5, QGIS (przez GDAL), ArcGIS Pro, BigQuery.

#### GeoArrow i Feather
GeoArrow i Feather wywodzą się z Apache Arrow, kolumnowego formatu danych w pamięci. GeoArrow (wersja 0.2 z maja 2025 r.) opisuje, jak przechowywać w nim geometrie, a Feather to zapis tej pamięci na dysk. W GeoPandas służą do tego metody `to_feather` i `read_feather`.
- **Zalety** - najszybszy zapis i odczyt w naszym teście.
- **Wady** - plik większy niż GeoParquet, a sterownik Arrow w GDAL jest opisany jako eksperymentalny. To dobry format roboczy między etapami przetwarzania, nie archiwum.
- **Co z GeoFeather** - osobny pakiet Pythona o nazwie geofeather jest przestarzały. Jego funkcje weszły do GeoPandas 0.8, repozytorium zarchiwizowano w 2024 r., a jego plików nie odczyta `read_feather`. Kto szuka „GeoFeather”, powinien dziś użyć Feather z GeoPandas albo GeoParquet.

#### Vortex (.vortex)
Vortex to nowy kolumnowy format plików na licencji Apache 2.0, konkurent Parquet. Firma Spiral przekazała go Linux Foundation, gdzie jest projektem w fazie inkubacji. Wersja 0.95.0 wyszła 25 listopada 2026 r., a układ pliku jest stabilny od wersji 0.36.0. Do przeglądu trafił dlatego, że ma już obsługę geometrii, choć jeszcze eksperymentalną.
- **Zalety** - według pomiarów samego projektu odczyt pojedynczych wierszy jest 67 razy szybszy niż z Parquet, a pełny odczyt ponad 7 razy szybszy, przy pliku mniejszym o 3 procent. Pakiet `vortex-spatial` dodaje typy geometrii zgodne z GeoArrow (punkty, linie, poligony i ich wersje wieloczęściowe) oraz WKB. Dla każdego fragmentu pliku zapisuje prostokąt ograniczający, więc zapytanie przestrzenne pomija fragmenty, które na pewno nie pasują.
- **Wady** - GDAL nie ma sterownika Vortex, więc pliku nie otworzy ani QGIS, ani żaden program oparty na GDAL. Część przestrzenna jest opisana jako eksperymentalna i jej zapis może się jeszcze zmienić. Obliczenia są wykonywane na płaszczyźnie, bez transformacji układów, a prostokąty ograniczające nie zastępują indeksu przestrzennego.
- **Kiedy** - dziś do eksperymentów w potokach analitycznych. Do wymiany danych i archiwum lepszy pozostaje GeoParquet.
- **Czyta** - biblioteki dla Rusta, Pythona (`vortex-data`), Javy, C i C++, a z silników DuckDB (rozszerzenie `vortex`), DataFusion, Spark i ClickHouse.
- **Nie mierzyliśmy** - Vortex nie wszedł do naszego testu poniżej. Rozszerzenie DuckDB jest dostępne tylko dla Linuksa i macOS, a test robiliśmy na Windows.
________________________________________

### 🧪 Nasz test: te same budynki w dwunastu formatach
Wzięliśmy warstwę budynków BDOT10k powiatu puławskiego: 60 453 poligony z 19 atrybutami, w układzie PL-1992. Zapisaliśmy ją w dwunastu formatach i zmierzyliśmy rozmiar oraz czas wczytania (mediana z trzech odczytów w GeoPandas).

![dwa wykresy słupkowe dla dwunastu formatów wektorowych: rozmiar na dysku od 8,1 MB dla GeoParquet do 255,1 MB dla MapInfo TAB oraz czas wczytania całej warstwy od 0,07 s dla Feather do 5,58 s dla KML - nasz pomiar](/images/blog/images/18/vector-formats-benchmark.jpg "full invert")

Co z tego wynika:
- **Rozmiar różni się ponad trzydziestokrotnie.** GeoParquet zajął 8,1 MB, File Geodatabase 22,7 MB, GeoPackage 34,6 MB, GeoJSON 67,6 MB, Shapefile 113,9 MB, a MapInfo TAB 255,1 MB.
- **Formaty kolumnowe wczytują się w ułamku sekundy.** Feather 0,07 s i GeoParquet 0,08 s, GeoPackage 0,77 s, Shapefile 1,13 s, GeoJSON 2,82 s, KML 5,58 s.
- **Wycinek pokazuje, po co jest indeks.** Okno 2 na 2 km z 350 budynkami: FlatGeobuf 0,011 s, GeoPackage i GeoParquet po 0,024 s, Shapefile 0,29 s, a GeoJSON 2,2 s, czyli niewiele mniej niż cały plik.
- **Po spakowaniu ZIP-em różnice prawie znikają.** Wszystkie dwanaście zestawów mieści się wtedy między 5,6 a 9,1 MB. Przewaga GeoParquet polega na tym, że kompresję ma wbudowaną i czyta się bez rozpakowywania.
- **Shapefile gubi informacje.** GDAL obciął 11 z 19 nazw atrybutów do 10 znaków (z `POCZATEKWERSJIOBIEKTU` zostało `POCZATEKWE`), a daty z godziną zapisał jako tekst.
- **SQL bez importu.** DuckDB policzył sumę powierzchni wszystkich budynków wprost z pliku GeoParquet w 0,03 s.

Sprawdziliśmy też oficjalne pliki GUGiK. Ta sama warstwa budynków zajmuje 34,8 MB w GeoPackage, 91,2 MB w GML i 230,1 MB w Shapefile, z czego 219 MB przypada na tabelę atrybutów .dbf. Cała paczka powiatu po rozpakowaniu ma 238 MB w GeoPackage, 523 MB w GML i 1,34 GB w Shapefile. W dodatku Shapefile od GUGiK ma własne skróty nazw pól (`POCZ_WERSJ`), więc skrypt napisany pod GeoPackage nie zadziała na Shapefile tej samej warstwy.

To pomiar na jednym zbiorze i jednym komputerze. Warstwa punktów bez atrybutów albo sieć dróg da inne proporcje.
________________________________________

### 🖼️ Klasyczne formaty rastrowe
#### GeoTIFF (.tif)
GeoTIFF to obraz TIFF z georeferencją zapisaną w znacznikach pliku, standard OGC w wersji 1.1 z 2019 r.
- **Zalety** - otwiera go praktycznie każdy program GIS. Obsługuje kompresje bezstratne (LZW, DEFLATE, ZSTD, LERC) i stratne (JPEG, WebP), wewnętrzne kafle oraz piramidy, czyli pomniejszone kopie obrazu do szybkiego podglądu.
- **Wady** - klasyczny TIFF kończy się na około 4 GB, a większe pliki wymagają odmiany BigTIFF. Domyślne ustawienia GDAL to brak kompresji i zapis paskami, więc GeoTIFF zapisany bez dodatkowych opcji bywa niepotrzebnie duży.
- **Kiedy** - domyślny format każdego rastra.
- **World file** (.tfw, .jgw, .wld) - sześć liczb w pliku tekstowym obok obrazu. To starszy sposób georeferencji, bez informacji o układzie współrzędnych.

#### ASCII GRID (.asc) i ASCII XYZ
ASCII GRID i ASCII XYZ to rastry zapisane tekstem. W pliku .asc jest krótki nagłówek i wiersze liczb, a w XYZ każda komórka zajmuje osobną linię ze współrzędnymi i wartością. W formacie ARC/INFO ASCII GRID GUGiK udostępnia arkusze NMT.
- **Zalety** - czytelne w notatniku, a odczyta je każdy program oparty na GDAL.
- **Wady** - duże i wolne. Pobrany przez nas arkusz .asc nie miał zapisanego układu współrzędnych, bo ta informacja wymaga osobnego pliku .prj. Układ trzeba znać i ustawić ręcznie.

#### Pozostałe klasyczne rastry w skrócie
- **ERDAS Imagine (.img)** - starszy format oprogramowania teledetekcyjnego. GDAL czyta go i zapisuje.
- **ENVI (.dat z nagłówkiem .hdr)** - surowe dane binarne i opis w pliku tekstowym.
- **JPEG 2000 (.jp2)** - kompresja falkowa, stratna lub bezstratna. W tym formacie rozprowadzane są zobrazowania Sentinel-2, każdy kanał w osobnym pliku. Otwarty sterownik GDAL (JP2OpenJPEG) nie zapisuje liczb zmiennoprzecinkowych, więc nasz NMT się w nim nie zapisał.
- **ECW i MrSID** - własnościowe formaty falkowe firm Hexagon i Extensis. Do odczytu GDAL potrzebuje bibliotek producenta, których domyślna kompilacja nie zawiera. Zapis ECW wymaga płatnej licencji, a MrSID jest w GDAL tylko do odczytu. Dane otrzymane w tych formatach radzimy od razu przekonwertować do GeoTIFF.
- **DTED i SRTM HGT** - formaty modeli wysokościowych. DTED to specyfikacja wojskowa w trzech poziomach szczegółowości, a HGT to kafle misji SRTM nazwane od współrzędnych narożnika.
- **Esri Grid** - folder plików .adf. GDAL tylko go czyta.
- **PNG i JPEG z world file** - skany i podkłady. Układu współrzędnych w pliku nie ma.
________________________________________

### 🌐 Rastry chmurowe i wielowymiarowe
#### COG (Cloud Optimized GeoTIFF)
COG to zwykły GeoTIFF z kaflami i piramidami ułożonymi tak, żeby program pobrał przez sieć tylko potrzebne fragmenty. Od 2023 r. jest standardem OGC, a GDAL ma osobny sterownik COG od wersji 3.1.
- **Zalety** - zgodność wstecz: każdy program czytający GeoTIFF otworzy też COG. Ten sam plik działa z dysku i z chmury.
- **Wady** - edycja w miejscu psuje układ pliku, więc po zmianach zapisuje się go od nowa. Piramidy powiększają plik: w naszym teście NMT jako COG zajął 11,9 MB wobec 8,4 MB bez piramid.
- **Kiedy** - ortofotomapy i modele terenu udostępniane przez sieć albo trzymane w chmurze.

#### VRT
VRT to wirtualny raster GDAL: mały plik XML, który wskazuje na inne pliki. Pozwala złożyć mozaikę z setek arkuszy bez kopiowania danych. Działa, dopóki pliki źródłowe leżą tam, gdzie wskazują ścieżki.

#### NetCDF, HDF5 i GRIB
NetCDF, HDF5 i GRIB przechowują dane wielowymiarowe: wiele zmiennych, poziomów wysokości i kroków czasu w jednym pliku. NetCDF rozwija organizacja Unidata, GRIB to format Światowej Organizacji Meteorologicznej dla danych pogodowych, a HDF5 jest ogólnym kontenerem danych naukowych. GDAL czyta wszystkie trzy, a NetCDF i GRIB2 także zapisuje.

#### Zarr i GeoZarr
Zarr i GeoZarr to tablice wielowymiarowe pocięte na skompresowane kawałki, z których każdy jest osobnym obiektem. Taki układ pasuje do magazynów obiektowych w chmurze i do bibliotek w rodzaju xarray.
- **Stan** - specyfikację Zarr 3 przyjęto w 2023 r. GeoZarr, czyli ustalenia, jak zapisywać w Zarr układ współrzędnych i georeferencję, jest wciąż projektem standardu OGC.
- **Czyta** - GDAL od 3.4, ArcGIS Pro, xarray.

#### LERC
LERC to kompresja firmy Esri na licencji Apache 2.0. Użytkownik podaje w niej największy dopuszczalny błąd wartości: zero oznacza zapis bezstratny, a jeden centymetr dla modelu terenu zmniejsza plik mniej więcej o połowę. Nowsze kodeki JPEG XL, AVIF i HEIF mają już sterowniki w GDAL.
________________________________________

### 🧪 Nasz test: ten sam raster w kilkunastu wariantach
Pobraliśmy z GUGiK dwa arkusze o tym samym godle: NMT 1 m w formacie ASCII GRID i ortofotomapę 25 cm. Każdy zapisaliśmy w kilkunastu formatach i kompresjach.

![dwa wykresy słupkowe z rozmiarem plików: arkusz NMT od 171,7 MB w ASCII XYZ do 3,6 MB w GeoTIFF z kompresją LERC oraz arkusz ortofotomapy od 269 MB bez kompresji do 14 MB w GeoTIFF z kompresją JPEG 85 - nasz pomiar](/images/blog/images/18/raster-formats-benchmark.jpg "full invert")

- **Tekst kosztuje najwięcej.** Arkusz NMT w ASCII GRID ma 43,2 MB, a w ASCII XYZ 171,7 MB. Ten sam arkusz jako GeoTIFF bez kompresji zajmuje 26,2 MB, z kompresją ZSTD 8,2 MB, z LERC 6,8 MB, a jako Zarr 6,7 MB. Wszystkie te warianty oddają identyczne wartości.
- **Odczyt różni się jeszcze bardziej.** Cały arkusz z ASCII GRID wczytuje się 1,14 s, z GeoTIFF ZSTD 0,08 s, a z ASCII XYZ ponad 20 s. Okno 512 na 512 komórek: 0,71 s wobec 0,013 s.
- **Kontrolowany błąd się opłaca.** LERC z błędem do 1 cm dał 3,6 MB, czyli dwanaście razy mniej niż plik źródłowy.
- **Ortofotomapa GUGiK jest już dobrze spakowana.** Pobrany arkusz to GeoTIFF z kaflami, dziewięcioma poziomami piramid i kompresją JPEG o jakości 95. Zajmuje 39 MB, a po rozpakowaniu do postaci bez kompresji 269 MB.
- **Obraz kompresuje się stratnie, pomiary nie.** Kompresje bezstratne w GeoTIFF zmniejszyły ortofotomapę do 106-128 MB, a JPEG o jakości 85 do 14 MB, przy średniej różnicy 2,2 poziomu jasności na 255. Dla podkładu mapy to zwykle wystarcza. Dla modelu terenu kompresja JPEG nie wchodzi w grę, bo zmienia wysokości.

Kompresje bezstratne ortofotomapy liczyliśmy na pikselach po rozpakowaniu JPEG-a, więc te liczby pokazują proporcje, a nie rozmiar danych pierwotnych.
________________________________________

### 🛰️ Chmury punktów i modele 3D
- **LAS (.las)** - binarny standard organizacji ASPRS. Każdy punkt ma współrzędne, intensywność, numer odbicia i klasę: 2 to grunt, 3-5 roślinność, 6 budynki. Wersja 1.4 pochodzi z 2011 r. W sierpniu 2025 r. zatwierdzono LAS 1.5, która usuwa starsze formaty punktów i zostawia tylko zapis układu współrzędnych w WKT. Dokumentacja PDAL wymienia na razie wersje 1.0-1.4.
- **LAZ (.laz)** - LAS skompresowany bezstratnie biblioteką LASzip. Według autorów plik ma 7-20% pierwotnego rozmiaru. W LAZ pobiera się dane LiDAR z GUGiK. O klasyfikacji takich chmur pisaliśmy we wpisie [Klasyfikacja chmur punktów LiDAR w QGIS](/blog/10-lidar-classification-qgis).
- **COPC (.copc.laz)** - plik LAZ 1.4, w którym punkty są ułożone w drzewo ósemkowe. Zostaje poprawnym plikiem LAZ, a przeglądarka pobiera z niego tylko punkty potrzebne w danym powiększeniu. QGIS czyta COPC z dysku i z sieci od wersji 3.26.
- **EPT (Entwine Point Tile)** - to samo drzewo ósemkowe, ale w postaci folderu plików. COPC powstał na jego wzór.
- **E57 (.e57)** - standard ASTM dla skanerów naziemnych. Oprócz punktów przechowuje zdjęcia. Czytają go PDAL i CloudCompare.
- **PLY i tekst XYZ** - proste formaty wymiany. Czytają je PDAL i CloudCompare.
- **3D Tiles i I3S** - dwa standardy społecznościowe OGC do strumieniowania modeli 3D, siatek i chmur punktów w przeglądarce. 3D Tiles ma wersję 1.1, a I3S z pakietem plikowym .slpk wywodzi się z Esri. QGIS czyta 3D Tiles częściowo.

Do pracy z chmurami służą QGIS (od wersji 3.18), PDAL, CloudCompare, LAStools i ArcGIS Pro. W LAStools otwarte są między innymi laszip, las2las i lasinfo, a większość narzędzi do przetwarzania wymaga licencji.
________________________________________

### 🧱 Kafle: MVT, MBTiles i PMTiles
- **Mapbox Vector Tiles (MVT)** - sposób zapisu jednego kafla wektorowego (specyfikacja 2.1). Współrzędne są liczbami całkowitymi w siatce kafla, więc to format do wyświetlania, a nie do pomiarów.
- **MBTiles (.mbtiles)** - baza SQLite z kaflami rastrowymi (PNG, JPEG, WebP) albo wektorowymi. Obsługuje tylko odwzorowanie Web Mercator.
- **PMTiles (.pmtiles)** - cały zestaw kafli w jednym pliku, czytanym zapytaniami o zakres bajtów. Wystarczy położyć go na zwykłym hostingu plików, bez serwera kafli. Plik jest tylko do odczytu, a aktualizacja oznacza zapis od nowa. MapLibre czyta go przez wtyczkę, a GDAL od wersji 3.8 (tylko kafle wektorowe).
- **Kafle w GeoPackage** - ten sam plik .gpkg może obok warstw wektorowych zawierać kafle rastrowe.
________________________________________

### 🗄️ Bazy danych przestrzennych
Plik przestaje wystarczać, gdy dane edytuje kilka osób naraz, gdy potrzebne są uprawnienia i historia zmian albo gdy analizy wygodniej zapisać w SQL.

#### PostGIS
PostGIS to rozszerzenie bazy PostgreSQL na licencji GPL. Wersja 3.7.0 wyszła 30 października 2026 r. i działa z PostgreSQL 14-19.
- **Co potrafi** - typy geometry (płaszczyzna) i geography (domyślnie obliczenia na elipsoidzie, wyniki w metrach), rastry, topologia, indeksy przestrzenne GiST, SP-GiST i BRIN. Wokół niego działają pgRouting (trasy w sieci dróg), pgPointcloud (chmury punktów) i MobilityDB (obiekty w ruchu).
- **Zalety** - wielu użytkowników zapisuje jednocześnie, są transakcje, uprawnienia i pełny SQL. Łączą się z nim QGIS, ArcGIS Pro, GDAL i GeoServer, a kafle i usługi wystawiają pg_tileserv, pg_featureserv oraz Martin.
- **Wady** - potrzebuje serwera, administratora i kopii zapasowych.
- **Kiedy** - centralna baza zespołu i zaplecze geoportalu. Na PostGIS stoi między innymi katalog danych, który opisaliśmy we wpisie o [GeoLens](/blog/17-geolens-spatial-data-catalog).

#### SpatiaLite
SpatiaLite to rozszerzenie SQLite: baza przestrzenna w jednym pliku, z funkcjami SQL i indeksem, bez serwera.
- **Wady** - jeden zapisujący naraz i brak łuków w geometrii. Ostatnie stabilne wydanie biblioteki (5.1.0) pochodzi z sierpnia 2023 r.
- **A GeoPackage?** - to również plik SQLite, ale ze standardem OGC i innym zapisem geometrii. Domyślnym formatem QGIS jest dziś GeoPackage. SpatiaLite zostaje dobrym wyborem, gdy w pliku potrzebne są funkcje przestrzenne SQL.

#### DuckDB
DuckDB to analityczna baza kolumnowa działająca wewnątrz procesu, na przykład skryptu Pythona, domyślnie bez serwera. Wersja 2.0.1 wyszła 20 listopada 2026 r.
- **Co potrafi** - typ GEOMETRY jest wbudowany od wersji 1.5. Rozszerzenie `spatial` dodaje funkcje ST_, transformacje układów, indeks R-tree i odczyt plików wektorowych przez wbudowany GDAL.
- **Zalety** - zapytania SQL wprost na plikach Parquet i GeoParquet, bez importu. W naszym teście zliczenie budynków w oknie 2 na 2 km trwało 0,009 s.
- **Wady** - zapisywać może jeden proces. Geometrie są liczone na płaszczyźnie, a rastrów rozszerzenie nie obsługuje. Według zapowiedzi wydania pliku bazy zapisanego w wersji 2.0 nie otworzą starsze wersje programu. QGIS nie ma wbudowanego połączenia z DuckDB: jest wtyczka QDuckDB, która daje warstwy tylko do odczytu.
- **Kiedy** - analiza dużych tabel na jednym komputerze, konwersje i łączenie danych przestrzennych ze zwykłymi tabelami.

#### Pozostałe bazy w skrócie
- **Oracle Spatial** - według ogłoszenia Oracle z grudnia 2019 r. jest częścią bazy bez osobnej licencji. Łączą się z nim QGIS, GDAL i ArcGIS.
- **SQL Server** - typy geometry i geography od wydania 2008. Obsługują go QGIS, GDAL i ArcGIS.
- **MySQL i MariaDB** - podzbiór standardu OGC. MySQL od wersji 8.0 obsługuje układy współrzędnych i obliczenia geograficzne.
- **SAP HANA i IBM Db2** - mają własne typy przestrzenne. Obie mogą też przechowywać geobazę Esri.
- **Geobaza Esri (enterprise geodatabase)** - nie osobny silnik, lecz zestaw tabel systemowych Esri w bazie Oracle, SQL Server, PostgreSQL, Db2 albo SAP HANA. Dodaje wersjonowanie i pracę wielu edytorów. Starsza nazwa tej technologii to ArcSDE.
- **BigQuery, Snowflake, Redshift, Databricks** - hurtownie danych w chmurze z typami przestrzennymi. BigQuery ma tylko typ GEOGRAPHY w WGS 84, a Snowflake i Redshift także GEOMETRY. W Databricks typ GEOMETRY jest ogólnie dostępny od 2026 r., a GEOGRAPHY wciąż w wersji próbnej.
- **Apache Sedona, SedonaDB i Iceberg** - Sedona dodaje funkcje przestrzenne do Apache Spark, a SedonaDB (od września 2025 r.) to silnik na jeden komputer napisany w Ruście. Format tabel Apache Iceberg w wersji 3 ma typy geometry i geography. Te narzędzia w dużej mierze opierają się na plikach Parquet.
- **MongoDB, Elasticsearch i OpenSearch** - przechowują punkty i kształty, zwykle jako GeoJSON, i odpowiadają na pytania typu „co leży w promieniu”.
- **Inne** - CockroachDB (część funkcji PostGIS), ClickHouse (własne typy punktów i poligonów), H2GIS (rozszerzenie bazy H2 dla Javy), GeoMesa (dane czasoprzestrzenne na Accumulo, HBase i Kafka) oraz TimescaleDB łączona z PostGIS.
________________________________________

### 🇵🇱 W jakich formatach dane udostępnia GUGiK
- **BDOT10k** - paczki powiatowe w GML, GeoPackage i Shapefile. Dwa ostatnie formaty doszły w lutym 2024 r.
- **BDOO** - GML.
- **PRG** (granice i adresy) - Shapefile i GML.
- **EGiB** (działki i budynki) - GeoParquet i GeoPackage.
- **NMT** - arkusze w ARC/INFO ASCII GRID, a usługa WCS oddaje także GeoTIFF.
- **NMPT** - usługa WCS w ARC/INFO ASCII GRID.
- **Ortofotomapa** - pobrany przez nas arkusz to GeoTIFF z kompresją JPEG i piramidami.
- **Dane LiDAR** - pliki LAZ.

Przed dłuższą pracą warto te dane przekonwertować: arkusze ASCII GRID do GeoTIFF z kompresją bezstratną, a GML do GeoPackage lub GeoParquet. Robi to QGIS, GDAL, a także opisane przez nas wcześniej [terrio](/blog/14-terrio-vs-qgis).
________________________________________

### 🧭 Co wybrać: ściąga
- **Praca we własnym QGIS i przekazanie danych** - GeoPackage.
- **Odbiorca prosi o „shp”** - Shapefile, po sprawdzeniu nazw pól i dat.
- **Mapa internetowa** - GeoJSON dla małych warstw, PMTiles lub FlatGeobuf dla dużych.
- **Analiza dużych tabel w Pythonie lub SQL** - GeoParquet i DuckDB.
- **Raster na dysku** - GeoTIFF z kompresją: ZSTD, DEFLATE lub LERC dla wartości, JPEG dla obrazu.
- **Raster w sieci lub chmurze** - COG.
- **Dane pogodowe i kostki czasowe** - NetCDF lub Zarr.
- **Chmura punktów** - LAZ do archiwum, COPC do przeglądania.
- **Wielu edytujących i geoportal** - PostGIS.
- **Wymiana z urzędem** - GML według obowiązującego schematu.
- **Wymiana z projektantem** - DXF z dopisaną informacją o układzie współrzędnych.
________________________________________

### ⚠️ Na co uważać
- **Układ współrzędnych** - DXF, CSV, ASCII GRID bez pliku .prj i world file go nie przechowują. GeoJSON według RFC, KML i GPX znają tylko WGS 84. Przy danych w PL-1992 i PL-2000 układ trzeba podać odbiorcy osobno.
- **Nazwy pól i daty w Shapefile** - obcięte nazwy i daty zamienione na tekst wychodzą dopiero u odbiorcy.
- **Kompresja stratna** - nadaje się do obrazu, nie do wysokości i innych pomiarów.
- **Formaty własnościowe** - ECW, MrSID i DWG zależą od bibliotek producenta i mogą nie otworzyć się w standardowej instalacji.
- **Świeże wersje** - GeoParquet 2.0, LAS 1.5 i pliki DuckDB 2.0 są nowsze niż oprogramowanie wielu odbiorców. Przed wysyłką warto zapytać, co odbiorca otworzy.
- **Jeden plik to nie baza** - GeoPackage i SpatiaLite przyjmują jednego zapisującego naraz.
- **Nasze liczby** - pochodzą z jednej warstwy, dwóch arkuszy i jednego komputera. Pokazują rząd wielkości, nie ranking.
________________________________________

### Podsumowanie 🎯
- **GeoPackage i GeoTIFF** to bezpieczne formaty domyślne: otwarte, czytane przez QGIS, ArcGIS Pro i GDAL, bez ograniczeń Shapefile i plików tekstowych.
- **Format zmienia rozmiar i szybkość o rząd wielkości.** W naszym teście te same budynki zajęły od 8,1 MB (GeoParquet) do 255,1 MB (MapInfo TAB), a arkusz NMT od 3,6 do 171,7 MB.
- **Formaty chmurowe** (GeoParquet, FlatGeobuf, COG, COPC, PMTiles, Zarr) pozwalają czytać fragment pliku przez sieć. GUGiK udostępnia już działki i budynki EGiB w GeoParquet.
- **Baza zamiast pliku** ma sens, gdy dane edytuje zespół (PostGIS) albo gdy analizuje się duże tabele w SQL (DuckDB).
- **Nowości trzeba sprawdzać u odbiorcy**: GeoParquet 2.0, LAS 1.5 i DuckDB 2.0 są świeże, a programy dopiero zaczynają je obsługiwać.
________________________________________

### 📚 Źródła
- standardy OGC i IETF: [GeoPackage 1.4](https://www.geopackage.org/spec140/index.html), [GeoTIFF 1.1](https://docs.ogc.org/is/19-008r4/19-008r4.html), [Cloud Optimized GeoTIFF](https://docs.ogc.org/is/21-026/21-026.html), [KML 2.3](https://docs.ogc.org/is/12-007r2/12-007r2.html), [GML](https://www.ogc.org/standards/gml/), [3D Tiles 1.1](https://docs.ogc.org/cs/22-025r4/22-025r4.html), [I3S 1.3](https://docs.ogc.org/cs/17-014r9/17-014r9.html), [RFC 7946 GeoJSON](https://www.rfc-editor.org/rfc/rfc7946), [RFC 8142](https://www.rfc-editor.org/rfc/rfc8142),
- dokumentacja sterowników GDAL: [wektorowe](https://gdal.org/en/stable/drivers/vector/index.html) i [rastrowe](https://gdal.org/en/stable/drivers/raster/index.html) (ograniczenia Shapefile, GeoJSON, GML, DXF, CSV, MapInfo, OpenFileGDB, Parquet, Arrow, GTiff, COG, JPEG 2000, ECW, MrSID, Zarr, PMTiles),
- formaty kolumnowe i chmurowe: [wydania GeoParquet](https://github.com/opengeospatial/geoparquet/releases) (2.0.0 z 5 listopada 2026 r.), [typy przestrzenne Parquet](https://parquet.apache.org/docs/file-format/types/geospatial/), [GeoArrow](https://geoarrow.org/format.html), [geofeather](https://github.com/brendan-ward/geofeather), [dziennik zmian GeoPandas](https://github.com/geopandas/geopandas/blob/main/CHANGELOG.md), [FlatGeobuf](https://github.com/flatgeobuf/flatgeobuf), [PMTiles](https://docs.protomaps.com/pmtiles/), [Mapbox Vector Tiles](https://github.com/mapbox/vector-tile-spec/tree/master/2.1), [MBTiles](https://github.com/mapbox/mbtiles-spec), [Zarr](https://zarr.dev/), [GeoZarr](https://geozarr.org/), [LERC](https://github.com/Esri/lerc), [zgłoszenie QGIS nr 48517](https://github.com/qgis/QGIS/issues/48517) o sterowniku Parquet,
- chmury punktów: [specyfikacja LAS](https://lasformat.org/latest/01_intro.html) i [wydania ASPRS](https://github.com/ASPRSorg/LAS/releases), [LASzip](https://laszip.org/), [COPC](https://copc.io/), [Entwine Point Tile](https://entwine.io/en/latest/entwine-point-tile.html), [PDAL](https://pdal.org/en/stable/stages/readers.html), [LAStools](https://rapidlasso.de/product-overview/), dzienniki zmian [QGIS 3.18](https://qgis.org/project/visual-changelogs/visualchangelog318/) i [3.26](https://qgis.org/project/visual-changelogs/visualchangelog326/),
- bazy danych: [PostGIS 3.7.0](https://postgis.net/2026/10/PostGIS-3.7.0/) i [jego dokumentacja](https://postgis.net/docs/manual-dev/using_postgis_dbmanagement.html), [SpatiaLite](https://www.gaia-gis.it/fossil/libspatialite/index), [SQLite o współbieżności](https://www.sqlite.org/faq.html), DuckDB: [typ GEOMETRY](https://duckdb.org/docs/2.0/sql/data_types/geometry.html), [rozszerzenie spatial](https://duckdb.org/docs/2.0/core_extensions/spatial/overview.html) i [współbieżność](https://duckdb.org/docs/2.0/connect/concurrency.html), [wtyczka QDuckDB](https://plugins.qgis.org/plugins/qduckdb/), [rodzaje geobaz Esri](https://doc.esri.com/en/arcgis-pro/latest/help/data/geodatabases/overview/types-of-geodatabases.html), [Oracle Spatial](https://blogs.oracle.com/database/spatial-now-included-with-all-editions-of-oracle-database), [SQL Server](https://learn.microsoft.com/en-us/sql/relational-databases/spatial/spatial-data-sql-server), [MySQL](https://dev.mysql.com/doc/refman/8.4/en/spatial-types.html), [BigQuery](https://docs.cloud.google.com/bigquery/docs/geospatial-data), [Snowflake](https://docs.snowflake.com/en/sql-reference/data-types-geospatial), [Redshift](https://docs.aws.amazon.com/redshift/latest/dg/geospatial-overview.html), [Databricks](https://www.databricks.com/blog/geospatial-unbounded-spatial-sql-ga-aibi-maps-delta-sharing-and-iceberg-v3), [Apache Sedona i SedonaDB](https://sedona.apache.org/sedonadb/latest/), [Apache Iceberg](https://iceberg.apache.org/spec/),
- opisy formatów w Bibliotece Kongresu USA: [Shapefile](https://www.loc.gov/preservation/digital/formats/fdd/fdd000280.shtml), [DWG](https://www.loc.gov/preservation/digital/formats/fdd/fdd000445.shtml), [MapInfo](https://www.loc.gov/preservation/digital/formats/fdd/fdd000300.shtml), oraz [ograniczenia Shapefile według Esri](https://desktop.arcgis.com/en/arcmap/latest/manage-data/shapefiles/geoprocessing-considerations-for-shapefile-output.htm),
- GUGiK: [BDOT10k](https://www.geoportal.gov.pl/pl/dane/baza-danych-obiektow-topograficznych-bdot10k/) i [nowe formaty BDOT10k](https://www.gov.pl/web/gugik/nowe-formaty-bdot10k-do-pobierania-w-serwisie-wwwgeoportalgovpl), [BDOO](https://www.geoportal.gov.pl/pl/dane/baza-danych-obiektow-ogolnogeograficznych-bdoo/), [PRG](https://www.geoportal.gov.pl/pl/dane/panstwowy-rejestr-granic-prg/), [EGiB](https://www.geoportal.gov.pl/pl/dane/ewidencja-gruntow-i-budynkow-egib/), [NMT](https://www.geoportal.gov.pl/pl/dane/numeryczny-model-terenu-nmt/), [NMPT](https://www.geoportal.gov.pl/pl/dane/numeryczny-model-pokrycia-terenu-nmpt/), [ortofotomapa](https://www.geoportal.gov.pl/pl/dane/ortofotomapa-orto/), [dane LiDAR](https://www.geoportal.gov.pl/pl/dane/dane-pomiarowe-lidar-lidar/),
- Vortex (stan z 29 listopada 2026 r.): [strona projektu](https://vortex.dev) i [odpowiedzi na częste pytania](https://vortex.dev/faq) (pomiary projektu, stabilność formatu), [repozytorium](https://github.com/vortex-data/vortex) i [wydania](https://github.com/vortex-data/vortex/releases), [dokumentacja pakietu vortex-spatial](https://docs.rs/vortex-spatial/latest/vortex_spatial/) oraz [rozszerzenie vortex w DuckDB](https://duckdb.org/docs/2.0/core_extensions/vortex.html),
- nasz test (23 listopada 2026 r.): paczki BDOT10k powiatu puławskiego w GML, GeoPackage i Shapefile oraz arkusze NMT i ortofotomapy M-34-32-B-b-2-3 z serwera opendata.geoportal.gov.pl. Wektory: GeoPandas 1.2.0, pyogrio 0.13 z GDAL 3.12.4, pyarrow 26, DuckDB 2.0.1. Rastry: rasterio 1.5.2 z GDAL 3.12.2. Ryzen 7 5700X, Windows 11, mediana z trzech odczytów.
- Ilustracja z trzema modelami danych i oba wykresy pochodzą z naszych skryptów na danych GUGiK. Schemat rodzin formatów jest wizualizacją poglądową.
