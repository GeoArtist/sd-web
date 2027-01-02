---
id: 20
title: Modele AI i ich dostawcy - Claude, GPT, Gemini, modele chińskie, lokalne i decyzyjne
seoTitle: "Modele AI i ich dostawcy - przegląd"
addDate: 2026-12-14
modifyDate: 2026-12-14
keywords:
    - sztuczna inteligencja
    - ai
    - llm
    - modele ai
    - anthropic
    - claude
    - openai
    - chatgpt
    - gemini
    - deepseek
    - qwen
    - kimi
    - minimax
    - mistral
    - modele lokalne
    - ollama
    - modele decyzyjne
    - jev
    - benchmarki
    - poradnik
summary: "Druga część poradnika po świecie AI: kto obecnie tworzy modele sztucznej inteligencji, jakie modele oferuje, ile kosztują i jak wypadają w aktualnych rankingach. Do tego modele chińskie, modele uruchamiane lokalnie i nowa kategoria: modele decyzyjne."
seoDescription: "Kto tworzy modele AI, jakie modele oferuje, ile kosztują i jak wypadają w rankingach. Także modele chińskie, lokalne i nowe modele decyzyjne."
thumbnail: /images/blog/thumbnails/ai-models-providers-thumbnail.jpg
thumbnailAlt: "kula ziemska otoczona kartami z nazwami dostawców AI: Anthropic, OpenAI, Google, DeepSeek, Qwen, Kimi i MiniMax miniaturka"
---

**Modeli sztucznej inteligencji 🤖** przybywa praktycznie z dnia na dzień, a każdy dostawca nazywa je po swojemu: Fable, Astra, Carbon, Kimi, Qwen. Łatwo się w tym pogubić, zwłaszcza na początku przygody w świecie AI.

W [pierwszej części poradnika](/blog/19-ai-basics-llm-agents) wyjaśniliśmy pojęcia takie jak: model, token, okno kontekstu, agent. Teraz przechodzimy do konkretów. Pokazujemy, kto dziś tworzy modele, co oferuje i ile to wszystko kosztuje. Opisujemy też modele chińskie, modele uruchamiane na własnym komputerze oraz zupełnie nową kategorię, czyli modele decyzyjne. Wszystkie ceny i wyniki podajemy według stanu na 14 grudnia 2026 r.

---
![grafika ilustracyjna: kula ziemska na podium, a wokół niej karty z nazwami dostawców AI - Anthropic, OpenAI, Google, DeepSeek, Qwen, Kimi i MiniMax - oraz karty Modele lokalne i Modele decyzyjne](/images/blog/images/20/ai-models-providers-hero.jpg "full")
________________________________________

### 🧭 Dostawca, model, aplikacja i API
Zanim przejdziemy do nazw, wyjaśnijmy cztery pojęcia, które często się mylą:
- **Dostawca (provider)** - firma, która trenuje i udostępnia modele, np. Anthropic, OpenAI albo Google.
- **Model** - konkretny „silnik”, np. Claude Opus 5.5 albo GPT-6.2 Sol. Dostawca ma ich zwykle kilka: od najmocniejszego i najdroższego po mały i szybki.
- **Aplikacja** - program do rozmowy z modelem: Claude, ChatGPT, Gemini. Płacisz **abonament** i masz określony limit użycia.
- **API** - dostęp dla programistów i narzędzi. Płacisz za **tokeny**: osobno za tekst, który wysyłasz (wejście), i za tekst, który model generuje (wyjście). Ceny podaje się w dolarach za milion tokenów.

Warto znać jeszcze dwie rzeczy. Po pierwsze, „myślenie” (reasoning) nie jest już osobną linią modeli. U wszystkich trzech największych dostawców to ustawienie: wybierasz, ile wysiłku model ma włożyć w odpowiedź, a więcej wysiłku oznacza dłuższy czas i wyższy koszt. Po drugie, modele dzielą się na **zamknięte** (dostępne tylko przez aplikację lub API dostawcy) i **otwarte** (open-weight), których wagi, czyli wytrenowane parametry, można pobrać i uruchomić u siebie.
________________________________________

### 🥇 Wielka trójka: Anthropic, OpenAI i Google
Te trzy firmy zajmują dziś pierwsze miejsca w większości rankingów. Każda ma podobną „drabinkę”: model najmocniejszy, flagowy na co dzień, szybszy i tańszy oraz mały.

