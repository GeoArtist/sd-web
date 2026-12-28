---
id: 19
title: Podstawowe pojęcia AI - LLM, czat, agent, harness, MCP itd.
seoTitle: "Podstawy AI: LLM, agent, harness i MCP"
addDate: 2026-12-07
modifyDate: 2026-12-07
keywords:
    - sztuczna inteligencja
    - ai
    - llm
    - agent ai
    - harness
    - mcp
    - acp
    - a2a
    - skills
    - hooks
    - plugins
    - agents.md
    - claude code
    - agi
    - second brain
    - poradnik
summary: "Pierwsza część poradnika dla osób, które dopiero rozpoczynają swoją przygodę z AI. Na start bierzemy podstawy teoretyczne: czym różni się model od czatu, czat od agenta, a agent od harnessu, oraz co oznaczają narzędzia, MCP, ACP, A2A, skills, hooki i pluginy itd."
seoDescription: "Podstawy AI dla początkujących: czym różni się model od czatu, czat od agenta, a agent od harnessu oraz co oznaczają MCP, ACP, A2A, skills i hooki."
thumbnail: /images/blog/thumbnails/ai-basics-llm-agents-thumbnail.jpg
thumbnailAlt: "robot AI otoczony świecącymi kartami z pojęciami LLM, model, agent, harness, skills, hooks, MCP i ACP miniaturka"
---

**Słownik sztucznej inteligencji 🤖** rośnie szybciej, niż da się go nauczyć. Model, czat, agent, harness, MCP, skill, hook, plugin: każde z tych słów pada w artykułach i ogłoszeniach tak, jakby wszyscy już je znali.

Ten wpis otwiera nasz poradnik po świecie AI. Zaczynamy od podstaw: wyjaśniamy pojęcia i pokazujemy, czym jedno różni się od drugiego. W kolejnych publikacjach opiszemy konkretne modele i ich dostawców, orkiestrację oraz wiele, wiele więcej. 

---
![robot AI w centrum, a wokół niego świecące karty z pojęciami: LLM, Model, Agent, Harness, Skills, Hooks, MCP i ACP - grafika ilustracyjna](/images/blog/images/19/ai-basics-hero.jpg "full")
________________________________________

### 🧠 Model, czyli LLM
**LLM** (Large Language Model, duży model językowy) to program wytrenowany na ogromnej ilości tekstu. Robi jedną rzecz: na podstawie tekstu, który dostaje, przewiduje, jaki fragment powinien pojawić się dalej. Powtarza to tak długo, aż powstanie cała odpowiedź.

Kilka pojęć, które od razu się z tym wiążą:
- **Token** - kawałek tekstu, na którym model pracuje. Bywa całym słowem, częścią słowa albo pojedynczym znakiem. W tokenach liczy się długość wejścia, długość odpowiedzi i zwykle cenę.
- **Okno kontekstu** - wszystko, co model widzi w jednej chwili: zasady, Twoje wiadomości, jego odpowiedzi i wyniki narzędzi. Ma ograniczony rozmiar liczony w tokenach.
- **Prompt** - polecenie albo pytanie, które wysyłasz. **Prompt systemowy** to zasady dopisane przez twórcę aplikacji, których zwykle nie widzisz.
- **Trening i inferencja** - trening to jednorazowe, kosztowne uczenie modelu. Inferencja to każde późniejsze użycie, czyli generowanie odpowiedzi.
- **Data odcięcia wiedzy** - model zna świat tylko do dnia, w którym zebrano dane do treningu. O nowszych sprawach wie tyle, ile mu podasz albo ile znajdzie narzędziem.
- **Halucynacja** - odpowiedź, która brzmi pewnie, ale jest zmyślona: nieistniejąca funkcja, źle podana data, wymyślone źródło. Dlatego wyniki modelu zawsze trzeba sprawdzać.
- **Provider i API** - provider to firma, która udostępnia model, a API to programistyczny dostęp do niego, rozliczany zwykle za tokeny. Modelom i providerom poświęcimy osobny wpis.

Do dalszej lektury wystarczy zapamiętać, że **sam model niczego nie uruchamia**. Nie otworzy pliku, nie wyśle maila i nie pamięta poprzedniej rozmowy. Dostaje tekst i oddaje tekst. Wszystko, co wygląda jak „działanie”, robi program wokół modelu.


