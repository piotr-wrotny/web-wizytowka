# Standard wizualny strony

Stan na 2026-12-27 (nowy podział na podstrony, usługą jest audyt). Dokument opisuje kierunek zaakceptowany przez założyciela 2026-11-10, w postaci wdrożonej w `src/styles.css`, `src/ui.jsx`, `src/Home.jsx` i `src/App.jsx`. Od 2026-12-27 przekaz stoi nad wyglądem: wygląd ma go wspierać, a nie budować własny. Gdy kod i dokument się rozjadą, rozstrzyga decyzja założyciela; dokument trzeba wtedy poprawić razem z kodem.

Zasady treści (co wolno napisać, co jest DRAFT, czego nie wymyślać) są w `AGENTS.md`. Ten dokument dotyczy wyłącznie wyglądu i zachowania.

---

## 1. Idea

Strona jest złożona jak **sprawdzony dokument**: papier, tusz i ołówek recenzenta. Wszystko, co widać, powinno dać się opisać jednym z tych trzech materiałów.

- **Papier** to tło i kartki leżące na biurku.
- **Tusz** to tekst, linie podziału i ciemne sekcje.
- **Ołówek** to jedyny motyw graficzny: niebieski potwierdza i niesie ofertę, czerwony poprawia, zatrzymuje i oznacza braki.

**Jedna rzecz na ekran, czytana z góry na dół** (decyzja założyciela 2026-11-22). Każdy ekran odpowiada na jedno pytanie odwiedzającego i ma najwyżej jedno działanie. Układ ekranów tego samego rodzaju jest identyczny, bez przeplatania stron lewej i prawej. Zanim dodasz element, nazwij pytanie, na które odpowiada; jeśli odpowiada już na nie coś innego, nie dodawaj go.

Konsekwencje dla każdej nowej rzeczy:

1. Nie dodajemy kolorów, gradientów dekoracyjnych, ikon ilustracyjnych, zdjęć stockowych ani ilustracji. Jeśli czegoś nie da się pokazać typografią, linią albo kartką, prawdopodobnie nie jest potrzebne.
2. Struktura wynika z linii (1 px) i odstępów, nie z ramek, teł i cieni. Cień ma tylko kartka.
3. Ruch to ołówek, który stawia znaki, i kartki kładzione na biurku. Nic nie lata, nie odbija się, nie świeci.
4. Strona jest kompletna bez JavaScriptu i bez ruchu. Ruch tylko opowiada to, co i tak jest na ekranie.

---

## 2. Kolor

Tokeny są na początku `src/styles.css` (`:root`). W kodzie używamy wyłącznie tokenów, nigdy wartości wpisanych na sztywno (wyjątki w p. 2.4).

### 2.1 Paleta

| Token | Wartość | Rola |
|---|---|---|
| `--paper` | `#f0f2ef` | tło strony (papier offsetowy) |
| `--sheet` | `#fcfdfb` | kartka leżąca na biurku, pola formularza |
| `--desk` | `#e2e6e2` | biurko: tło sekcji kontaktu, tło przełączników |
| `--ink` | `#14161a` | tekst, linie mocne, tło sekcji „Czego nie robię” i stopki |
| `--ink-soft` | `#4d5359` | tekst drugorzędny: leady sekcji, opisy, metadane |
| `--line` | `#c6ccc7` | linia podziału między wierszami, krawędź kartki |
| `--line-soft` | `#d9ddd9` | linia wewnątrz kartki, między pozycjami listy |
| `--field-line` | `#767c83` | obramowanie pól formularza (kontrast ≥ 3:1), kropki spisu treści |
| `--blue` | `#2340c8` | ołówek potwierdzający: oferta, linki, przyciski, numery, znaki ✓ |
| `--blue-deep` | `#1a31a3` | hover przycisku |
| `--on-blue` | `#fcfdfb` | tekst na niebieskim |
| `--on-blue-soft` | `#cdd6ff` | tekst drugorzędny na niebieskim |
| `--red` | `#c02a16` (4,65:1 także na tle biurka; na tle tuszu `#ff8a75`) | ołówek poprawiający: skreślenia, błędy, „Stop”, „Do uzupełnienia” |
| `--red-on-ink` | `#ff8a75` | czerwony na ciemnym tle (słowo „Nie” w zasadach) |

### 2.2 Znaczenie koloru

- **Niebieski = potwierdzone, oferta, działanie.** Przyciski, linki, numery etapów, znak ✓, uwagi na marginesie (`Note`), podkreślenia nawigacji, pasek postępu prezentacji.
- **Czerwony = poprawka, granica, brak.** Skreślenie w szkicu, błąd pola, wiersz „Stop” w standardzie, `Pending` („Do uzupełnienia”), słowo „Nie”. Czerwonego nigdy nie używamy do akcentu ani do wezwania do działania.
- Poza papierem, tuszem i dwoma ołówkami **nie ma innych kolorów**. Szarości to wyłącznie tokeny z tabeli.

