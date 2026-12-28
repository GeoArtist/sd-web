---
id: 21
title: Kontekst i pamięć w modelach AI - okno kontekstu, cache, /compact, /clear i handoff
seoTitle: "Okno kontekstu i pamięć w modelach AI"
addDate: 2026-12-20
modifyDate: 2026-12-20
keywords:
    - sztuczna inteligencja
    - ai
    - llm
    - okno kontekstu
    - kontekst
    - pamięć
    - prompt caching
    - cache
    - claude
    - claude code
    - compact
    - handoff
    - tokeny
    - koszty ai
    - poradnik
summary: "Kolejna część poradnika po świecie AI: czym jest kontekst, z czego się składa, ile kosztuje i jak nim zarządzać. Na przykładzie Claude Code wyjaśniamy cache, /compact, /clear, handoff i pamięć trwałą oraz wymieniamy sytuacje, w których model wczytuje wszystko od nowa."
seoDescription: "Czym jest kontekst modelu AI, ile kosztuje i jak nim zarządzać. Na przykładzie Claude Code: cache, /compact, /clear, handoff i pamięć trwała."
thumbnail: /images/blog/thumbnails/ai-context-memory-thumbnail.jpg
thumbnailAlt: "robot przy laptopie otoczony kartami: okno kontekstu, cache, pamięć trwała i komendy /compact, /clear, /rewind, handoff miniaturka"
---

**Model AI nie pamięta Twojej rozmowy 🧠.** Pamięta ją tylko dlatego, że przy każdym pytaniu dostaje całą rozmowę od początku. To, co model „wie” w danej chwili, nazywamy kontekstem. Od jego wielkości zależy jakość odpowiedzi, koszt każdego pytania i to, jak szybko wyczerpiesz limit w abonamencie.

W [pierwszej części poradnika](/blog/19-ai-basics-llm-agents) wyjaśniliśmy pojęcia: token, okno kontekstu, agent, skill. W [drugiej](/blog/20-ai-models-providers) porównaliśmy modele i ich ceny. Teraz zaglądamy do środka rozmowy: z czego składa się kontekst, ile kosztuje, jak działa cache, kiedy model wczytuje wszystko od nowa i jak zarządzać kontekstem, żeby płacić mniej, a dostawać równie rzetelne odpowiedzi. Przykłady pokazujemy na Claude i Claude Code, bo to dziś jedno z najpopularniejszych narzędzi tego typu. Stan na 20 grudnia 2026 r.

---
![grafika ilustracyjna: robot przy laptopie, a wokół niego karty Okno kontekstu, Cache, Pamięć trwała oraz komendy /compact, /clear, /rewind i handoff](/images/blog/images/21/ai-context-memory-hero.jpg "full")
________________________________________

### 🧠 Model niczego nie pamięta. Pamięta kontekst
Model językowy ma dwa rodzaje „wiedzy”:
- **Wagi** - to, czego nauczył się podczas treningu. Nie zmieniają się w trakcie rozmowy z Tobą.
- **Kontekst** - wszystko, co dostaje w bieżącym zapytaniu: instrukcje, Twoje wiadomości, swoje wcześniejsze odpowiedzi, zawartość plików i wyniki narzędzi.

Między zapytaniami model nie przechowuje niczego. Dokumentacja Claude Code mówi wprost: model nie pamięta niczego między zapytaniami, więc Claude Code za każdym razem wysyła pełny kontekst. Twoja dziesiąta wiadomość trafia do modelu razem z dziewięcioma poprzednimi, wszystkimi odpowiedziami i każdym przeczytanym po drodze plikiem.

Dlatego kontekst to w praktyce **pamięć robocza** modelu. Czego w nim nie ma, tego model nie wie. A to, co w nim jest, kosztuje przy każdym pytaniu.