![najpierw zdanie „Geodeta mierzy działkę” podzielone na siedem tokenów, potem pasek okna kontekstu podzielony na prompt systemowy, instrukcje projektu, opisy narzędzi i skills, historię rozmowy, wyniki narzędzi i wolne miejsce - wizualizacja poglądowa, podział i proporcje są przykładowe](/images/blog/images/19/ai-tokens-context-window.jpg "full invert")
________________________________________

### 💬 Czat i agent
**Czat** to aplikacja do rozmowy z modelem: ChatGPT, Claude czy Gemini w przeglądarce. Zadajesz pytanie, dostajesz odpowiedź. Jeśli odpowiedzią jest kod albo instrukcja, sam ją kopiujesz, uruchamiasz i sprawdzasz.

**Agent** idzie krok dalej. Simon Willison ujmuje to w jednym zdaniu: agent to model, który **w pętli używa narzędzi, aby osiągnąć cel**. Dostaje zadanie, np. „popraw błąd w raporcie”, i sam decyduje, co zrobić: czyta pliki, uruchamia polecenie, ogląda wynik, poprawia i próbuje znowu. Kończy, gdy cel jest osiągnięty albo gdy potrzebuje Twojej zgody.

Anthropic dzieli takie systemy na dwie grupy:
- **Workflow** - kroki są zaprogramowane z góry, a model wykonuje je po kolei.
- **Agent** - model sam wybiera kolejne kroki i narzędzia.

Granica między czatem a agentem dziś się zaciera, bo aplikacje czatowe też potrafią szukać w sieci czy uruchamiać kod. Różnica jest w tym, kto prowadzi: w czacie Ty robisz kolejny krok, w agencie robi go model.

![porównanie: w czacie pytanie idzie do modelu, a odpowiedź tekstem wraca do użytkownika, który sam ją wykonuje; w agencie cel trafia do pętli w harnessie, gdzie model wywołuje narzędzie, wynik wraca do kontekstu i pętla powtarza się aż do gotowych zmian z raportem - wizualizacja poglądowa](/images/blog/images/19/ai-chat-vs-agent-loop.jpg "full invert")
________________________________________

### 🛠️ Harness, czyli program wokół modelu
Skoro model tylko generuje tekst, ktoś musi zamienić ten tekst w działania. Robi to **harness** (dosłownie „uprząż”). To program, który:
- prowadzi pętlę agenta: wysyła kontekst do modelu, odbiera odpowiedź, wykonuje zamówione narzędzie i oddaje wynik,
- pilnuje **uprawnień**: pyta Cię o zgodę, zanim agent usunie plik albo uruchomi polecenie,
- zarządza oknem kontekstu: dokłada instrukcje projektu, a gdy okno się zapełnia, streszcza starszą część rozmowy.

![schemat trzech warstw: w środku model LLM, który tylko przewiduje kolejne tokeny, wokół niego harness z oknem kontekstu, instrukcjami projektu i uprawnieniami, na zewnątrz aplikacja (czat, terminal, edytor); po prawej rozszerzenia podłączane do harnessu: narzędzia, serwery MCP, skills, hooki i subagenci, z których kilka można spakować w plugin - wizualizacja poglądowa](/images/blog/images/19/ai-layers-model-harness-app.jpg "full invert")

Dobry przykład to Claude Code. Jego dokumentacja mówi wprost: Claude Code to harness, a Claude to model w środku. Anthropic udostępnia ten sam harness programistom jako Claude Agent SDK. Inne znane harnessy to Codex CLI od OpenAI, Gemini CLI od Google, Cursor i GitHub Copilot.

Ten sam model w różnych harnessach może działać zauważalnie inaczej, bo każdy harness inaczej składa kontekst, opisuje narzędzia i prowadzi pętlę. Kiedy więc porównujesz „AI do programowania”, porównujesz zawsze parę: model i harness.

Harness dociera do Ciebie przez **interfejs**:
- **CLI** - aplikacja w terminalu, w której piszesz polecenia tekstem.
- **IDE** - edytor kodu, np. VS Code, z agentem w panelu bocznym.
- **Aplikacja okienkowa albo przeglądarka** - to samo, ale w oknie z przyciskami.