### 2.3 Motywy (pola koloru)

Motyw podmienia tokeny, a nie poszczególne elementy, dlatego każdy komponent działa w każdym motywie.

| Motyw | Gdzie | Co się zmienia |
|---|---|---|
| `paper` | domyślny | — |
| `desk` | sceny historii, co druga sekcja podstron (`.band.theme-desk`), `/rozmowa/` | `--paper` → `#e2e6e2` |
| `ink` | sceny historii; sekcje o tym, czego nie robię albo nie sprzedaję (`.band.theme-ink`) | tło tusz, tekst papier, niebieski rozjaśniony `#a9b8ff` |
| `blue` | hero (`.theme-blue`), nagłówek nad hero, hero `/audyt/`, ekran zamykający każdą podstronę (`.closing`) | tło `#2340c8`, tekst `#fcfdfb`, „niebieski” staje się biały |

Stopka ma tło `--ink` i tekst `--paper`; linie na nich to `--paper` z 24% krycia.

**Kartka jest zawsze papierem i tuszem**, niezależnie od otaczającego motywu (`.sheet`, `.proof` przywracają tokeny jasne). Dzięki temu teczka w niebieskim hero i karty na ciemnym slajdzie wyglądają jak ten sam papier.

Niebieskie pole to zaproszenie. Podstrona ma najwyżej dwa: pierwszy ekran (`/audyt/`) i ekran zamykający. Strona główna ma trzy: hero, scenę zwrotu i ekran zamykający. Czerwony ołówek nie pisze na niebieskim tle. Uwaga poprzedniego ekranu bywa jednak jeszcze widoczna, gdy tło strony przechodzi na niebieskie: motyw `blue` ustawia wtedy `--red` na jasny odcień `#ffcfc4`, żeby dało się ją doczytać. To nie jest zgoda na czerwone uwagi w niebieskich scenach.

### 2.4 Wyjątki od tokenów

Wartości wpisane na sztywno są dozwolone tylko tam, gdzie element musi wyglądać tak samo niezależnie od motywu: zakładki stosu kartek na ostatnim etapie, `@property` z wartościami początkowymi, style druku i `<noscript>`. Każdy nowy wyjątek wymaga tego samego uzasadnienia.

---

## 3. Typografia

Trzy kroje, wszystkie lokalne w `public/fonts` (licencje OFL obok plików), ładowane z `font-display: swap`. Bez Google Fonts i zewnętrznych CDN.

| Krój | Token | Rola |
|---|---|---|
| **Brygada 1918** (szeryf, 400–700, z kursywą) | `--serif` | głos: wszystkie nagłówki, pytania klientów, tekst analiz, uwagi na marginesie, cytaty, numery |
| **Archivo** (bezszeryf, oś szerokości 62–125%) | `--sans` | interfejs: tekst bazowy, nawigacja, przyciski, etykiety, formularz, metadane |
| **IBM Plex Mono** (400) | `--mono` | wyłącznie surowy tekst maszynowy: szkic do sprawdzenia, instrukcja dla modelu, podgląd opisu z formularza |

Zasady:

- Mono nigdy nie służy do dekoracji, etykiet „technicznych” ani nagłówków. Oznacza: „to jest surowy tekst, a nie zredagowana treść”.
- Kursywa szeryfowa oznacza **głos piszącego na marginesie**: podtytuł hero, uwagi (`Note`), lead artykułu, cytat wyróżniony, druga linia nagłówka hero, słowo „Nie”.
- Etykiety i metadane to Archivo z lekko zwężoną szerokością: `font-stretch: 92–94%`, waga 500–600. Nie używamy wersalików ani rozstrzelenia (`letter-spacing` dodatniego).
- Nagłówki: szeryf, waga 500 (nie bold), ujemny tracking `-.015em` do `-.04em` (im większy stopień, tym ciaśniej), `line-height` 0.92–1.12, `text-wrap: balance`.
- Tekst ciągły: `text-wrap: pretty`, długość wiersza 34–64 znaków (`max-width` w `ch`).
- Liczby w tabelach i metadanych: `font-variant-numeric: tabular-nums`; numery etapów: `lining-nums`.
- **Polska typografia:** funkcja `pl()` w `App.jsx` wiąże jednoliterowe spójniki i przyimki (a, i, o, u, w, z) z następnym słowem. Każdy nowy tekst z `src/content` przechodzi przez `plDeep`/`pl`. (Do 2026-11-22 funkcja wstawiała zwykłą spację i nie działała; poprawione na twardą spację.)

### 3.1 Skala