![grafika ilustracyjna: cztery warstwy pamięci modelu AI - wagi modelu z wiedzą z treningu, okno kontekstu jako pamięć robocza, cache jako pamięć krótkotrwała na 5 minut lub godzinę oraz pliki pamięci trwałej CLAUDE.md, MEMORY.md i handoff - wizualizacja poglądowa](/images/blog/images/21/ai-memory-layers.jpg "full invert")
________________________________________

### 📏 Jak duże jest okno kontekstu?
Okno kontekstu to maksymalna liczba tokenów, które model może przyjąć w jednym zapytaniu, razem z odpowiedzią. Token to kawałek tekstu, zwykle fragment słowa.
- **Claude** (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5) - 1 mln tokenów, a odpowiedź do 128 tys. tokenów. Milion tokenów to około 555 tys. słów.
- **GPT-6.x** (OpenAI) - 1,05 mln tokenów. **Gemini 4** (Google) - 1 mln. **DeepSeek** - 1 mln. **Grok 4.7** - 500 tys.
- **Modele lokalne** - zależy od pamięci karty graficznej. Ollama domyślnie ustawia 4 tys. tokenów przy karcie poniżej 24 GB, 32 tys. przy 24-48 GB i 256 tys. od 48 GB.

Duże okno nie oznacza, że warto je zapełniać. Anthropic opisuje zjawisko **context rot**: im więcej tokenów w kontekście, tym gorzej model odnajduje i wykorzystuje informacje. Kluczowa uwaga zgubiona między setkami tysięcy tokenów logów może zostać po prostu przeoczona.

Jest też różnica w cenie. Dla Fable 5.2, Opus 5.5 i Sonnet 5.5 cały milion tokenów kosztuje tyle samo za token. Wyjątkiem jest Haiku 5.5: zapytanie dłuższe niż 100 tys. tokenów kosztuje 0,50 USD za milion tokenów wejścia zamiast 0,10 USD.
________________________________________

### 🧩 Z czego składa się kontekst (na przykładzie Claude Code)
Zanim napiszesz pierwsze słowo, okno jest już częściowo zajęte. Claude Code wczytuje na start:
- **Prompt systemowy** - podstawowe zasady działania i opisy wbudowanych narzędzi.
- **Instrukcje projektu** - plik `CLAUDE.md` z Twojego katalogu domowego i z katalogu projektu. Pliki `CLAUDE.md` z podfolderów wczytują się dopiero wtedy, gdy Claude czyta pliki z tych folderów.
- **Pamięć automatyczna** - pierwsze 200 linii (lub 25 KB) pliku `MEMORY.md` z notatkami, które Claude zapisał sam w poprzednich sesjach.
- **Serwery MCP** - domyślnie tylko nazwy narzędzi. Pełne opisy Claude doczytuje, gdy narzędzie jest mu potrzebne (tzw. tool search).
- **Skills** - tylko nazwa i krótki opis każdego skilla (maksymalnie 1536 znaków). Pełna instrukcja trafia do kontekstu dopiero po użyciu skilla i zostaje tam do końca rozmowy.
- **Informacje o środowisku** - katalog roboczy, system, stan repozytorium git.

W trakcie pracy dochodzą Twoje wiadomości, odpowiedzi modelu, przeczytane pliki, wyniki poleceń i wyszukiwań oraz podsumowania od subagentów. Ta część rośnie najszybciej: jeden duży log albo plik potrafi zająć więcej niż wszystko, co wczytało się na starcie.

Na starcie trafiają więc do okna tylko nazwy i opisy, a pełna treść dopiero na żądanie. Dzięki temu możesz mieć zainstalowanych kilkadziesiąt skilli i kilka serwerów MCP, a na starcie zajmują one niewiele miejsca.

Aktualne zajęcie okna pokazuje komenda **`/context`**: kolorowa siatka z podziałem na kategorie i podpowiedzi, co zajmuje najwięcej miejsca.