![ten sam agent w trzech interfejsach: po lewej terminal (CLI) z poleceniem, kolejnymi krokami agenta, zmianą w kodzie i pytaniem o zgodę, w środku edytor kodu (IDE) z drzewem plików, podświetloną zmianą i panelem agenta z przyciskami Przyjmij i Odrzuć, po prawej czat w przeglądarce z pytaniem i odpowiedzią - wizualizacja poglądowa, nie zrzut ekranu konkretnego programu](/images/blog/images/19/ai-interfaces-cli-ide-web.jpg "full")
________________________________________

### 🧩 Rozszerzenia: narzędzia, skills, hooki, subagenci, pluginy
Harness można rozbudować. Tu pada najwięcej podobnie brzmiących nazw. Rozszerzenia różnią się przede wszystkim tym, **kto decyduje o ich uruchomieniu**.

- **Narzędzie (tool)** - funkcja, którą model może „zamówić”: odczyt pliku, wyszukiwanie w sieci, uruchomienie polecenia. Model pisze, czego chce, a harness to wykonuje. Ten mechanizm nazywa się **tool calling** albo **function calling**.
- **Serwer MCP** - osobny program, który dokłada agentowi gotowe narzędzia z zewnątrz, np. dostęp do bazy danych, GitHuba albo QGIS-a. Więcej o nim w części o protokołach.
- **Skill** - folder z plikiem `SKILL.md`: opis, instrukcja krok po kroku i opcjonalnie skrypty do jednego rodzaju zadań. Na starcie model widzi tylko nazwę i krótki opis każdego skilla. Pełną instrukcję wczytuje dopiero wtedy, gdy zadanie do niej pasuje. Format stworzył Anthropic, a w grudniu 2025 r. opublikował go jako otwarty standard Agent Skills, z którego korzystają też m.in. Codex i Cursor.
- **Hook** - polecenie, które harness uruchamia **zawsze** przy określonym zdarzeniu, bez pytania modelu o zdanie. W Claude Code są to m.in. zdarzenia przed i po użyciu narzędzia, na starcie sesji i po zakończeniu odpowiedzi. Przykłady: formatowanie kodu po każdej edycji, blokada groźnych poleceń, powiadomienie, gdy agent czeka na Twoją decyzję.
- **Subagent** - pomocniczy agent z własnym, czystym oknem kontekstu. Główny agent zleca mu podzadanie, np. przeszukanie dużego repozytorium, i dostaje z powrotem tylko wynik, a nie cały przebieg.
- **Komenda „/”** (slash command) - skrót, który wpisujesz sam, np. `/review`, żeby uruchomić gotowe polecenie albo skill.
- **AGENTS.md** - plik w repozytorium z zasadami projektu: jak uruchomić testy, jakie są konwencje, czego nie ruszać. Harness wczytuje go na starcie sesji. Format obsługuje ponad 20 narzędzi, a jego strona podaje ponad 60 tysięcy projektów open source, które go używają. Claude Code czyta podobny plik `CLAUDE.md`.
- **Plugin** - paczka, która łączy kilka rozszerzeń: skills, hooki, subagentów i serwery MCP. Instalujesz ją jednym poleceniem z **marketplace**, czyli katalogu pluginów.

Najprościej zapamiętać tak: **skill to wiedza, po którą model sięga, kiedy uzna to za stosowne. Hook to automat, który działa zawsze. Plugin tylko pakuje to wszystko razem.** Pamiętaj też, że plugin i serwer MCP uruchamiają kod z Twoimi uprawnieniami, więc instaluj je tylko ze źródeł, którym ufasz.

![tabela: narzędzie, serwer MCP, skill, hook, subagent, komenda, AGENTS.md i plugin - czym są, kto decyduje o ich użyciu (model, harness zawsze albo użytkownik) i przykład dla każdego - zestawienie na podstawie dokumentacji, stan z 30 listopada 2026 r.](/images/blog/images/19/ai-agent-extensions-table.jpg "full invert")
________________________________________

### 🔌 Protokoły: MCP, ACP i A2A
Protokół to umowa, jak dwa programy mają ze sobą rozmawiać. Dzięki niemu jedno narzędzie działa z wieloma agentami bez osobnej integracji dla każdego. W świecie agentów liczą się dziś trzy:

- **MCP** (Model Context Protocol) - łączy agenta z narzędziami i danymi. Twórcy porównują go do portu USB-C: jeden standard wtyczki zamiast osobnego kabla do każdego urządzenia. **Serwer MCP** to program, który udostępnia narzędzia, np. dostęp do bazy danych, GitHuba albo QGIS-a. Anthropic opublikował MCP w listopadzie 2024 r., a w grudniu 2025 r. przekazał go nowej fundacji Agentic AI Foundation działającej przy Linux Foundation. MCP obsługują m.in. ChatGPT, Gemini, Cursor, VS Code i Microsoft Copilot. Przykład z GIS opisaliśmy w [przeglądzie wtyczek AI do QGIS](/blog/11-ai-plugins-qgis): wtyczka QGIS MCP pozwala asystentowi AI sterować QGIS-em.
- **ACP** (Agent Client Protocol) - łączy agenta z edytorem kodu. Dzięki niemu ten sam agent, np. Gemini CLI, Codex czy Claude, działa w Zed, w środowiskach JetBrains i w Neovimie. Stworzyła go firma Zed w sierpniu 2025 r., a JetBrains dołączył do jego rozwoju w październiku 2025 r.
- **A2A** (Agent2Agent) - łączy dwa agenty, także różnych firm, żeby mogły zlecać sobie zadania. Google ogłosił go w kwietniu 2025 r., a dziś rozwija go grupa firm pod opieką Linux Foundation.

**Uwaga na skrót ACP.** W 2025 r. istniał też Agent Communication Protocol firmy IBM, służący do rozmowy agentów między sobą. W sierpniu 2025 r. połączono go z A2A. Gdy dziś ktoś pisze o ACP w kontekście edytorów, chodzi o Agent Client Protocol.

**ACP a MCP: czym się różnią?** Oba protokoły dotyczą agenta, ale obsługują dwie różne strony jego pracy:
- **ACP** obsługuje rozmowę edytora z agentem: sesje, kolejne polecenia (tury), postęp pracy przesyłany na żywo, prośby o zgodę, odczyt i zapis plików, terminal oraz podgląd zmian (diff) w edytorze.
- **MCP** udostępnia agentowi narzędzia (tools), zasoby (resources) i szablony poleceń (prompts) z zewnętrznych serwerów, w układzie klient–serwer.

Protokoły się uzupełniają: zakładając sesję przez ACP, edytor może podać agentowi listę serwerów MCP, z którymi ma się połączyć. ACP korzysta też, gdzie się da, z tych samych formatów danych co MCP.

**Ciekawostka: czy jest „MCP 2.0”?** Nie. Kolejne wersje specyfikacji MCP nazywa się datami. Najnowsza, z 28 lipca 2026 r., to według twórców najważniejsza zmiana od czasu, gdy pojawiły się zdalne serwery MCP. W prostych słowach:
- **Koniec sesji** - serwer nie musi już pamiętać „rozmowy” z klientem. Każde zapytanie niesie wszystko, czego serwer potrzebuje, więc łatwiej uruchomić go w chmurze na wielu maszynach naraz.
- **Pytanie o możliwości** - klient może najpierw zapytać serwer, co potrafi (nie musi).
- **Rozszerzenia** - dodatkowe funkcje, np. MCP Apps, mają teraz formalny sposób dołączania do protokołu.
- **Bezpieczniejsze logowanie** - zaostrzono zasady autoryzacji, czyli sprawdzania, kto i z jakimi uprawnieniami łączy się z serwerem.


![schemat: w środku agent (harness i model); po lewej edytor połączony z nim przez ACP, po prawej inny agent połączony przez A2A, na dole pliki, bazy, QGIS, GitHub i usługi połączone przez MCP, a na górze repozytorium z AGENTS.md i skills, które agent wczytuje jako pliki, bez protokołu - wizualizacja poglądowa, stan z 30 listopada 2026 r.](/images/blog/images/19/ai-protocols-mcp-acp-a2a.jpg "full invert")
________________________________________