| Token | Wartość | Użycie |
|---|---|---|
| `--t-display` | `clamp(2.6rem, 6.9vw, 6rem)` | nagłówek hero, ekran zamykający podstron |
| `--t-title` | `clamp(2.2rem, 4.7vw, 4rem)` | tytuł artykułu, tytuły etapów ścieżki, ekran zamykający |
| `--t-h2` | `clamp(1.9rem, 3.2vw, 2.875rem)` | nagłówek sekcji, etap przebiegu |
| `--t-h3` | `clamp(1.375rem, 1.9vw, 1.75rem)` | pytanie klienta, zasady, podtytuł hero |
| `--t-lead` | `clamp(1.125rem, 1.45vw, 1.3125rem)` | lead hero, tekst etapów, bio |
| `--t-body` | `1.0625rem` (17 px) | tekst bazowy, `line-height: 1.6` |
| `--t-small` | `.9375rem` (15 px) | opisy, etykiety pól, nawigacja |
| `--t-meta` | `.8125rem` (13 px) | metadane, pasek kartki, podpisy |

Tekst artykułu: szeryf `1.25rem / 1.62` (na telefonie `1.125rem / 1.6`), inicjał niebieski na 3.9 em.

Największy stopień na stronie ma zawsze jej pierwszy nagłówek; tytuły etapów są o stopień mniejsze, żeby ekrany ścieżki nie konkurowały z hero. Nowych stopni nie dodajemy. Jeśli coś nie pasuje do skali, najpierw sprawdzamy, czy element nie jest w złej roli.

---

## 4. Siatka, odstępy, rytm

- Kontener `.wrap`: maksymalnie **1320 px**, margines boczny `--gutter` = `clamp(20px, 5vw, 72px)` (16 px poniżej 360 px szerokości).
- Siatka **12 kolumn**, odstęp `--gap` = `clamp(20px, 2.4vw, 32px)`. Typowy układ sekcji: nagłówek w kolumnach 1–6, lead w 8–12; treść 1–6 lub 4–11, element boczny 8–12.
- Odstęp pionowy sekcji: `--section` = `clamp(72px, 9vw, 128px)`. Odstęp nagłówek → treść: `clamp(40px, 5vw, 72px)`.
- **Linie zamiast pudełek.** Lista lub tabela zaczyna się linią tuszu (`1px solid var(--ink)`), wiersze dzieli `--line`, pozycje wewnątrz kartki `--line-soft`.
- Zaokrąglenia małe i stałe: kartka 3 px, przycisk i pola 4 px, przełącznik 5 px. Nic okrągłego poza kropkami nawigacji prezentacji.
- Nagłówek strony: 65 px (68 px na telefonie), przyklejony, półprzezroczysty papier z rozmyciem; nad hero przejmuje niebieskie pole.

### 4.1 Punkty przełamania

| Szerokość | Zmiana |
|---|---|
| ≤ 1100 px | węższe kolumny boczne, artykuł 38rem + margines |
| ≤ 900 px | siatki 12-kolumnowe przechodzą w jedną kolumnę; etapy ścieżki nie są przypinane; teczka w hero strony usługi i sterta papierów w hero strony głównej znikają (powtarzają to, co jest tuż pod nimi); sceny nie mają głębi 3D; mapa etapów w dwóch kolumnach; sytuacje jako rozwijane pytania |
| ≤ 767 px | menu rozwijane, przyciski na pełną szerokość, tabele w jednej kolumnie |
| ≤ 359 px | mniejszy margines i znak słowny |

Minimalna szerokość strony: 320 px, bez poziomego przewijania.

---

## 5. Elementy

### 5.1 Znaki ołówka (`Mark`)

Jedyny zestaw grafik własnych: SVG 18×18, kreska `1.7`, zaokrąglone końce, kolor z `currentColor`, rozmiar `1.05em`.

| Znak | Znaczenie |
|---|---|
| `tick` ✓ | sprawdzone, jest w źródle, warunek spełniony; rubryki „Największa szansa” i „Najbliższe kroki” |
| `bar` ⊢ | uwaga na marginesie, poprawka |
| `query` ? | otwarte pytanie, „nie ustalono” |
| `wait` ‖ | poczekaj: rubryka „Odłożyć” |
| `cross` ✕ | nie: rubryka „Nie kupować”, „Czego nie robię”, „Kiedy audytu nie potrzebujesz” |

Nowe znaki muszą być znakami korektorskimi rysowanymi jedną kreską. Ścieżki mają `pathLength="1"`, żeby dało się je „rysować” w animacji.

### 5.2 Ikony interfejsu

Tylko `@phosphor-icons/react`, wariant regular: `ArrowRight`, `ArrowLeft`, `CaretDown`, `Copy`, `Check`, `Phone`, `EnvelopeSimple`. Ikona zawsze towarzyszy tekstowi i ma `aria-hidden`. Ikon nie używamy jako ilustracji sekcji.

### 5.3 Uwagi na marginesie

- `Note`: niebieska kursywa szeryfowa ze znakiem `bar`, max 46 ch. **Jedno zastrzeżenie na kontekst** (sekcję, kartę, stronę).
- Braków nie pokazujemy na stronie. Zdanie, które czeka na zgodę, jest wyłączone w `consent` (`src/content/site.js`).