![schemat okna kontekstu w Claude Code: na starcie prompt systemowy, CLAUDE.md, pamięć MEMORY.md, nazwy narzędzi MCP i opisy skilli, w trakcie pracy wiadomości, odpowiedzi, przeczytane pliki, wyniki narzędzi i podsumowania subagentów, a obok elementy doczytywane na żądanie: pełne opisy narzędzi MCP, treść skilla i CLAUDE.md z podfolderów - wizualizacja poglądowa, proporcje są przykładowe](/images/blog/images/21/ai-context-composition.jpg "full invert")
________________________________________

### 💸 Kontekst kosztuje: tokeny, ceny i limity
Skoro cała rozmowa jest wysyłana przy każdym pytaniu, każde kolejne pytanie jest droższe od poprzedniego. Dokumentacja Claude Code ujmuje to tak: jednozdaniowe pytanie w sesji otwartej od rana zużywa limit za całą rozmowę.

Przykład dla Claude Opus 5.5 (cennik API: 4 USD za milion tokenów wejścia, 20 USD za milion tokenów wyjścia):
- Rozmowa urosła do 200 tys. tokenów. Zadajesz krótkie pytanie.
- Bez cache płacisz za 200 tys. tokenów wejścia, czyli 0,80 USD, plus za odpowiedź.
- Z cache te same 200 tys. tokenów czytanych z pamięci podręcznej kosztuje 0,04 USD (0,20 USD za milion).

W abonamencie (Pro, Max, Ultra) nie płacisz za tokeny, ale działają **dwa limity**: limit sesji, który odnawia się co 5 godzin od pierwszej wiadomości, i limity tygodniowe. Anthropic pisze, że zużycie zależy od długości i złożoności rozmów, użytych funkcji, modelu i poziomu wysiłku (effort), a dłuższe rozmowy, w których działa automatyczne zarządzanie kontekstem, zużywają więcej limitu. Im większy kontekst, tym szybciej kończy się limit.
________________________________________

### ⚡ Cache, czyli pamięć krótkotrwała
Prompt caching to mechanizm po stronie dostawcy, który sprawia, że wysyłanie całej rozmowy co chwilę nie jest tak drogie, jak wynika z rachunku powyżej.

**Jak to działa.** Serwer zapamiętuje przetworzony początek zapytania (tzw. prefiks): najpierw definicje narzędzi, potem prompt systemowy, potem wiadomości. Gdy następne zapytanie zaczyna się dokładnie tak samo, ta część jest czytana z cache, a model przetwarza od zera tylko nowy fragment na końcu. Dopasowanie musi być dokładne: zmiana czegokolwiek na początku sprawia, że wszystko za nią liczone jest od nowa.

**Ile kosztuje** (cennik API Claude):
- **Zapis do cache** - 1,25 raza cena wejścia przy cache na 5 minut i 2 razy przy cache na godzinę.
- **Odczyt z cache** - 0,1 ceny wejścia w większości modeli. Opus 5.5 i Sonnet 5.5 mają 0,05, a Fable 5.2 tylko 0,025 ceny wejścia.
- Cache działa od 512 tokenów prefiksu. Nie wpływa na cenę ani szybkość generowania odpowiedzi.

**Jak długo żyje.** Domyślnie 5 minut, opcjonalnie godzinę. Każde trafienie w cache odnawia ten czas bez dodatkowej opłaty, więc póki pracujesz, cache jest „ciepły”. Po dłuższej przerwie wygasa i następne pytanie płaci za całą rozmowę jak za nowy zapis.

**W Claude Code** cache działa automatycznie:
- w abonamencie, w ramach limitu planu, główna rozmowa ma cache na godzinę, a subagenci na 5 minut,
- z kluczem API, przez chmurę (Bedrock, Google Cloud) albo po przekroczeniu limitu planu i płaceniu za dodatkowe użycie - 5 minut,
- czas można ustawić samemu (`promptCacheTtl`),
- komenda **`/usage`** pokazuje wiersz `Prompt cache (main)`: odsetek trafień, liczbę chybień i to, czy cache jest jeszcze ciepły; w rozszerzeniu VS Code ikona zegara odlicza czas do wygaśnięcia.