### 📚 Inne pojęcia, które warto znać
- **Multimodalność** - model rozumie nie tylko tekst, ale też obrazy, a czasem dźwięk. Pokażesz mu zrzut ekranu albo mapę i zapytasz, co na niej jest.
- **Model rozumujący** (reasoning, „thinking”) - model, który przed odpowiedzią pisze sobie tok rozumowania. Odpowiada wolniej i zużywa więcej tokenów, ale lepiej radzi sobie z zadaniami wymagającymi wielu kroków.
- **Modele otwarte i zamknięte** - wagi modelu otwartego (open-weight) można pobrać i uruchomić na własnym komputerze. Z zamkniętego korzystasz tylko przez aplikację albo API dostawcy. Więcej o tym w kolejnych wpisach.
- **Embedding i RAG** - embedding zamienia tekst na liczby, które opisują jego znaczenie, dzięki czemu można szukać „po sensie”, a nie po słowach. RAG (Retrieval-Augmented Generation) wykorzystuje to, żeby przed odpowiedzią znaleźć pasujące fragmenty Twoich dokumentów i dołożyć je do kontekstu.
- **Pamięć** - ponieważ model sam niczego nie pamięta, harness zapisuje ważne fakty w plikach albo bazie i dokłada je do kontekstu w kolejnych sesjach.
- **Sandbox** - odizolowane środowisko, z którego agent nie wyjdzie: nie zobaczy Twoich innych plików ani całej sieci.
- **Prompt injection** - polecenia ukryte w danych, które czyta agent, np. na stronie internetowej albo w dokumencie. Agent może je wziąć za polecenia od Ciebie. To główny powód, dla którego uprawnienia i sandbox mają znaczenie.
- **Human-in-the-loop** - człowiek zatwierdza ważne kroki agenta, zanim się wykonają.
- **Orkiestracja** - kilka agentów pracuje nad jednym zadaniem, a jeden z nich rozdziela pracę i zbiera wyniki.
- **Second brain** (drugi mózg) - osobista baza wiedzy, np. notatki w Markdownie otwierane w Obsidianie, którą agent czyta i sam uzupełnia. Andrej Karpathy opisał w kwietniu 2026 r. wzorzec „LLM Wiki”: wrzucasz źródła do folderu, a model buduje z nich powiązaną wiki i dba o jej aktualność. Zasady pracy z taką wiki zapisuje się w pliku `AGENTS.md` albo `CLAUDE.md`. W odróżnieniu od RAG model nie szuka odpowiedzi w surowych dokumentach za każdym razem od nowa, tylko korzysta z wiedzy, którą już uporządkował.
- **ANI, AGI i ASI** - trzy poziomy sztucznej inteligencji:
  - **ANI** (Artificial Narrow Intelligence, wąska AI) wykonuje określone zadania, często szybciej i lepiej niż człowiek, ale poza nimi sobie nie radzi. To jedyny rodzaj AI, który dziś istnieje. IBM zalicza do niego także duże modele językowe i czaty.
  - **AGI** (Artificial General Intelligence, ogólna AI) miałaby uczyć się i wykonywać każde zadanie intelektualne, które potrafi człowiek.
  - **ASI** (Artificial Superintelligence, superinteligencja) miałaby przewyższać ludzi we wszystkich dziedzinach.

AGI i ASI to na razie koncepcje teoretyczne, a to, czy i kiedy powstaną, pozostaje sporne.
________________________________________

### 🧭 Jak to wszystko się łączy
Ułóżmy te pojęcia w jedną scenę. Otwierasz edytor i prosisz agenta o poprawkę w projekcie:
1. Harness wczytuje prompt systemowy, plik `AGENTS.md` i opisy dostępnych narzędzi oraz skills.
2. Model czyta Twoje zadanie i decyduje, że najpierw przejrzy kod. Zamawia narzędzie do odczytu plików, a harness je wykonuje.
3. Zadanie pasuje do opisu jednego ze skills, więc model wczytuje jego pełną instrukcję.
4. Model zmienia plik. Po edycji hook automatycznie formatuje kod.
5. Model sprawdza dane w zewnętrznym systemie przez serwer MCP.
6. Gotowe zmiany i krótki raport wracają do Ciebie do oceny.

Agent działa w edytorze dzięki ACP albo dzięki wtyczce producenta, a skills, hooki i serwer MCP mogły trafić do Ciebie razem, w jednym pluginie.