### 5.4 Kartka (`.sheet`)

Kartka leżąca na biurku: tło `--sheet`, krawędź `--line`, promień 3 px, cień `--shadow-sheet`. To **jedyny element z cieniem** (oraz `.proof`).

- Pasek u góry (`.sheet-bar`): tytuł po lewej w tuszu, licznik lub status po prawej („2 z 5”, „Formularz demonstracyjny”), Archivo `--t-meta`, zwężony.
- Opcjonalna stopka (`.sheet-foot`) w tym samym stylu.
- Wewnątrz: wiersze `dt/dd` lub listy oddzielone `--line-soft`.
- Kartką są: papiery z rynku, płaskie kartki scen historii, etykiety źródeł (`.sources`), werdykt (`.verdict`), plansza ceny (`.price-sheet`), przykłady szkoleń, karta z trzema pytaniami, rozwijane menu na telefonie.
- Kartka nie jest „kafelkiem” do układania w siatce. Nie stawiamy obok siebie rzędu równych kartek (jedyny wyjątek: audyt i ocena jednej sprawy, bo mają być porównane). Kartki leżą pojedynczo albo w **stosie** (teczka: każda kolejna przesunięta o 48 px w dół, widać paski poprzednich).


### 5.5 Sekcja, listy i wiersze zamiast kafelków

Każda sekcja podstrony (`Section`) ma ten sam układ: nagłówek w kolumnach 1–4, treść w 6–12, na telefonie jedno pod drugim. Wariant `part-wide` ma treść na całą szerokość.

- `Rows`: wiersze rozdzielone liniami, nagłówek i zdanie. Z numerem, gdy kolejność albo liczba coś znaczy; ze znakiem ołówka, gdy znak coś mówi.
- `Cells`: krótkie fakty w dwóch kolumnach, z linią tuszu u góry.
- `.says`: sytuacje słowami odwiedzającego, kursywą szeryfową, trzy kolumny.
- `Sources`: ustalenia z etykietą pochodzenia: „Sprawdzone w dokumencie” (niebieska, ✓), „Wiem z rozmowy” (tusz, ⊢), „Nie ustalono” (czerwona, przerywana, ?). Kształt i słowo niosą znaczenie także bez koloru.

- `Panels`: plansza produktu. Pytania obok siebie w jednej cienkiej ramie: numer, mały rysunek izometryczny (`public/uslugi/`), pytanie, jedno zdanie. Pod nimi pas załączników. Na tablecie trzy i dwa pola, na telefonie jedno pod drugim.
- `PriceBoard`: plansza ceny. Jedna duża kwota na kartce, pod nią droga płatności w czterech polach i trzy fakty. Druga, mniejsza kwota ma osobną kartkę niżej, żeby nikt nie wziął jej za cenę audytu.

### 5.6 Przyciski i linki

- **Przycisk** (`.btn`): niebieskie tło, biały tekst Archivo 500, min. 56 px wysokości (kompaktowy 52 px), promień 4 px, strzałka w prawo. Hover: `--blue-deep` i strzałka przesuwa się o 5 px. Na telefonie na pełną szerokość. **Jeden przycisk na kontekst**; drugie działanie to link.
- Na niebieskim polu przycisk odwraca się: białe tło, niebieski tekst.
- **Link tekstowy** (`.link`): niebieski, 500, podkreślenie 1 px, które na hover pogrubia się do 2 px; opcjonalna strzałka przesuwa się o 4 px. Min. 44 px wysokości celu.
- Powrót: `.back-link` ze strzałką w lewo.

### 5.7 Wezwania do działania

Jedno działanie na całej stronie, zawsze tymi samymi słowami: **„Umów bezpłatną rozmowę”** (`Talk`), do `/rozmowa/`. Stoi w hero, na niebieskim ekranie zamykającym (`Closing`) i pod zespołem w filmie (na zielono). Inne przejścia są linkami tekstowymi. Wyjątek: na `/przykladowa-opinia/` przycisk otwiera PDF, na `/rozmowa/` otwiera wiadomość.

### 5.9 Formularz

Jest jeden: **karta z trzema pytaniami** na `/rozmowa/`. Mówi wprost, że niczego nie wysyła, i mówi to przed przyciskiem. Podpowiedzi, błąd i to zdanie mają `--t-small`, a nazwa karty `--t-body`: to treść, nie metadane.

- **Pole to linia do pisania**: bez ramki, sama dolna krawędź `--field-line`, hover: tusz, fokus: niebieska i pogrubiona do 2 px, błąd: czerwona. Min. 44 px.
- Pytanie jest etykietą w kursywie szeryfowej (`.card-q`). Otwarte ma znak `query` w `--ink-soft`; po odpowiedzi rysuje się niebieski ✓. Wystarczy odpowiedź na jedno.
- Przycisk otwiera gotową wiadomość w programie pocztowym odwiedzającego. Pod spodem pojawia się jej treść z przyciskiem kopiowania, bo nie każdy ma program pocztowy. Wiadomość dłuższa niż ok. 1900 znaków adresu jest tylko do skopiowania.
- Obok, przed kartą, stoją telefon i e-mail.