#### Anthropic (Claude)
Firma z San Francisco, założona w 2021 r. przez byłych pracowników OpenAI. Znana z nacisku na bezpieczeństwo modeli, z narzędzia Claude Code i z protokołu MCP, który opisaliśmy w poprzedniej części.
- **Claude Fable 5.2** (9 listopada 2026 r.) - najmocniejszy, do wymagającego rozumowania i długich zadań. 8 USD za milion tokenów wejścia i 40 USD za wyjście.
- **Claude Opus 5.5** - model, od którego Anthropic radzi zaczynać większość prac. 4/20 USD.
- **Claude Sonnet 5.5** - szybszy, 2/10 USD. **Claude Haiku 5.5** - najmniejszy, od 0,10/0,50 USD.
- Istnieje też **Claude Mythos 5.2**: ten sam model co Fable, ale dostępny tylko dla zweryfikowanych organizacji, np. zajmujących się cyberbezpieczeństwem, oraz dla badaczy z dziedziny biologii i nauk o życiu.
- Aplikacja: plan darmowy, Pro (20 USD miesięcznie), Max (100 USD) i Ultra (200 USD).
- Modele Claude zwracają tylko tekst. Anthropic nie ma własnego modelu do generowania obrazów, wideo ani dźwięku. Potrafią jednak wygenerować grafikę wektorową (SVG), wykres lub prosty interfejs w kodzie albo wywoływać zewnętrzny generator, np. przez serwer MCP.

![zrzut ekranu z dokumentacji Claude: tabela Latest models z czterema modelami - Claude Fable 5.2, Opus 5.5, Sonnet 5.5 i Haiku 5.5 - ich cenami za milion tokenów, oknem kontekstu 1M tokenów i maksymalną długością odpowiedzi 128K tokenów](/images/blog/images/20/claude-models-overview-screenshot.jpg "full")

#### OpenAI (GPT, ChatGPT)
Firma założona w 2015 r., również z San Francisco. To ona w listopadzie 2022 r. wypuściła ChatGPT i zapoczątkowała obecny boom na AI. Nazwy modeli składają się z numeru wersji i słowa oznaczającego poziom: Astra, Sol, Terra, Luna.
- **GPT-6.3 Astra** (11 grudnia 2026 r.) - najmocniejszy, 8/40 USD. Zastąpił starszy o niecały miesiąc GPT-6.2 Astra.
- **GPT-6.2 Sol** - do codziennej pracy, 2/10 USD.
- **GPT-6.1 Terra** - szybki i tańszy, 1/5 USD. **GPT-6 Luna** - najmniejszy, 0,10/0,50 USD.
- Aplikacja ChatGPT ma cennik w złotych: plan darmowy, Go (34,99 zł miesięcznie), Plus (99,99 zł) i Pro (od 439 zł, w trzech poziomach limitów).
- Obrazy generuje GPT-Image-2.6, a rozmowy głosowe obsługuje GPT-Live. Modelu wideo OpenAI już nie oferuje: Sora 2 i jej API zostały wyłączone 24 września 2026 r.

![zrzut ekranu z dokumentacji OpenAI: cztery karty modeli flagowych - GPT-6.3 Astra, GPT-6.2 Sol, GPT-6.1 Terra i GPT-6 Luna - z poziomami rozumowania od low do max oraz cenami wejścia i wyjścia za milion tokenów](/images/blog/images/20/openai-models-overview-screenshot.jpg "full")

#### Google (Gemini)
Modele rozwija Google DeepMind, znany wcześniej z AlphaGo i AlphaFold. Modele Gemini 4 noszą nazwy pierwiastków i przyjmują na wejściu tekst, obraz, dźwięk, wideo i dokumenty.
- **Gemini 4 Carbon** (10 listopada 2026 r.) - najmocniejszy w rozumowaniu, 4/20 USD.
- **Gemini 4 Neon** - 3/15 USD. **Gemini 4 Hydrogen** - szybki, 1,50/7,50 USD.
- Do prostych, masowych zadań zostaje starszy **Gemini 3.5 Flash-Lite** (0,30/2,50 USD).
- Jako jedyny z trójki Google daje darmowy poziom w API dla części modeli.
- Aplikacja Gemini ma cennik w złotych: plan bezpłatny, Google AI Plus (23,99 zł miesięcznie), AI Pro (97,99 zł) i AI Ultra (od 469,99 zł).
- Google ma też najszerszą rodzinę modeli do multimediów: Nano Banana (obrazy), Gemini Omni Flash (wideo z dźwiękiem) i Lyria (muzyka).