Pamiętaj: cache obniża cenę, ale **nie zmniejsza kontekstu**. Tokeny czytane z cache nadal zajmują miejsce w oknie i nadal podlegają context rot. Cache jest też odizolowany: różne organizacje nigdy nie dzielą cache, a w API Claude osobny cache ma też każdy workspace.

![schemat czterech kolejnych zapytań w rozmowie: każde zawiera poprzednie plus nową wymianę na końcu; w drugim i trzecim zapytaniu wcześniejsza część jest czytana z cache, a przetwarzana od zera tylko nowa; w czwartym zmiana modelu powoduje, że całe zapytanie jest przetwarzane i zapisywane od nowa - wizualizacja poglądowa](/images/blog/images/21/ai-prompt-cache-requests.jpg "full invert")
________________________________________

### 🔄 Kiedy wszystko wczytuje się od nowa, a kiedy z cache?
To najważniejsza część wpisu, jeśli chcesz oszczędzać. Wymienione niżej sytuacje opisuje dokumentacja Claude Code (stan na 20 grudnia 2026 r.).

**Wczytywane od nowa, czyli pełny koszt następnego zapytania:**
- **Zmiana modelu** (**`/model`**). Każdy model ma własny cache, więc następne zapytanie przetwarza całą rozmowę bez trafień, choć jej treść się nie zmieniła. To samo dzieje się, gdy skill lub komenda ma przypisany inny model, a także przy ustawieniu `opusplan` przy każdym wejściu i wyjściu z trybu planowania.
- **Zmiana poziomu wysiłku** (**`/effort`**) w większości modeli. Wyjątek: z kluczem API lub w abonamencie cache zostaje przy Fable 5.1 i nowszych, Opus 5.5, Sonnet 5.5 i Haiku 5.5. Na Bedrock i Google Cloud potrzebny jest do tego Claude Code 2.1.347 lub nowszy.
- **Włączenie lub wyłączenie trybu fast.** Szybki i standardowy tryb mają osobne cache.
- **Kompakcja** (**`/compact`** lub automatyczna). Historia zostaje zastąpiona streszczeniem, więc cache rozmowy i instrukcji projektu buduje się od nowa (ale już dla krótszej historii).
- **`/clear`** - nowa rozmowa, nowy kontekst.
- **Przerwa dłuższa niż czas życia cache** (5 minut lub godzina). Dotyczy też wznowienia starej sesji przez **`/resume`**.
- **Podłączenie lub odłączenie serwera MCP** albo zablokowanie całego narzędzia, ale tylko gdy narzędzia są ładowane na starcie. Przy domyślnym tool search cache zostaje.
- **Usuwanie starych obrazów**, gdy w rozmowie jest ich za dużo, oraz **aktualizacja Claude Code** (nowa wersja zwykle zmienia prompt systemowy).
- **Inny katalog** - sesje w różnych folderach mają różne prefiksy i nie korzystają z cache sąsiada.

**Czytane z cache, czyli taniej:**
- kolejna wiadomość w tej samej rozmowie, zanim cache wygaśnie,
- edycja plików w projekcie, także tych, które Claude już przeczytał,
- edycja `CLAUDE.md` w trakcie sesji (zmiana zadziała dopiero po **`/clear`**, **`/compact`** albo restarcie),
- zmiana trybu uprawnień i stylu odpowiedzi,
- uruchomienie skilla lub komendy (dopisują się na końcu rozmowy),
- **`/rewind`**, czyli cofnięcie rozmowy do wcześniejszego miejsca, oraz **`/recap`**, czyli streszczenie sesji wyświetlane w terminalu (w odróżnieniu od **`/compact`** nie zastępuje historii, tylko dopisuje się na końcu),
- subagent - ma własny cache, a cache głównej rozmowy zostaje nietknięty.

Wniosek z dokumentacji: model i poziom wysiłku wybierz na początku sesji, a nie w połowie zadania.