### 5.10 Tabele danych

Linia tuszu u góry, wiersze `--line`, liczby wyrównane do prawej i tabularne, ostatni wiersz (suma) pogrubiony z linią tuszu. Podpis pod tabelą w `--t-meta`.

Zasada ogólna dla interakcji: **efekt ma być odpowiedzią na działanie czytelnika i ma pokazywać, co się zmieniło.** Element, który tylko się rusza, nie wchodzi.

---

## 6. Strony i ich prezencja

- **Strona główna.** Hero (niebieski) → rynek (biurko) → lodówka (tusz) → zwrot (niebieski) → „Najpierw słucham.” (papier) → „Potem mówię wprost, na piśmie.” (biurko) → poprawione zaproszenie na szkolenie (papier) → historia z folderem (tusz) → sytuacje (biurko) → dlaczego nie zaczynam od szkolenia (tusz) → skąd to wiadomo (papier) → pytania do mnie (biurko) → o mnie → ekran zamykający (niebieski) → stopka.
- **Papier z rynku (`.paper`).** Kartka z paskiem (rodzaj papieru, etykieta „Przykład”) i jednym zdaniem obietnicy. Obietnica jest złożona głośno: Archivo 700, szerokość 110%, interlinia 1,3. To jedyne miejsce, w którym bezszeryf krzyczy; głos doradcy pozostaje szeryfową kursywą ołówka. Papiery są ilustracją i zawsze mają etykietę oraz uwagę „Papiery przykładowe”.
- **Podstrony** zaczynają się od `PageHead`: tytuł w `--t-title` i jedno zdanie. `/audyt/` ma pierwszy ekran niebieski, na pełną wysokość, z ceną pod linią (każda z dwóch cen w osobnym wierszu). Wybór zakresu (`#rozmiar`) stoi zaraz po sześciu pytaniach, przed przebiegiem i czasem, a pod nim link tekstowy do rozmowy. `/przykladowa-opinia/` pokazuje obok prawdziwą pierwszą stronę dokumentu, lekko obróconą; na telefonie nie da się jej przeczytać, więc strona i przycisk PDF stoją dopiero pod czytelnym werdyktem. `/o-mnie/` pokazuje portret, a do 1180 px, gdzie nagłówek strony nie mieści roli, także rolę pod tytułem. Dalej idą sekcje na przemian na papierze i biurku, jedna sekcja na tuszu i ekran zamykający.
- **Film, drobny ruch od 2026-12-04.** Przy otwarciu lodówki obraz drga przez chwilę (kamera ±9 px) i od lodówki rozchodzi się cienki pierścień w kolorze jej światła. Każda postać ma pod stopami cień ołówkiem (kreskowanie tuszem, krycie 0,3). Postacie mrugają, każda we własnym rytmie (co ok. 3 s), a zespół wchodzi każdy swoim krokiem. To ruch z zegara, bramkowany stanem sceny, jak pozostały ruch tła.
- **„O mnie” (strona główna), od 2026-12-04: najpierw osoba.** Po lewej (kolumny 1–5) portret: od 2026-12-06 samo zdjęcie, całe, w proporcjach 4:5, bez kartki, paska i cienia, z promieniem 3 px (kartką z paskiem jest już tylko brakujący portret, w kolumnach 1–4); obraz ma `height:auto`, inaczej atrybut wysokości obrazka wygrywa z proporcją i ze zdjęcia zostaje wysoki wycinek twarzy; po prawej (kolumny 7–12) nazwisko jako nagłówek sekcji w `--t-title`, pod nim rola kursywą szeryfową w `--t-h3` miękkim tuszem, dwa akapity i link „Więcej o mnie”. Dopóki portretu nie ma (`site.portrait`), kartka jest zakreskowana i niesie czerwoną uwagę „Do uzupełnienia: portret.”; na ekranie ≤ 900 px pusta kartka jest niska (16:9). **Na telefonie (≤ 767 px), od 2026-12-06, zdjęcie jest wizytówką, nie zdjęciem w ramce** (`.about-card`): biegnie od krawędzi do krawędzi i od góry sekcji, wypełnia dokładnie ekran pod nagłówkiem (`100svh − --header-h`, nie mniej niż 30 rem i nie więcej niż 62,5 rem), przycięte po bokach do twarzy i zaczepione od góry, tak żeby włosy u góry i nazwisko u dołu były widoczne razem (założyciel, 2026-12-06: wyższe niż ekran dawało czoło bez włosów nad nazwiskiem); nie wracać do 4:5 na telefonie; nazwisko (`clamp(2.5rem,11vw,3.25rem)`, `#fcfdfb`) i rola (`#d9ddd9`) stoją na jego dolnej części, na przyciemnieniu tuszem (gradient od dołu, 58% wysokości zdjęcia); akapity i kompetencje idą pod zdjęciem w zwykłej kolumnie. Portret to jedyne zdjęcie na stronie i wyjątek od zasady „bez zdjęć” z p. 1: zdjęcie założyciela, nigdy stockowe.
- **Teksty** — kolumna do czytania (43 rem) w szeryfie, obok margines z pojęciami ze słownika (przyklejony), na górze trzy tezy. Ten sam układ ma `/prywatnosc/`.
- **Stopka** zawiera telefon, e-mail, kolofon z nazwami krojów i link „Włącz animacje”.