![zrzut ekranu z dokumentacji Google AI Studio: karty modeli Gemini 4 Carbon, Gemini 4 Neon i Gemini 4 Hydrogen z oknem kontekstu 1M tokenów i listą obsługiwanych danych wejściowych: tekst, obraz, dźwięk, wideo, dokumenty](/images/blog/images/20/gemini-models-overview-screenshot.jpg "full")

![zrzut ekranu polskiej strony subskrypcji Gemini: plan bezpłatny, Google AI Plus za 23,99 zł miesięcznie z Gemini 4 Hydrogen, Google AI Pro za 97,99 zł z Gemini 4 Neon i Google AI Ultra od 469,99 zł z Gemini 4 Carbon](/images/blog/images/20/gemini-subscriptions-pln-screenshot.jpg "full")

#### Cała trójka w jednej tabeli
Poniżej te same dane w jednej tabeli. Podział na poziomy jest nasz: dostawcy sami tak swoich modeli nie zestawiają.

![tabela: modele Anthropic, OpenAI i Google na czterech poziomach (najmocniejszy, flagowy na co dzień, szybki i tańszy, mały) z cenami API w USD za milion tokenów, oknem kontekstu i cenami planów płatnych w aplikacjach - zestawienie poglądowe, stan na 14 grudnia 2026 r.](/images/blog/images/20/ai-big-three-models-prices-table.jpg "full invert")
________________________________________

### 🌍 Pozostali dostawcy z USA i Europy
- **Meta** - rodzinę Llama zastąpiły w 2026 r. modele **Muse**. W API są Muse Wonder (4/20 USD), Muse Spark (1,25/4,25 USD) i mały Muse Ember 1.1 (0,07/0,35 USD). Meta udostępnia też wagi otwarte: duży Muse Spark Open na własnej licencji i mały Muse Glimmer (30 mld parametrów, Apache 2.0). Asystent Meta AI działa w WhatsAppie, Instagramie i Messengerze.
- **xAI** - twórca **Groka**, od lutego 2026 r. część SpaceX. Flagowy Grok 4.7 kosztuje 2/6 USD, a cena podwaja się przy bardzo długich zapytaniach. Grok jest wbudowany w serwis X.
- **Mistral AI** - najważniejszy dostawca z Europy, z siedzibą w Paryżu. Flagowy **Mistral Large 4** kosztuje 0,70/2,10 USD i ma otwarte wagi. Mały Mistral Small 4 (0,15/0,60 USD) jest na licencji Apache 2.0. Firma podkreśla europejską infrastrukturę i prawo.
- **Microsoft** - obok modeli partnerów rozwija własną rodzinę **MAI** (m.in. MAI-Thinking-1 w wersji testowej) oraz małe otwarte modele **Phi** na licencji MIT.
- **Amazon** - 1 grudnia 2026 r. wypuścił **Ergo**, duży model z otwartymi wagami, nastawiony na programowanie. Starsza, zamknięta rodzina Nova jest dostępna w usłudze Amazon Bedrock.
- **Black Forest Labs** - niemiecka firma od modeli **FLUX** do generowania obrazów, a od grudnia 2026 r. także wideo (FLUX 3.1 Video). To przykład dostawcy, który nie sprzedaje modeli językowych, tylko generatory grafiki i filmów.

![zrzut ekranu z dokumentacji Grok: karta modelu Grok 4.7 z oknem kontekstu 500k tokenów i ceną 2 USD za milion tokenów wejścia oraz 6 USD za wyjście, pod nią karty Voice API oraz Image and Video API](/images/blog/images/20/grok-models-screenshot.jpg "full")
________________________________________

### 🐉 Modele chińskie: DeepSeek, Qwen, Kimi, MiniMax
Chińscy dostawcy wyróżniają się dwiema rzeczami: niskimi cenami i tym, że wagi wielu swoich modeli publikują.

