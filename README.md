# Strona Piotra Wrotnego, doradcy AI dla firm

Strona `piotrwrotny.pl`. Prowadzi odwiedzającego do bezpłatnej rozmowy, a z niej do audytu firmy albo oceny jednej sprawy. Szkolenie i wdrożenie są możliwe dopiero po sprawdzeniu firmy.

## Podstrony (od 2026-12-27)

| Adres | Po co jest |
|---|---|
| `/` | Historia odwiedzającego (film), prawdziwy przypadek (folder), sytuacje, dlaczego nie zaczynam od szkolenia, skąd to wiadomo, pytania do mnie |
| `/audyt/` | Usługa: plansza pięciu pytań, przebieg, czas, plansza ceny, kiedy audytu nie trzeba |
| `/przykladowa-opinia/` | Co zostaje w firmie: pierwsza strona, trzy etykiety, cały dokument w PDF (przykład fikcyjny) |
| `/branze/oprogramowanie/` | Podstrona dla dostawców oprogramowania, wysyłana linkiem; nie ma jej w menu |
| `/po-audycie/` | Co może się okazać; szkolenie i wdrożenie |
| `/o-mnie/` | Kim jestem, jak pracuję, czego nie robię |
| `/teksty/` | Lista tekstów; teksty są pod `/analizy/…/` |
| `/rozmowa/` | Telefon, e-mail i karta z trzema pytaniami, która otwiera gotową wiadomość w poczcie odwiedzającego |
| `/prywatnosc/` | Co strona robi z danymi |

Dawne adresy (`/konsultacja/`, `/przewodnik/`, `/czego-nie-robie/`, `/materialy/…/`) przekierowuje `public/_redirects`.

## Skąd jest treść

Źródłem prawdy jest baza wiedzy `ekspert-folder-assety`, folder `wiedza/komunikacja/strona/`. Najpierw popraw tekst tam, potem w `src/content/site.js`. Wzór opinii (`public/przykladowa-opinia.pdf` i obraz pierwszej strony) też powstaje w bazie wiedzy.

Zdania, które czekają na zgodę (prowizje, etat, „nie kontrola pracowników”), włącza obiekt `consent` na początku `src/content/site.js`. Wyłączone nie trafiają na stronę.

## Kod

- `src/content/site.js`: cała treść; `articles.js` i `glossary.js`: teksty i słownik na marginesie.
- `src/ui.jsx`: wspólne części (`PageHead`, `Section`, `Rows`, `Cells`, `Panels`, `Sources`, `Closing`, znaki ołówka).
- `src/Home.jsx`: strona główna z historią; `src/scenes.js`: sceny sterowane przewijaniem; `src/film.js`, `src/film-phone.js`, `src/film-kit.js`: rysowany film.
- `src/App.jsx`: podstrony, nagłówek, stopka, metadane i routing.
- `src/styles.css`: tokeny na początku, części podstron na końcu. Wygląd opisuje `docs/standard-wizualny.md`.
- `AGENTS.md`: wiążące zasady treści i decyzje. `docs/launch-readiness.md`: co zostało do zrobienia.

## Uruchomienie

Node.js 20 lub nowszy. `npm ci`, potem `npm run dev` (Vite) albo `npm run build`, który tworzy gotowe dokumenty HTML wszystkich stron w `dist/client`. `npm test` sprawdza worker. Treść jest czytelna bez JavaScriptu.

## Cloudflare

Worker (`worker/index.js`) serwuje statyczne pliki z `dist/client` przez binding `ASSETS`; konfiguracja w `wrangler.jsonc`, nagłówki cache w `public/_headers` (`noindex` ma tylko adres `workers.dev`), mapa strony powstaje w `scripts/prerender.mjs`. Nieznana trasa HTML dostaje dokument strony głównej, a aplikacja pokazuje „Nie znaleziono strony”.

- `npm run preview`: build i lokalny podgląd przez `wrangler dev` (http://127.0.0.1:8787).
- `npm run deploy:check`: build i `wrangler deploy --dry-run`, bez publikacji.
- `npm run deploy`: build i publikacja. Wymaga wcześniejszego `npx wrangler login`. Skrypt `scripts/check-deploy-branch.mjs` przerywa wdrożenie, jeśli nie jesteś na `deploy/cloudflare`, masz niezacommitowane zmiany albo gałąź różni się od origin.

### Gałęzie i wdrożenie

Zmiany płyną w jedną stronę, wyłącznie fast-forward:

`dev` (bieżąca praca) → `main` (sprawdzony stan: build i testy przechodzą) → `deploy/cloudflare` (dokładnie to, co jest na produkcji).

Produkcja jest wdrażana **tylko z `deploy/cloudflare`**. Wydanie: `git switch deploy/cloudflare && git merge --ff-only main && git push origin deploy/cloudflare`, a następnie wdrożenie: automatycznie przez Cloudflare Workers Builds, jeśli jest podłączone do tej gałęzi, albo ręcznie przez `npm run deploy`.

Strona jest publikowana pod `piotrwrotny.pl` i `www.piotrwrotny.pl` (Custom Domain w `wrangler.jsonc`) oraz pod adresem `*.workers.dev`; wyszukiwarki widzą tylko `piotrwrotny.pl`. Formularz niczego nie wysyła: otwiera wiadomość w poczcie odwiedzającego. Sekrety nie trafiają do repo.