---

## 7. Ruch

Jeden język: **ołówek stawia znaki, kartki są kładzione na biurku, tusz wypełnia formy.** Jedyny autorski moment to sekwencja otwarcia; wszystko po niej odpowiada na przewijanie (sceny etapów) albo na działanie czytelnika (odhaczenia, kartki komentarzy, znak przy pytaniu). Nie dodajemy wejść „pojaw się przy przewinięciu” do zwykłych sekcji.

### 7.1 Bramka

- Ruch działa tylko pod klasą `html.js-motion`, ustawianą przed pierwszym malowaniem w `index.html`.
- Klasy nie ma przy `prefers-reduced-motion: reduce`, chyba że odwiedzający sam włączy animacje (link w stopce albo `?motion`, zapamiętywane w `localStorage`). `?nomotion` wyłącza ruch i kasuje wybór.
- Każdy stan „przed animacją” musi być zapisany tak, żeby bez klasy element był w stanie końcowym. Wzorzec: `var(--sp, 1)`, czyli brak zmiennej oznacza scenę ukończoną.
- Druk ustawia wszystkie sceny jako ukończone.

### 7.2 Krzywe i czasy

- Krzywa główna `--ease` = `cubic-bezier(.16, 1, .3, 1)` (szybki start, długie wyhamowanie). Do zmian koloru i krycia: `ease`.
- Mikrointerakcje (hover, kolor): 0.2 s. Przesunięcia strzałek, podkreślenia: 0.35–0.45 s. Wejścia: 0.7–1.1 s. Zmiana motywu całej strony: 0.9 s.
- Opóźnienia kaskadowe liczymy ze zmiennej `--i` (indeks elementu): 0.06–0.13 s na krok.
- Bez sprężyn, odbić, obrotów 3D, paralaksy tła, rozmycia w ruchu i efektów cząsteczkowych.

### 7.3 Słownik ruchów (`@keyframes`)

| Nazwa | Ruch | Gdzie |
|---|---|---|
| `rise` | linia tekstu wyjeżdża spod maski | nagłówek hero, wstęp prezentacji |
| `settle` | wyjście z przezroczystości z 16 px w górę | tekst pod nagłówkiem, mapa etapów w hero |
| `lay` | kartka opada z −44 px i obrotu −2.5° | teczka w hero strony usługi |
| `drop`, `drop-deep` | papier spada na biurko; na szerokim ekranie z głębi (620 px przed kartką, obrót w osi X) | sterta w hero strony głównej |
| `pile-away` | sterta odchyla się i oddala razem z przewijaniem pierwszego ekranu (tylko z `animation-timeline`) | hero strony głównej |
| `draw` | kreska znaku rysuje się (`stroke-dashoffset`) | znaki ✓ i ⊢ |
| `strike` | czerwone skreślenie przeciąga się w poprzek | szkic w `Proof` |
| `rule` | linia tuszu rysuje się od lewej | mapa etapów w hero |
| `appear` | samo krycie | panel sytuacji, uwagi |
| `mail-lift` | kartka unosi się o 10 px z obrotem −0.5° i wraca | list przewodnika, po sprawdzeniu adresu |

### 7.4 Sceny sterowane przewijaniem