- **DeepSeek** (Hangzhou) - znany z bardzo niskich cen. DeepSeek V4.1 Flash kosztuje 0,15/0,60 USD poza godzinami szczytu i dwa razy tyle w szczycie. Wagi są na licencji MIT, jednej z najbardziej liberalnych.
- **Alibaba (Qwen)** - flagowy Qwen4 Max (1,50/4,50 USD) jest zamknięty, ale firma publikuje też modele otwarte. **Qwen4-35B** na licencji Apache 2.0 to dziś jeden z najchętniej pobieranych modeli do uruchamiania lokalnie.
- **Moonshot AI (Kimi)** - Kimi K3.1 Pro (2/10 USD) to obecnie najwyżej oceniany model z otwartymi wagami w rankingu Artificial Analysis. Ma jednak 2,8 biliona parametrów, więc na domowym komputerze się nie zmieści. Aplikacja Kimi ma plan darmowy i cztery płatne: Plus (19 USD miesięcznie), Pro (39 USD), Max (99 USD) i Ultra (199 USD).
- **MiniMax** (Szanghaj) - MiniMax-M4 z 3 grudnia 2026 r. kosztuje 0,80/3,10 USD. Firma rozwija też modele wideo, mowy i muzyki.
- **Z.ai (dawniej Zhipu)** - modele GLM, flagowy GLM-5.4 za 1,40/4,40 USD.
- Swoje modele mają także ByteDance (Seed, czat Doubao), Tencent (Hunyuan), Baidu (ERNIE) i StepFun.

![zrzut ekranu z dokumentacji DeepSeek: tabela Models and Pricing dla deepseek-flash i deepseek-v4-pro z oknem kontekstu 1M, funkcjami i cenami za milion tokenów osobno w godzinach szczytu i poza nimi](/images/blog/images/20/deepseek-pricing-screenshot.jpg "full")

![zrzut ekranu z cennika Kimi: modele serii K3 - kimi-k3.1-pro za 2 USD wejście i 10 USD wyjście za milion tokenów, wersja highspeed za 4 i 20 USD oraz kimi-k3 za 3 i 15 USD](/images/blog/images/20/kimi-pricing-screenshot.jpg "full")

**Na co uważać?**
- **Dane.** Polityka prywatności DeepSeek mówi wprost, że dane osobowe są przetwarzane i przechowywane w Chinach. Włoski urząd ochrony danych już w styczniu 2025 r. zablokował DeepSeek: nałożył natychmiastowe ograniczenie przetwarzania danych włoskich użytkowników. Alibaba pozwala z kolei wybrać region we Frankfurcie.
- **Cenzura.** Chińskie modele muszą przestrzegać tamtejszych przepisów o treściach, więc na część tematów politycznych nie odpowiedzą.
- **Licencje.** „Otwarte wagi” nie zawsze znaczą to samo. MIT i Apache 2.0 pozwalają na swobodne użycie komercyjne. Kilka dużych modeli (Kimi K3.1 Pro, a także Mistral Large 4, Muse Spark Open i Amazon Ergo) ma własne licencje: użycie w firmie jest dozwolone, ale kto sprzedaje taki model jako usługę i przekracza określony próg przychodów, potrzebuje osobnej umowy.

Jeśli zależy Ci na modelu chińskim, a nie chcesz wysyłać danych do Chin, są dwie drogi: uruchomić model z otwartymi wagami lokalnie albo skorzystać z niego u operatora chmury w USA lub UE.
________________________________________

### 💻 Modele w chmurze a modele lokalne
Wszystko, co opisaliśmy wyżej, działa „klasycznie”, czyli w chmurze: model pracuje na serwerach dostawcy, a Ty łączysz się z nim przez aplikację albo API. **Model lokalny** to plik z wagami, który pobierasz i uruchamiasz na własnym komputerze.

![tabela porównująca model w chmurze i model lokalny: gdzie działa, czego wymaga, koszt, co dzieje się z danymi, praca bez internetu, jakość i przykłady - zestawienie poglądowe, stan na 14 grudnia 2026 r.](/images/blog/images/20/ai-cloud-vs-local-table.jpg "full invert")

**Czego wymaga model w chmurze?** Konta, internetu i zwykle płatności (abonament albo opłata za tokeny). Twoje pytania i pliki trafiają na serwery dostawcy.