![zestawienie w dwóch kolumnach: po lewej sytuacje, w których Claude Code wczytuje całą rozmowę od nowa (zmiana modelu, zmiana effort w starszych modelach, tryb fast, kompakcja, /clear, przerwa dłuższa niż czas życia cache, zmiana serwerów MCP bez tool search, aktualizacja Claude Code), po prawej sytuacje, w których korzysta z cache (kolejna wiadomość, edycja plików i CLAUDE.md, tryb uprawnień, skills i komendy, /rewind, subagenci) - wizualizacja poglądowa](/images/blog/images/21/ai-cache-reset-vs-reuse.jpg "full invert")
________________________________________

### 🧹 Zarządzanie kontekstem: /context, /compact, /clear, /rewind
Claude Code ma kilka komend do pracy z kontekstem:
- **`/context`** - pokazuje, co zajmuje okno.
- **`/compact`** - streszcza dotychczasową rozmowę i zastępuje historię tym streszczeniem. Możesz dopisać, na czym streszczenie ma się skupić, np. **`/compact zachowaj decyzje o strukturze bazy`**. Stałe zasady kompakcji można zapisać w sekcji „Compact instructions” w `CLAUDE.md`.
- **Automatyczna kompakcja** - przy modelach z oknem 1 mln tokenów domyślnie uruchamia się przy około 367 tys. tokenów (próg ustawia **`/autocompact`**). Po kompakcji prompt systemowy nadal obowiązuje. Claude Code wczytuje ponownie z dysku `CLAUDE.md`, reguły i pamięć, podaje modelowi ścieżki do pięciu ostatnio zmienianych plików (bez ich treści) i przywraca treść użytych skilli.
- **`/clear`** (także **`/reset`**, **`/new`**) - czyści kontekst i zaczyna nową rozmowę. Poprzednia zostaje zapisana i można do niej wrócić.
- **`/rewind`** - cofa rozmowę (i opcjonalnie zmiany w plikach) do wcześniejszego punktu. Lepsze niż kompakcja, gdy poszliśmy w ślepą uliczkę: wracamy do prefiksu, który już jest w cache.
- **`/resume`** albo **`claude -c`** - wznawia wcześniejszą rozmowę razem z całym jej kontekstem.

Kompakcja jest wygodna, ale ma wady. Streszczenie powstaje wtedy, gdy okno jest już pełne, a model gubi się w nadmiarze informacji. Kolejne kompakcje dają streszczenia streszczeń, w których szczegóły decyzji mogą się rozmyć. Do tego kompakcja kosztuje: wymaga osobnego zapytania z całą historią. Gdy cache jest ciepły, to zapytanie jest tanie, ale po dłuższej przerwie (np. przy wznowieniu starej sesji) płaci się za całą historię jak za nowe dane.
________________________________________

### 🤝 Handoff: własne przekazanie kontekstu
Dlatego w Soft-Data, zamiast czekać na automatyczną kompakcję, używamy własnego rozwiązania: pary skilli **handoff** i **pickup**. To metoda „udokumentuj i wyczyść”:
1. **`/handoff`** - pod koniec wątku, gdy model jeszcze dobrze pamięta rozmowę, zapisuje krótki plik: cel zadania, podjęte decyzje i ich powody, stan prac, zmienione pliki, następny krok i ślepe uliczki, do których nie warto wracać.
2. **`/clear`** - czyścimy kontekst.
3. **`/pickup`** - nowa sesja czyta tylko ten jeden plik, sprawdza go z rzeczywistym stanem projektu (np. `git status`) i streszcza w trzech liniach, od czego zacząć.

Zasady, które się sprawdzają:
- **`/handoff`** zapisujemy przy około 50-60% zajętości okna, nie przy 90%. Wcześniej znaczy: dokładniej.
- Do pliku trafiają odnośniki (ścieżki, linki do zadań, commity), a nie kopie ich treści. Plik jest krótki i nie rozjeżdża się ze źródłem.
- Nigdy nie zapisujemy w nim haseł, tokenów ani danych osobowych.
- **`/handoff`** opisuje stan jednego zadania. Fakty trwałe (preferencje, decyzje projektowe) trafiają do pamięci trwałej.