- **Słowa rozświetlane przewijaniem** (`Words`): w scenach historii słowa zdania przechodzą z krycia 0.22 do 1.
- **Sceny historii** (strona główna, ten sam mechanizm `useScenes`; ≥ 901 px i ≥ 560 px wysokości: każda scena przypięta na 200 vh). Tytuł, podkreślenie, zdanie i uwaga idą kolejno: tytuł wyjeżdża (`--t`), rysuje się podkreślenie (`--u`), zdanie jest czytane słowo po słowie (`--w`), na końcu wchodzi uwaga albo link (`--v`). Własny ruch scen: pytania czerwonym ołówkiem dopisują się do papierów po kolei (`--q`), skreślenia planu rysują się od lewej, wiersze slajdu ze spotkania wchodzą po kolei, odhaczenia rekomendacji rysują się wiersz po wierszu.
- **Głębia (CSS 3D, tylko szeroki ekran).** Biurko leży w perspektywie (1600–1700 px). Zmienna `--cam` (0→1) to kamera: przy 0 patrzy wzdłuż biurka (kartka odchylona o 60°, 380 px w głąb), przy 1 patrzy prosto na kartkę. Połowa ruchu kamery dzieje się po przypięciu sceny; ołówek zaczyna pracę, gdy kartka jest już czytelna. Papiery z rynku unoszą się na różnych wysokościach i osiadają, karta pierwszej rozmowy leży grzbietem do góry i jest odwracana (`--flip`), pod opinią leżą głębiej dwie wcześniejsze kartki. Kartki to prawdziwy tekst na płaszczyznach CSS: bez canvasu i WebGL, bez nowych zależności. Element z `preserve-3d` nie dostaje `opacity`; przenikanie robią liście.
- **Film (strona główna, `src/film.js`).** Rysunek 2D ołówkiem na papierze: jeden SVG przyklejony za tekstem pierwszych ekranów, sterowany jedną osią czasu `T` (numer sekcji, której górna krawędź minęła górę ekranu, plus ułamek jej przewinięcia). Kształty szkicuje rough.js: każdy to wycinanka z papieru (`#fcfdfb`) z konturem tuszem i kreskowaniem ołówkiem zamiast wypełnień; garnitur i rama łóżka są kreskowane gęsto, kołdra niebiesko. Od 2026-12-27 każdy kształt jest narysowany raz, jedną pewną kreską o stałej grubości (rough.js: `roughness` 0,5, `bowing` 0,7, bez podwójnego obrysu, kreskowanie równe) i kreska stoi w miejscu; wcześniej kształt był rysowany dwa razy i oba rysunki zmieniały się co ok. 0,2 s. Ruch prowadzi jedna oś czasu GSAP przewijana razem ze stroną (z krótkim opóźnieniem); ruch tła (drżenie lodówki, kołysanie dymków, „z” nad śpiącym) idzie z zegara. Paleta strony: papierowa biel, tusz, niebieski krawat i kołdra, czerwień tylko dla lodówki i krzyku „AI!”. Wycinanki są czytelne na każdym motywie (niebieskim, biurku, tuszu), bo niosą własny papier; tło rysunku jest przezroczyste, więc motyw strony przechodzi pod sceną. Rysunek trzyma się prawych 60% ekranu. Bez WebGL. Film ma cztery akty: dobry świat (sen pod kołdrą, księżyc w oknie), trudność (papiery, cisza, coraz wolniejsze podejście do lodówki z najazdem kamery, stuknięcie, wybuch „AI!”), rozwiązanie (bez mebli i, od 2026-11-28, bez papierów: gdy krzyk cichnie, papiery znikają, sypialnia odjeżdża, bohater zostaje sam w ciszy i dopiero wtedy mówi „Muszę to uporządkować.”; potem dzwoni do doradcy, który w okrągłym wycięciu zadaje trzy pytania pierwszej rozmowy, każda odpowiedź dostaje ptaszek; potem jedna scena spotkania w firmie: rozmowa się kończy, zespół wchodzi, doradca w niebieskim pyta i słucha z notatnikiem w ręce, każdy odpowiada w dymku, a na kartce z notesu pojawia się, co trzeba sprawdzić; notatki stają się opinią, którą doradca wręcza i odchodzi) i lepszy świat (opinia otwiera się na werdykcie, dostaje zieloną pieczęć i zamyka się w książkę „Opinia po audycie”; bohater stoi na środku z książką w ręce, zespół świętuje wokół niego, w oknie dzień, kamera najeżdża na bohatera). Otwarte dokumenty stają nad głowami postaci i ich nie zasłaniają. Sceny grają na pierwszym planie. Ekran spotkania jest zwykłą sceną historii przypiętą na 420 vh: każdy dymek stoi około jednej trzeciej ekranu, a link do `/audyt/` wchodzi dopiero po wręczeniu książki. Od 2026-12-27: małych papierów jest 22, lecą pod wszystkim innym (nigdy na twarzy, dymku ani tekście), w scenie rynku poziomo i torami, w burzy luźniej (własna wysokość, wielkość i pochylenie), bez koziołkowania, a cztery papiery do czytania leżą w równej siatce z czytelnym rodzajem papieru w pasku; przy podejściu do lodówki kamera najeżdża tylko lekko (skala ok. 1), więc łóżko, okno, bohater i lodówka są całe w kadrze przez cały czas od rynku do końca burzy; pytania rozmowy telefonicznej stoją nad kółkiem doradcy, telefon jest przy uchu; notes rośnie w książkę w rękach doradcy; opinia otwiera się grupą „Największa szansa” (cztery grupy z pięciu), a kamera się wtedy cofa, żeby arkusz dało się czytać i nie dotykał postaci; trzecia osoba z zespołu obchodzi bohatera z tyłu. Małe papiery rynku należą tylko do kłopotu: płyną przez ekran do końca burzy i potem ich nie ma (decyzja założyciela 2026-11-28; wcześniej wisiały nad bohaterem jako czerwona chmura). Scena lodówki ma 360 vh, zakończenie 420 vh (plan z pieczęcią stoi ponad pół ekranu, zanim się zamknie); film kończy się z ostatnim ekranem historii i odjeżdża razem z nim. **Zieleń (`--green: #1f7a4d`) jest jedynym wyjątkiem od reguły dwóch ołówków** i występuje tylko tutaj: pieczęć na opinii, przycisk „Umów bezpłatną rozmowę” pod zespołem (tylko gdy gra film), zielone zalanie ekranu prowadzące do kontaktu i `/rozmowa/` otwarta tą drogą (zielone tło, bohater z książką na karcie). Pól formularza zieleń nie oznacza.
- **Film na telefonie (od 2026-12-05, `src/film-phone.js`).** Na ekranach do 900 px historia nie jest jednym przypiętym filmem, tylko pięcioma pionowymi kadrami (4:5, sen 6:5) rysowanymi tym samym zestawem co desktop (`src/film-kit.js`: ta sama wycinanka i ta sama jedna, spokojna kreska; do 2026-12-27 kreska była podwójna i „drgała” co ok. 0,24 s). Kadry: sen (w hero, pod przyciskiem), lodówka z wybuchem (kadr nad tekstem, tytuł ekranu odsłania się dopiero z wybuchem), „Muszę to uporządkować.” i telefon z trzema pytaniami, spotkanie, na którym doradca słucha (dymki, kartka z notesu, opinia, doradca wychodzi), koniec (opinia z pieczęcią w czterech grupach, dlatego ten kadr ma proporcje 600:860, potem zespół z książką). Każdy kadr buduje się przy zbliżeniu, gra raz z zegara, gdy jest w 60% widoczny, pauzuje poniżej 30% i zostaje na ostatniej klatce; nic nie jest przypinane, wysokość w `svh`. Gdy kadr jest na ekranie, płaska kartka tego ekranu jest ukryta wizualnie (zostaje dla czytników). Papiery rynku zostają płaskimi kartkami. Zielony przycisk wchodzi pod kadr końca dopiero po jego zagraniu. Tekst w kadrach ma na telefonie ok. 13–17 px. Bez JS, przy ograniczonym ruchu i na telefonie poziomo strona jest płaska jak dotąd.
- **Zatrzymanie sceny.** Scena historii ma 240 vh: wszystkie jej animacje kończą się przy ok. 80% postępu, a gotowy ekran stoi jeszcze prawie pół ekranu przewijania. Scena nieprzypięta jest gotowa, gdy jej górna krawędź jest jeszcze ćwierć ekranu poniżej góry.
- **Link do przypiętej sceny** (adres z kotwicą) przewija do końca sceny, czyli do miejsca, w którym kartka jest już wypełniona.
- **Nagłówek**: przy przewijaniu dostaje dolną linię (`animation-timeline: scroll()`, jeśli przeglądarka wspiera).
- Przejścia między stronami: `@view-transition` (tylko bez preferencji ograniczenia ruchu).