**Czego wymaga model lokalny?**
- **Programu do uruchamiania.** Najpopularniejsze to **Ollama** (otwarte oprogramowanie, licencja MIT) i **LM Studio** (bezpłatne, z wygodnym interfejsem). Pod spodem większości takich programów pracuje silnik llama.cpp.
- **Pamięci.** Model musi się zmieścić w pamięci karty graficznej (VRAM) albo w pamięci RAM. Komputery Apple z procesorami M mają pamięć wspólną dla procesora i grafiki, więc dobrze się do tego nadają. Bez karty graficznej mały model generuje kilka tokenów na sekundę zamiast kilkudziesięciu.
- **Kwantyzacji.** To „kompresja” modelu: wagi zapisuje się z mniejszą precyzją, np. na 4 bitach zamiast 16. Plik jest około trzy razy mniejszy, a jakość spada nieznacznie. Najczęściej używa się wariantu Q4_K_M w formacie GGUF.

![tabela: ile pamięci potrzebuje model lokalny - od modeli 7-8 mld parametrów (plik około 5 GB, karta graficzna 8 GB) przez 26-32 mld (18-20 GB, karta 24 GB) po modele 500 mld i większe, które wymagają sprzętu serwerowego - zestawienie poglądowe](/images/blog/images/20/ai-local-models-hardware-table.jpg "full invert")

Lokalnie uruchamia się dziś najczęściej modele Gemma 4 (Google), Qwen (Alibaba), gpt-oss (OpenAI, licencja Apache 2.0), starsze Llama 3.1 i DeepSeek-R1 oraz nowsze Muse Glimmer i Mistral Small 4.

![zrzut ekranu biblioteki modeli Ollama: lista z modelami deepseek-v4.1-flash, glm-5.3, qwen4 i medgemma2, z etykietami vision, tools, thinking i cloud oraz filtrem Local i Cloud](/images/blog/images/20/ollama-model-library-screenshot.jpg "full")

**Zalety modeli lokalnych:** dane nie opuszczają komputera, model działa bez internetu, a za użycie nie płacisz od tokena.

**Wady:** sprzęt kosztuje, a jakość wyraźnie odstaje od czołówki. W rankingu Artificial Analysis najlepszy model zamknięty ma 65 punktów. Najlepszy model otwarty, który mieści się w klasie do 40 mld parametrów (Qwen4-35B), ma 25. Wyżej oceniane modele otwarte są zbyt duże na domowy sprzęt.

Jedna pułapka: w bibliotece Ollama część modeli ma etykietę **cloud**. Takie modele nie działają na Twoim komputerze, tylko na serwerach, więc dane wychodzą na zewnątrz. LM Studio też ma płatne plany w chmurze, choć sam program działa bez nich.

![zrzut ekranu z Artificial Analysis: trzy wykresy dla modeli z otwartymi wagami - indeks otwartości, indeks inteligencji (Kimi K3.1 Pro 47, Amazon Ergo 38, Tencent Hy4 35, Qwen4 35B 25) i liczba parametrów w miliardach (Kimi K3.1 Pro 2800, Qwen4 35B 35)](/images/blog/images/20/artificial-analysis-open-models-screenshot.jpg "full")
________________________________________

### 🎯 Modele decyzyjne: Jev i inni
Jesienią 2026 r. pojawił się nowy rodzaj modeli. Nie piszą tekstu, tylko **podejmują drobne decyzje**: wybierają jedną z podanych opcji, oceniają coś w skali albo odpowiadają „prawda czy fałsz”. Do każdej odpowiedzi dołączają prawdopodobieństwo.

Pierwszy był **Jev** firmy TypeSafe AI, udostępniony we wczesnym dostępie 15 września 2026 r. Twórcy nazywają go modelem „System One”, czyli modelem do szybkich, intuicyjnych osądów. Przykład: wiadomość od klienta „nie działają mi wypłaty, a jutro płacę czynsz” i trzy pytania. Do którego zespołu ją skierować? Czy sprawa jest pilna? Jak bardzo klient jest zdenerwowany? Model odpowiada na wszystkie naraz, np. „dział płatności, 91%”. Program sam decyduje, co zrobić z odpowiedzią, a przy niskiej pewności oddaje sprawę człowiekowi.

![zrzut ekranu z dokumentacji TypeSafe: schemat działania modelu Jev - dane i pytania trafiają w jednym zapytaniu do modelu, który zwraca typowane odpowiedzi z prawdopodobieństwami - oraz tabela typów pytań Choice, Score, Noul i Box](/images/blog/images/20/typesafe-jev-docs-screenshot.jpg "full")