![ściągawka w czterech kolumnach: fundament (LLM, token, okno kontekstu, prompt, halucynacja, provider i API, ANI/AGI/ASI), jak z tego korzystasz (czat, agent, harness, CLI i IDE, workflow, second brain), rozszerzenia (narzędzie, serwer MCP, skill, hook, subagent, AGENTS.md, plugin) oraz protokoły i bezpieczeństwo (MCP, ACP, A2A, uprawnienia, sandbox, prompt injection)](/images/blog/images/19/ai-glossary-cheatsheet.jpg "full invert")
________________________________________

### Podsumowanie 🎯
- **Model (LLM)** przewiduje tekst i sam niczego nie uruchamia ani nie pamięta poza oknem kontekstu.
- **Czat** odpowiada, a **agent** działa: w pętli używa narzędzi, aż osiągnie cel.
- **Harness** to program wokół modelu, który wykonuje narzędzia, pilnuje uprawnień i zarządza kontekstem. Ten sam model w innym harnessie może działać inaczej.
- **Skill** jest uruchamiany przez model, gdy ten uzna, że pasuje do zadania. **Hook** jest zawsze uruchamiany przez harness. **Plugin** pakuje rozszerzenia razem.
- **MCP** łączy agenta z narzędziami, **ACP** z edytorem, a **A2A** z innym agentem.

W kolejnym wpisie przejdziemy do konkretów: jakie modele są dziś dostępne, kto je udostępnia i czym się różnią.
________________________________________

### 📚 Źródła
- Definicja agenta: [Simon Willison, „I think "agent" may finally have a widely enough agreed upon definition”](https://simonwillison.net/2025/Sep/18/agents/) (18 września 2025 r.) oraz [Anthropic, „Building effective agents”](https://www.anthropic.com/engineering/building-effective-agents) (19 grudnia 2024 r., podział na workflow i agentów).
- Harness: [Anthropic, „Effective harnesses for long-running agents”](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) i dokumentacja Claude Code.
- Rozszerzenia w Claude Code: [hooki](https://code.claude.com/docs/en/hooks-guide), [pluginy i marketplace](https://code.claude.com/docs/en/plugins).
- Skills: [specyfikacja Agent Skills](https://agentskills.io/specification).
- AGENTS.md: [agents.md](https://agents.md/).
- MCP: [modelcontextprotocol.io](https://modelcontextprotocol.io/docs/getting-started/intro), [ogłoszenie Linux Foundation o powstaniu Agentic AI Foundation](https://www.prnewswire.com/news-releases/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation-aaif-anchored-by-new-project-contributions-including-model-context-protocol-mcp-goose-and-agentsmd-302636897.html) (9 grudnia 2025 r.) oraz [wpis o specyfikacji 2026-07-28](https://blog.modelcontextprotocol.io/posts/2026-07-28/) i [lista zmian](https://modelcontextprotocol.io/specification/2026-07-28/changelog).
- ACP: [JetBrains × Zed, „Open Interoperability for AI Coding Agents in Your IDE”](https://blog.jetbrains.com/ai/2025/10/jetbrains-zed-open-interoperability-for-ai-coding-agents-in-your-ide/), [Zed, „ACP Brings JetBrains on Board”](https://zed.dev/blog/jetbrains-on-acp) oraz dokumentacja protokołu: [wprowadzenie](https://agentclientprotocol.com/overview/introduction), [przegląd metod](https://agentclientprotocol.com/protocol/overview) i [zakładanie sesji z serwerami MCP](https://agentclientprotocol.com/protocol/session-setup).
- ANI, AGI i ASI: [IBM, „Types of Artificial Intelligence”](https://www.ibm.com/think/topics/artificial-intelligence-types) i [IBM, „What is superalignment?”](https://www.ibm.com/think/topics/superalignment).
- Second brain: [Andrej Karpathy, „LLM Wiki”](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).
- A2A: [Agent2Agent w Wikipedii](https://en.wikipedia.org/wiki/Agent2Agent) i [LF AI & Data, „ACP Joins Forces with A2A”](https://lfaidata.foundation/communityblog/2025/08/29/acp-joins-forces-with-a2a-under-the-linux-foundations-lf-ai-data/) (29 sierpnia 2025 r., połączenie z Agent Communication Protocol IBM).
- Wszystkie rysunki są wizualizacjami poglądowymi przygotowanymi przez Soft-Data. Stan faktów: 30 listopada 2026 r.