### 7.5 Hover

Podkreślenie dorysowuje się od lewej, strzałka przesuwa się o 4–8 px, tytuł analizy zmienia kolor na niebieski, a strzałka obraca się o −45°. Nic nie powiększa się i nie podskakuje.

---

## 8. Dostępność (warunki konieczne)

- Strona w pełni czytelna bez JS (prerender) i z `prefers-reduced-motion`.
- Cel kliknięcia min. 44 px.
- Focus: niebieski kontur 2 px z odstępem 3 px (biały na niebieskim i ciemnym tle).
- Link „Przejdź do treści” i `aria-current` w nawigacji.
- Elementy dekoracyjne (sterta papierów w hero, film, znaki) mają `aria-hidden`; ta sama treść jest dostępna w tekście.
- Kontrast tekstu co najmniej WCAG AA; obramowanie pól co najmniej 3:1.

---

## 9. Lista kontrolna dla nowego elementu

1. Czy da się go opisać jako papier, tusz albo ołówek? Jeśli nie, przemyśl go od nowa.
2. Czy używa wyłącznie tokenów koloru, skali i odstępów?
3. Czy kolor coś znaczy (niebieski = potwierdzone/działanie, czerwony = poprawka/brak)?
4. Czy struktura opiera się na liniach i odstępach, a nie na tłach i cieniach?
5. Czy działa w motywach `blue` i `ink` (jeśli może się tam znaleźć)?
6. Czy bez JS i bez ruchu jest w stanie końcowym?
7. Czy ma jedno zastrzeżenie na kontekst i co najwyżej jedno działanie? Na jakie pytanie odwiedzającego odpowiada i czy nic innego już na nie nie odpowiada?
8. Czy wygląda dobrze przy 320, 390, 900, 1280 i 1440 px?