Czym to się różni od zwykłego LLM?
- **Odpowiedź ma z góry ustalony kształt**, więc program nie musi jej „rozumieć” ani poprawiać.
- **Działa szybko i tanio.** Jev kosztuje 0,042 USD za milion tokenów wejścia, a za wyjście nie płaci się wcale. Odpowiedź przychodzi w ułamku sekundy.
- **Model nie napisze maila ani kodu.** Nadaje się do klasyfikacji, kierowania zgłoszeń, oceniania i weryfikacji.

Konkurencja zareagowała szybko. **OpenAI** ogłosiło swoje **Decisions API** 29 września, a 22 października udostępniło je wszystkim. Nie jest to osobny model, tylko najmniejszy GPT-6 Luna w specjalnym trybie, za 0,10 USD za milion tokenów wejścia. Własne modele decyzyjne mają już m.in. Liquid AI (d1.3-ultra), Microsoft (Microsoft-Decision-1.1), Google (Gemini Decision 1) i Perplexity (Decider).

W niezależnym rankingu Artificial Analysis Decision Index prowadzi GLiDE v1.3 firmy Fastino (79 punktów), przed SubQ Snap 1.3 firmy Subquadratic (77) oraz d1.3-ultra i Bison 31B (po 76). Jev 1.14 ma 66 punktów, a GPT-6 Luna w trybie decyzyjnym 60.

Jedno zastrzeżenie. Hasła o Jev „193 razy szybszym i 444 razy tańszym” od LLM pochodzą od producenta i z jego własnych testów. TypeSafe sam przyznaje, że to górna granica możliwych zysków, a model jest na wczesnym etapie.

![zrzut ekranu z Artificial Analysis Decision Index: przykład zgłoszenia klienta, dla którego model decyzyjny zwraca prawdopodobieństwa (zespół Billing 91%, pilne 96%), a pod nim wykres wyników 19 z 31 modeli, m.in. GLiDE v1.3 79, SubQ Snap 1.3 77, d1.3-ultra 76, Bison 31B 76, Jev 1.14 66, Gemini Decision 1 66 i GPT-6 Luna Decisions 60](/images/blog/images/20/artificial-analysis-decision-index-screenshot.jpg "full")
________________________________________

### 📊 Jak porównywać modele? Aktualne rankingi
Nie ma jednej tabeli, która powie, który model jest „najlepszy”. Każdy ranking mierzy co innego:
- **Artificial Analysis Intelligence Index** - łączy dziewięć testów (praca biurowa, programowanie, nauka, wiedza ogólna) w jedną ocenę od 0 do 100. Pokazuje też koszt i czas wykonania zadania.
- **Arena** (dawniej LMArena) - ludzie dostają dwie anonimowe odpowiedzi i wybierają lepszą. Mierzy więc to, co się ludziom podoba, a nie poprawność.
- **ARC-AGI-3** - proste gry bez instrukcji. Sprawdza, czy model potrafi na miejscu nauczyć się nowej reguły.
- **GDPval-AA** - prawdziwe zadania biurowe z 44 zawodów: dokumenty, prezentacje, arkusze.
- **METR** - mierzy, jak długie zadanie agent potrafi doprowadzić do końca bez pomocy.

![zrzut ekranu rankingu Artificial Analysis: Claude Fable 5.2 z wynikiem 65, GPT-6.3 Astra 64, Gemini 4 Neon 62, Gemini 4 Carbon 60, Claude Opus 5.5 59, dalej m.in. MiniMax-M4 i Kimi K3.1 Pro po 47, Qwen4 Max 43 i Grok 4.7 35, z kolumnami kosztu i czasu zadania](/images/blog/images/20/artificial-analysis-llm-leaderboard-screenshot.jpg "full")

Liderzy różnią się w zależności od rankingu. W indeksie Artificial Analysis prowadzi Claude Fable 5.2, w głosowaniu Arena na tekst Gemini 4 Carbon, a w zadaniach biurowych GDPval-AA Claude Opus 5.5, tuż przed otwartym Kimi K3.1 Pro.