Przewaga nad **`/compact`**: streszczenie powstaje świadomie, w jednym przebiegu i wcześniej, a nowa sesja zaczyna z czystym oknem i tylko tym, co naprawdę potrzebne.

**Polecamy:** jeśli chcesz wypróbować tę metodę u siebie, zacznij od [handoff-skill](https://github.com/simplybychris/handoff-skill). Jego autorem jest Krzysztof Bohaczyk. To gotowy skill do Claude Code na licencji MIT z dwiema komendami: **`/handoff`** zapisuje notatkę z sesji (podsumowanie, decyzje, stan prac, następny krok i czego nie robić), a **`/pickup`** w nowej sesji czyta tylko najnowszą notatkę i sprawdza ją ze stanem projektu. Instalacja to skopiowanie skilla i dwóch komend do katalogu `~/.claude`, po czym działają w każdym projekcie.

![porównanie czterech sposobów: /compact streszcza rozmowę w tej samej sesji, /clear zaczyna od pustego okna, /rewind cofa rozmowę do wcześniejszego punktu z cache, a handoff z pickup zapisuje krótki plik i zaczyna nową sesję tylko od niego; przy każdym kiedy używać i co z cache - wizualizacja poglądowa](/images/blog/images/21/ai-compact-clear-rewind-handoff.jpg "full invert")
________________________________________

### 💾 Pamięć trwała: CLAUDE.md, pamięć automatyczna i pamięć w aplikacji
Kontekst znika po **`/clear`**. Żeby model „pamiętał” coś między sesjami, trzeba to zapisać, a harness dołoży to do kontekstu przy następnym starcie.
- **`CLAUDE.md`** - instrukcje, które piszesz Ty: zasady projektu, polecenia do budowania, konwencje. Wczytuje się na starcie każdej sesji, więc każde zdanie kosztuje w każdej rozmowie. Anthropic radzi trzymać plik poniżej 200 linii, a rzadziej używane instrukcje przenieść do skilli.
- **Pamięć automatyczna** - notatki, które Claude zapisuje sam (np. o Twoich preferencjach i poprawkach). Jest przypisana do repozytorium i wspólna dla wszystkich jego worktree. Na start ładuje się pierwsze 200 linii lub 25 KB pliku `MEMORY.md`, a szczegółowe pliki tematyczne - dopiero gdy są potrzebne. Komenda **`/memory`** pozwala ją przejrzeć, edytować lub wyłączyć.
- **Pamięć w aplikacji Claude** - w czacie Claude zapamiętuje tematy w trakcie rozmów, osobno dla każdego projektu. Jest domyślnie włączona w planach Free, Pro, Max i Ultra. W planach płatnych Claude może też przeszukiwać wcześniejsze rozmowy. Czaty w trybie incognito nie trafiają ani do pamięci, ani do historii.

Pamięć trwała to wciąż kontekst: wszystko, co się z niej wczyta, zajmuje okno i kosztuje. Dlatego warto ją co jakiś czas przejrzeć i usunąć nieaktualne wpisy.
________________________________________

### ✅ Dobre praktyki: mniej kontekstu, równie rzetelne odpowiedzi
Większość z tych rad pochodzi z dokumentacji Claude Code, kilka z naszej praktyki:
- **Jedno zadanie, jedna rozmowa.** Między niezwiązanymi zadaniami używaj **`/clear`**.
- **Model i effort wybieraj na początku sesji.** Zmiana w trakcie może skasować cache.
- **Pracuj w ciągu.** Po przerwie dłuższej niż czas życia cache następne pytanie płaci pełną cenę. Jeśli wracasz po kilku godzinach do dużej sesji, czasem taniej jest zrobić handoff i zacząć od nowa.
- **Kompaktuj w naturalnych przerwach,** z instrukcją, co zachować, a nie czekaj, aż automat zrobi to w połowie zadania.
- **Duże przeszukiwania zlecaj subagentom.** Subagent ma własne, czyste okno, a do głównej rozmowy wraca tylko wynik. Do prostych podzadań wystarczy tańszy model.
- **Czytaj fragmenty, nie całe pliki.** Wskaż plik i linie albo poproś o wyszukanie konkretnej funkcji zamiast wklejania całego logu.
- **Wyłącz nieużywane serwery MCP** (**`/mcp`**) i trzymaj `CLAUDE.md` krótki. Szczegółowe instrukcje przenieś do skilli, które ładują się dopiero na żądanie.
- **Mniej, ale wystarczająco.** Model nie zgadnie faktów, których nie ma w kontekście. Przekaż mu to, co potrzebne do zadania (plik, wymagania, ograniczenia), a pomiń resztę. Gdy odpowiedź opiera się na pliku lub dokumentacji, poproś o wskazanie źródła.
- **Sprawdzaj liczniki:** **`/context`** (co zajmuje okno) i **`/usage`** (koszt, limity i skuteczność cache).
________________________________________

### Podsumowanie 🎯
- **Kontekst to pamięć robocza modelu.** Model niczego nie pamięta między zapytaniami, więc przy każdym pytaniu dostaje całą rozmowę od nowa.
- **Większy kontekst to wyższy koszt i szybciej zużyty limit,** a przy bardzo długich rozmowach także gorsza jakość odpowiedzi (context rot).
- **Cache obniża cenę powtarzanej części nawet 10-40 razy,** ale żyje tylko 5 minut lub godzinę i znika przy zmianie modelu, kompakcji, **`/clear`** czy dłuższej przerwie.
- **Zarządzaj kontekstem świadomie:** **`/clear`** między zadaniami, **`/compact`** w przerwach, **`/rewind`** po ślepej uliczce, handoff przed nową sesją.
- **Pamięć trwała** (`CLAUDE.md`, pamięć automatyczna, pamięć w aplikacji) też jest kontekstem, więc warto ją utrzymywać krótką i aktualną.
________________________________________

### 📚 Źródła
- Anthropic, dokumentacja API: [okno kontekstu](https://platform.claude.com/docs/en/build-with-claude/context-windows), [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [cennik](https://platform.claude.com/docs/en/about-claude/pricing).
- Anthropic, dokumentacja Claude Code: [jak Claude Code korzysta z cache](https://code.claude.com/docs/en/prompt-caching), [okno kontekstu](https://code.claude.com/docs/en/context-window), [pamięć i CLAUDE.md](https://code.claude.com/docs/en/memory), [skills](https://code.claude.com/docs/en/skills), [MCP i tool search](https://code.claude.com/docs/en/mcp), [koszty i oszczędzanie tokenów](https://code.claude.com/docs/en/costs), [komendy](https://code.claude.com/docs/en/commands), [konfiguracja modelu i kompakcji](https://code.claude.com/docs/en/model-config).
- Anthropic, centrum pomocy: [limity użycia](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work), [pamięć i wyszukiwanie czatów](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context).
- Okna kontekstu innych modeli i domyślne ustawienia Ollamy: według źródeł [poprzedniej części poradnika](/blog/20-ai-models-providers) (stan na 14 grudnia 2026 r.) i [dokumentacji Ollamy](https://docs.ollama.com/context-length).
- handoff-skill: [https://github.com/simplybychris/handoff-skill](https://github.com/simplybychris/handoff-skill) - skill do Claude Code z komendami **`/handoff`** i **`/pickup`** (licencja MIT, autor: Krzysztof Bohaczyk), który polecamy w sekcji o handoffie.
- Skille handoff i pickup to własne rozwiązanie Soft-Data. Grafika główna i wizualizacje poglądowe zostały przygotowane przez Soft-Data.