![tabela: kto prowadzi w którym rankingu - Artificial Analysis Intelligence Index, Arena tekst i WebDev, ARC-AGI-3, GDPval-AA i METR - z opisem, co każdy ranking mierzy, najlepszymi wynikami i datą stanu - zestawienie poglądowe](/images/blog/images/20/ai-benchmarks-leaders-table.jpg "full invert")

Trzy rzeczy, o których warto pamiętać, czytając takie tabele:
- **Benchmarki się starzeją.** SWE-bench Verified, przez lata główny test programowania, jest „nasycony”: najlepsze modele przekroczyły w nim 95%, więc przestał je różnicować i serwis Vals AI przeniósł go do archiwum. Podobnie ARC-AGI-1, w którym ponad dziesięć modeli ma dokładnie 98,5%.
- **Liczy się też cena.** W indeksie Artificial Analysis wykonanie jednego zadania kosztowało średnio 26,54 USD dla Claude Fable 5.2 i 1,01 USD dla GPT-6.2 Sol, który ma 57 punktów zamiast 65.
- **Wyniki producentów to nie to samo co niezależne pomiary.** Zawsze sprawdzaj, kto mierzył.

![zrzut ekranu rankingu ARC-AGI-3 z arcprize.org: wykres punktowy wyniku w procentach względem kosztu w dolarach dla modeli GPT-6.2 Astra, Claude Fable 5.2, GPT-6.2 Sol, Gemini 4 Argon i innych](/images/blog/images/20/arc-agi-3-leaderboard-screenshot.jpg "full")
________________________________________

### 🗂️ Zestawienie dostawców
Na koniec wszyscy dostawcy tekstowych modeli z tego wpisu w jednej tabeli: flagowy model, rodzaj wag, cena API i wynik w indeksie Artificial Analysis.

![mapa dostawców modeli AI w trzech kolumnach: USA (Anthropic, OpenAI, Google, Meta, xAI, Microsoft i Amazon), Europa (Mistral AI, Black Forest Labs) i Chiny (DeepSeek, Alibaba, Moonshot AI, MiniMax, Z.ai), a pośrodku ramki modele lokalne i modele decyzyjne - wizualizacja poglądowa](/images/blog/images/20/ai-providers-map.jpg "full")

![tabela zbiorcza: dwunastu dostawców (Anthropic, OpenAI, Google, Meta, xAI, Amazon, Mistral AI, Moonshot AI, MiniMax, Alibaba, Z.ai, DeepSeek) z krajem, flagowym modelem, rodzajem wag, ceną API za milion tokenów i wynikiem w Artificial Analysis Intelligence Index - zestawienie poglądowe, stan na 14 grudnia 2026 r.](/images/blog/images/20/ai-providers-summary-table.jpg "full invert")

**Od czego zacząć?** Jeśli dopiero poznajesz AI, wystarczy darmowy plan w jednej z aplikacji: Claude, ChatGPT albo Gemini. Do pracy z poufnymi danymi rozważ model lokalny, pamiętając o jego ograniczeniach. A jeśli budujesz automatyzację, w której liczą się tysiące prostych decyzji, przyjrzyj się modelom decyzyjnym.
________________________________________

### Podsumowanie 🎯
- **Wielka trójka** (Anthropic, OpenAI, Google) ma podobną drabinkę modeli: od najmocniejszego za 4-8 USD za milion tokenów wejścia po mały za 0,10-0,30 USD.
- **Modele chińskie** (DeepSeek, Qwen, Kimi, MiniMax, GLM) są tańsze i często mają otwarte wagi, ale trzeba sprawdzić, gdzie trafiają dane i na jakiej licencji jest model.
- **Model lokalny** daje prywatność i pracę bez internetu, ale wymaga dużo pamięci i jest wyraźnie słabszy od czołówki.
- **Modele decyzyjne** (Jev, Decisions API) nie piszą tekstu, tylko szybko i tanio wybierają jedną z opcji i podają pewność odpowiedzi.
- **Rankingi** mierzą różne rzeczy i mają różnych liderów, więc model najlepiej dobierać do zadania i budżetu.

Kolejna część poradnika już wkrótce.
________________________________________

### 📚 Źródła
- Anthropic: [przegląd modeli](https://platform.claude.com/docs/en/about-claude/models/overview), [cennik API](https://platform.claude.com/docs/en/about-claude/pricing), [plany aplikacji](https://claude.com/pricing), [Claude Fable i Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2).
- OpenAI: [modele](https://developers.openai.com/api/docs/models), [cennik API](https://developers.openai.com/api/docs/pricing), [cennik ChatGPT w Polsce](https://chatgpt.com/pl-PL/pricing/), [ChatGPT Pro](https://help.openai.com/en/articles/9793128-what-is-chatgpt-pro), [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/), [wyłączenie Sora 2](https://developers.openai.com/api/docs/guides/video-generation), [Decisions API](https://openai.com/index/decisions-api/).
- Google: [modele Gemini](https://aistudio.google.com/docs/models), [cennik API](https://aistudio.google.com/docs/pricing), [subskrypcje Gemini w Polsce](https://gemini.google/subscriptions/), [Gemma](https://deepmind.google/models/gemma/).
- Pozostali: [Meta Model API](https://dev.meta.ai/docs/pricing-rate-limits.md), [Muse Ember 1.1](https://research.meta.ai/blog/muse-ember-1-1) i [Muse Spark Open](https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B), [Grok](https://docs.grok.com/docs/models), [Mistral Large 4](https://mistral.ai/news/mistral-large-4/), [Microsoft MAI](https://microsoft.ai/news/microsoft-ignite-2026/), [Amazon Ergo](https://www.aboutamazon.com/news/aws/amazon-ergo), [FLUX](https://docs.bfl.ml/release-notes).
- Modele chińskie: [cennik DeepSeek](https://api-docs.deepseek.com/quick_start/pricing), [polityka prywatności DeepSeek](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html), [decyzja włoskiego Garante](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10097450), [cennik Qwen](https://www.alibabacloud.com/help/en/model-studio/model-pricing) i [regiony Alibaba Cloud](https://www.alibabacloud.com/help/en/model-studio/regions/), [Qwen4-35B](https://huggingface.co/Qwen/Qwen4-35B-A3B), [cennik API Kimi](https://platform.kimi.ai/docs/pricing/chat), [plany aplikacji Kimi](https://www.kimi.ai/help/membership/membership-overview) i [licencja Kimi K3.1 Pro](https://huggingface.co/moonshotai/Kimi-K3.1-Pro/blob/main/LICENSE), [cennik MiniMax](https://platform.minimax.io/docs/guides/pricing), [cennik Z.ai](https://docs.z.ai/guides/overview/pricing).
- Modele lokalne: [Ollama - FAQ](https://docs.ollama.com/faq) i [biblioteka modeli](https://ollama.com/library?sort=popular), [LM Studio](https://lmstudio.ai/docs/app), [format GGUF](https://huggingface.co/docs/hub/gguf), [kwantyzacja w llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md), [definicja open weights (OSI)](https://opensource.org/ai/open-weights), poradniki o sprzęcie: [openalternative.co](https://openalternative.co/blog/best-local-llm-tools) i [modelfit.io](https://modelfit.io/blog/how-much-vram-for-llms/).
- Modele decyzyjne: [TypeSafe AI](https://typesafe.ai/), [wpis o Jev i modelach System One](https://typesafe.ai/blog/introducing-system-one-models-and-jev), [dokumentacja Jev](https://docs.typesafe.ai/introduction), [TechCrunch o Decisions API](https://techcrunch.com/2026/10/22/openai-makes-its-jev-competitor-widely-available-as-decision-model-competition-heats-up/), [Artificial Analysis Decision Index](https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index) oraz wyniki [GLiDE v1.3](https://artificialanalysis.ai/decision-models/glide-v1-3) i [SubQ Snap 1.3](https://artificialanalysis.ai/decision-models/subq-snap-1-3).
- Rankingi: [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models) i [modele otwarte](https://artificialanalysis.ai/models/open-source), [Arena](https://arena.ai/leaderboard), [ARC Prize](https://arcprize.org/leaderboard), [GDPval-AA](https://artificialanalysis.ai/evaluations/gdpval-aa), [METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), [SWE-bench Verified w Vals AI](https://www.vals.ai/benchmarks/swebench).
- Zrzuty ekranu pochodzą ze stron dostawców i rankingów (7 grudnia 2026 r.; zrzuty modeli OpenAI i rankingów Artificial Analysis z 14 grudnia 2026 r.); ceny i wyniki sprawdziliśmy ponownie 14 grudnia 2026 r. Tabele zbiorcze i mapa dostawców to wizualizacje poglądowe przygotowane przez Soft-Data.
