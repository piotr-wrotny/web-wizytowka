import { industryPages } from './industries.js';

// Public content. The source of truth is the knowledge base (wiedza/komunikacja/strona/*.md in ekspert-folder-assety);
// this file holds the published copy. Change the text there first, then here.
// Founder, 2026-12-27: the site leads to an audit (or the assessment of one matter); trainings and implementations only follow
// from it. The service is "Audyt AI z pisemną opinią"; the prices are public.

/* Sentences that wait for the founder's (or a client's) word. Nothing here is rendered until it is switched on, so what is seen
   on the preview is exactly what goes live. */
export const consent = {
  story: true,       // given in writing, for exactly this text and without the name (founder, 2026-12-28); new words need a new consent
  commission: false, // "Nie biorę prowizji od dostawców."
  employment: false, // "Pracuję na etacie, a doradztwo prowadzę osobno."
  control: false,    // "To rozmowy o pracy, nie kontrola pracowników."
};

const TALK = 'Umów bezpłatną rozmowę';

export const site = {
  name: 'Piotr Wrotny',
  descriptor: 'Doradca AI dla firm',
  portrait: '/portret.webp',
  // The address is temporary (founder, 2026-12-15); when the one in the domain exists, this is the only place to change.
  email: 'piotr-wrotny-kontakt@proton.me',
  phone: '+48 785 418 915',
  talk: { label: TALK, href: '/rozmowa/' },
  nav: [
    { label: 'Audyt', href: '/audyt/' },
    { label: 'Przykładowa opinia', href: '/przykladowa-opinia/' },
    { label: 'Po audycie', href: '/po-audycie/' },
    { label: 'O mnie', href: '/o-mnie/' },
    { label: 'Teksty', href: '/teksty/' },
    { label: 'Rozmowa', href: '/rozmowa/' },
  ],

  // ------------------------------------------------------------------ Home
  // The story (founder, 2026-11-23 to 2026-12-09) stays; from the turn on it now leads to an audit: he listens, then says it
  // plainly in writing (2026-12-27).
  story: {
    hero: {
      lines: ['Na co klienci czekają', 'u Ciebie najdłużej?'],
      lead: 'Sprawdzę na pracy Twojej firmy, czy AI to odblokuje. Dostaniesz to na piśmie. Także wtedy, gdy odpowiedź brzmi: nie kupuj.',
      who: 'Piotr Wrotny, doradca AI dla firm. Nie sprzedaję licencji ani platform.',
    },
    paperLabel: 'Przykład',
    papersNote: 'Papiery przykładowe. Nie cytują żadnej oferty, firmy ani wydarzenia.',
    papers: [
      { kind: 'Oferta dostawcy', claim: 'Asystent AI dla Twojej firmy. Oszczędność czasu już w pierwszym miesiącu.', query: 'zmierzona na czym?' },
      { kind: 'Newsletter', claim: 'Dziesięć narzędzi AI, które musisz znać w tym tygodniu.', query: 'do jakiego zadania?' },
      { kind: 'Zaproszenie', claim: 'AI w jeden dzień. Szkolenie z certyfikatem dla całego zespołu.', query: 'od jakiego poziomu?' },
      { kind: 'Notatka z zespołu', claim: 'Marketing korzysta z jednego narzędzia, sprzedaż z innego, księgowość z żadnego.', query: 'kto ustala zasady?' },
    ],
    chaos: {
      title: 'Rynek nie pomaga wybrać.',
      text: 'Każda oferta obiecuje oszczędność, każde narzędzie jest najlepsze, a w zespole każdy używa czegoś innego.',
      query: 'Żaden z tych papierów nie pyta, jak pracuje Twoja firma.',
    },
    stake: {
      title: 'AI krzyczy z każdej strony.',
      text: 'Z ofert, z newsletterów, z każdej aplikacji. Masz wrażenie, że zaraz wyskoczy z lodówki.',
      query: 'Kupić coś na szybko czy czekać? Jedno i drugie zaczyna się od narzędzia, a nie od Twojej pracy.',
      plan: {
        title: 'Plan na AI, szkic',
        rows: [
          { text: 'Kupimy asystenta i zobaczymy, co z tego wyjdzie.', fix: 'narzędzie bez zadania' },
          { text: 'Poczekamy, aż rynek się uspokoi.', fix: 'zespół już korzysta, bez zasad' },
        ],
      },
    },
    turn: {
      title: 'Zacznij od swojej pracy, nie od rynku.',
      text: 'Zanim padnie nazwa jakiegokolwiek narzędzia, pytam o trzy rzeczy: jak dziś pracujecie, za co już płacicie i gdzie trafiają Wasze dane.',
      sheet: { kind: 'questions', title: 'Pierwsza rozmowa', items: ['Jak dziś pracujecie?', 'Za co już płacicie?', 'Gdzie trafiają Wasze dane?'] },
      sheetLabel: 'Trzy pytania',
      say: 'Muszę to uporządkować.',
    },
    meeting: {
      title: 'Najpierw słucham.',
      text: 'Ciebie i ludzi, którzy tę pracę wykonują. Zaglądam do faktur i ustawień, a nie tylko do prezentacji. Dopiero wtedy mam prawo coś doradzać.',
      action: { label: 'Zobacz, jak przebiega audyt', href: '/audyt/' },
      // The advisor's notebook in the scene: what each answer makes him check. Figures of the story, no client.
      sheet: { title: 'Notatki z rozmów', heading: 'Do sprawdzenia' },
      talk: {
        ask: 'Jak dziś to robicie?',
        answers: ['Oferty piszemy ręcznie.', 'Mamy CRM, a notatki w mailach.', 'A co z danymi klientów?'],
        tasks: ['Jak powstaje oferta', 'Za co płacicie, co działa', 'Dokąd trafiają dane'],
      },
    },
    ending: {
      title: 'Potem mówię wprost, na piśmie.',
      text: 'Gdzie firma może zrobić więcej, czego do tego brakuje, co jej grozi i czego nie kupować. Przy każdym ważnym wniosku piszę, skąd to wiem.',
      action: { label: 'Zobacz przykładową opinię', href: '/przykladowa-opinia/' },
      // The verdict of the fictional sample opinion (Splot Serwis), shortened: four of its five blocks, because the film draws four
      // rows with their own signs. "Co Wam grozi" is on /przykladowa-opinia/.
      sheet: { title: 'Opinia: Splot Serwis', label: 'Przykład fikcyjny', part: 'Werdykt' },
      rows: [
        { label: 'Największa szansa', text: 'Wysyłać ofertę na każde zapytanie, które jest tego warte. Tymi samymi ludźmi.' },
        { label: 'Najbliższe kroki', text: 'Dawne oferty i cennik w jednym folderze, do 16 października.' },
        { label: 'Czego brakuje', text: 'Drugiej osoby, która umie przygotować ofertę.' },
        { label: 'Czego nie kupować', text: 'Systemu do ofert za 38 000 zł. Wystarcza konto, które już macie.' },
      ],
      team: ['Wreszcie możemy działać.', 'Nareszcie wiem, o co chodzi.'],
      book: ['Opinia', 'po audycie'],
    },
    // The example of the story by industry (founder, 2026-12-28): only these captions of `meeting` and `ending` change (see
    // src/industry.js). Texts come from the knowledge base, wiedza/komunikacja/strona/branze/, approved ones only. Never a
    // company's name, here or in the link. The full sample opinion is of another fictional company, so its link says which.
    industry: {
      label: 'Przykład z branży:',
      options: [
        { slug: '', name: 'ogólnie' },
        {
          slug: 'oprogramowanie',
          name: 'dostawca oprogramowania',
          answers: ['Szukam w starych zgłoszeniach.', 'Licencje AI mają wszyscy.', 'Logi od klienta można dać AI?'],
          tasks: ['Jak odpowiada serwis', 'Za co płacicie, co działa', 'Dokąd trafiają dane'],
          opinionTitle: 'Opinia: dostawca oprogramowania',
          opinionLink: 'Zobacz pełną opinię: firma serwisowa',
          verdict: [
            'Odpowiadać na więcej zgłoszeń tym samym zespołem. Sprawdzone na pięciu nowych.',
            'Ustalić, gdzie wolno wkleić logi klienta. Do tego czasu: nigdzie.',
            'Jednego miejsca na rozwiązania z zamkniętych zgłoszeń.',
            'Kolejnych licencji i osobnej platformy do bazy wiedzy.',
          ],
        },
      ],
    },
  },
  learn: {
    title: 'Dopiero teraz wiadomo, czego uczyć.',
    text: 'Może Twoi ludzie potrzebują szkolenia. Może prostszego sposobu pracy. A może niczego nowego. Jeśli uczę, to tego, co wyszło ze sprawdzenia.',
    link: { label: 'Co może być po audycie', href: '/po-audycie/' },
    // The invitation from the beginning of the story, corrected by the pencil.
    paper: { kind: 'Zaproszenie', claim: 'AI w jeden dzień. Szkolenie', cut: 'z certyfikatem dla całego zespołu', fix: 'dla pięciu osób, które piszą oferty' },
  },
  cases: {
    title: 'Z czym przychodzisz?',
    intro: 'Jeśli masz jedno pytanie, zacznij od oceny jednej sprawy. Jeśli nie wiesz, gdzie leży problem, potrzebny jest audyt firmy. Nie musisz wybierać sam: powiem Ci to na pierwszej rozmowie.',
    startLabel: 'Od tego zaczynamy',
    link: { label: 'Czym różni się audyt od oceny jednej sprawy', href: '/audyt/#rozmiar' },
    items: [
      { q: 'Moglibyśmy wziąć więcej zleceń, ale nie nadążamy.', a: 'Szukam miejsca, w którym praca się zatyka, i sprawdzam na nowych sprawach, czy AI je odblokuje.', start: 'Audyt firmy' },
      { q: 'Płacimy za AI i nie wiem, co z tego mamy.', a: 'Pytam całą firmę, kto używa AI i do czego, i zestawiam to z tym, za co płacicie.', start: 'Audyt firmy' },
      { q: 'Ludzie wklejają firmowe dane, gdzie popadnie.', a: 'Ustalam, co wychodzi z firmy, dokąd i na czyje konto.', start: 'Audyt firmy' },
      { q: 'Mam na stole ofertę i muszę zdecydować.', a: 'Sprawdzam, co dostawca obiecuje, czego nie mówi i czy nie macie już czegoś, co wystarczy.', start: 'Ocena jednej sprawy' },
      { q: 'Zapłaciliśmy za wdrożenie i nie wiem, czy było warto.', a: 'Porównuję obietnicę z tym, co dziś działa, i z kosztem utrzymania.', start: 'Ocena jednej sprawy' },
      { q: 'Chcę szkolenie z AI dla zespołu.', a: 'Najpierw patrzę, co ludzie robią i co już umieją. Może wystarczy jeden dzień dla pięciu osób, a nie dwa dni dla wszystkich.', start: 'Ocena jednej sprawy' },
    ],
  },
  noTraining: {
    title: 'Dlaczego nie zaczynam od szkolenia',
    text: [
      'Uczyłem pracy z AI około 20 osób w organizacji, w której pracuję, i 14 poza nią. Mimo to nie sprzedam Ci szkolenia na pierwszej rozmowie.',
      'Nie wiem jeszcze, czego Twoi ludzie potrzebują. Szkolenie dobrane na ślepo daje certyfikat, a w poniedziałek wszyscy pracują po staremu.',
      'Dlatego najpierw sprawdzam. Nie potrzeba do tego całego audytu, wystarczy ocena jednej sprawy. Jeśli szkolenie ma sens, wiadomo już, dla kogo, z czego i po czym poznać, że się udało.',
    ],
    link: { label: 'Jak wyglądają szkolenia', href: '/po-audycie/#szkolenie' },
  },
  sources: {
    title: 'Skąd to wiadomo?',
    text: 'O to pytam cudze oferty. Tak samo traktuję własne wnioski. W opinii każdy ważny wniosek ma jedną z trzech etykiet.',
    rows: [
      { label: 'spr', title: 'Oferta wychodzi do 12 z około 30 zapytań miesięcznie.', text: 'Skrzynka ofertowa i rejestr ofert z trzech miesięcy.' },
      { label: 'roz', title: 'Na umowie zostaje 15–20% marży.', text: 'Powiedział to właściciel. Księgowości nie badałem.' },
      { label: 'nie', title: 'Ile kosztuje nowy technik i auto.', text: 'Będą potrzebni od dziewiątej nowej umowy. Może to policzyć właściciel z kierowniczką serwisu.' },
    ],
    note: 'Przykład fikcyjny. Firma, osoby i liczby są zmyślone.',
    link: { label: 'Zobacz całą przykładową opinię', href: '/przykladowa-opinia/' },
  },
  askMe: {
    title: 'Te same pytania zadaj mnie.',
    items: [
      { q: 'Na czym zmierzyłeś tę oszczędność?', a: 'Zanim poznam firmę, nie obiecuję żadnej liczby. W audycie robimy próbę na co najmniej pięciu nowych sprawach z Waszej pracy. Z niej jest liczba w opinii, a obok stoi, czego jeszcze nie wiem.' },
      { q: 'Do jakiego zadania mi to polecasz?', a: 'Nie polecam narzędzia, dopóki nie wiem, co ma robić. Jeśli obecne wystarcza, mówię, żeby przy nim zostać.' },
      { q: 'Od jakiego poziomu zaczniesz uczyć?', a: 'Od tego, który zastanę. Dlatego najpierw go sprawdzam.' },
      { q: 'Kto ustali u nas zasady używania AI?', a: 'Wy. Ja pomagam je spisać tak, żeby dało się ich trzymać w zwykły wtorek.' },
      { q: 'A jeśli niczego dużego nie znajdziesz?', a: 'Powiem to po drugim spotkaniu i możemy na tym skończyć. Płacisz wtedy tylko pierwszą część ceny i dostajesz krótką opinię.' },
      { q: 'A co Ty z tego masz?', a: `Płacisz mi za opinię. Jeśli potem zechcesz szkolenia albo wdrożenia, dostaniesz osobną ofertę. Możesz ją odrzucić albo pójść z opinią do kogoś innego.${consent.commission ? ' Nie biorę prowizji od dostawców.' : ''}` },
    ],
  },
  caseStory: {
    title: 'System, którego firma nie potrzebowała',
    short: 'Firma, 46 osób, miała ofertę na system wiedzy dla AI: 15 000 zł i 500 euro miesięcznie za utrzymanie. Wystarczył współdzielony folder, który dziś rozwija sama.',
    link: { label: 'Cała historia', href: '/o-mnie/#historia' },
    full: [
      'Firma, 46 osób, chciała, żeby AI u każdego pracownika tak samo znało jej zasady i sposób pracy. Miała już oferty na osobny system wiedzy. Jeden z wykonawców chciał 15 000 zł za system i 500 euro miesięcznie za utrzymanie, u siebie i bez gwarancji bezpieczeństwa.',
      'Porozmawiałem z prezesem i z analitykiem, który zajmuje się tam AI. Okazało się, że wiedza była rozrzucona po instrukcjach dla AI, a te krążyły w różnych wersjach.',
      'Zamiast systemu zaproponowałem zwykły folder, synchronizowany między komputerami. Instrukcje mówią AI, gdzie zajrzeć, a wiedzę firma aktualizuje sama. Dziś sama dokłada do niego kolejne części.',
      'Folder nie zawsze wystarczy. Przy dużym zbiorze umów i przepisów doradziłbym coś innego.',
    ],
  },
  aboutHome: {
    text: [
      'Jestem analitykiem i architektem, dziś prowadzę program techniczny, nad którym pracuje kilka zespołów. Rozmawiam z dyrekcją, z programistami i z ludźmi, którzy wykonują pracę, i pilnuję, żeby mówili o tym samym.',
      `Na co dzień pracuję tam, gdzie prawo jest ścisłe, a dane są wrażliwe.${consent.employment ? ' Pracuję na etacie, a doradztwo prowadzę osobno.' : ''}`,
    ],
    link: { label: 'Więcej o mnie', href: '/o-mnie/' },
  },
  closing: { title: 'Opowiedz mi, jak to wygląda u Ciebie.', text: 'Pierwsza rozmowa jest bezpłatna. Na końcu powiem Ci, czy w ogóle jestem potrzebny.' },

  // ------------------------------------------------------------------ /audyt/
  audit: {
    title: 'Sprawdźmy, co Twoja firma mogłaby robić, a dziś nie może.',
    lead: 'Audyt kończy się opinią na piśmie: czy i gdzie AI pozwoli firmie zrobić więcej, czego do tego brakuje, co jej grozi, czego nie kupować i co zrobić najpierw. Wiesz też, skąd pochodzi każdy ważny wniosek.',
    price: ['15 000 zł netto, płatne w dwóch częściach, do czterech tygodni.', 'Jedno pytanie ocenię za 3450 zł netto, w dziesięć dni roboczych.'],
    link: { label: 'Zobacz przykładową opinię', href: '/przykladowa-opinia/' },
    // The product board: the five questions word for word as in the description of the audit that a firm gets after the first
    // talk (szablony/opis-diagnozy/tresc.json), approved by the founder on 2026-12-28.
    questions: {
      title: 'Pięć pytań, na które odpowiada opinia',
      items: [
        ['Czy i gdzie możecie zrobić więcej?', 'Największa szansa i powód jej wyboru spośród dwóch, trzech. Z liczbą zmierzoną na co najmniej pięciu nowych sprawach i z kosztem obok.', 'pytanie-1'],
        ['Czego do tego brakuje?', 'Ludzie, porządek w danych, narzędzie: co już jest, czego trzeba się nauczyć i kto to poprowadzi.', 'pytanie-2'],
        ['Co Wam grozi?', 'Dane, które trafiają do AI, zależność od jednej osoby i koszt wzrostu: ludzie, sprzęt, prawnik.', 'pytanie-3'],
        ['Czego nie kupować?', 'Nazwany wydatek z kwotą i powodem. Także „na razie nie”, z warunkiem, po którym warto wrócić.', 'nie-kupowac'],
        ['Co zrobić najpierw?', 'Najbliższe kroki: kto, co i do kiedy, z progiem, po którym widać, czy wynik jest dobry.', 'kroki'],
      ],
      attachedTitle: 'W załącznikach',
      attached: [
        ['Rejestr ustaleń', 'Na czym opiera się każdy ważny wniosek.'],
        ['Karta zlecenia', 'Do przekazania pracownikowi albo dowolnemu wykonawcy.'],
        ['Pytania do prawnika', 'O konkretne użycie danych.'],
      ],
    },
    // The price board. 15 000 is always the first amount; 3450 is only ever the first part, never "audyt od" (founder,
    // 2026-12-28). The lower price for the first three firms is decided after a talk and does not stand on the site.
    cost: {
      title: 'Ile to kosztuje',
      intro: 'Umowa jest na cały audyt, ale płacisz w dwóch częściach. Drugą dopiero wtedy, gdy wiesz, co znalazłem.',
      name: 'Audyt firmy',
      amount: '15 000 zł',
      unit: 'netto',
      drawing: '/uslugi/kartka-decyzja.svg',
      path: [
        { kind: 'start', name: 'Na start', amount: '3450 zł', text: 'Rozpisujemy, jak płynie u Was praca, i pytamy całą firmę, kto używa AI, do czego i na jakich kontach.' },
        { kind: 'card', name: 'Po drugim spotkaniu', amount: 'Jedna kartka', text: 'Co znalazłem, ile to może być warte i co sprawdzę dalej. Na niej opierasz decyzję.' },
        { kind: 'go', name: 'Idziemy dalej', amount: '11 550 zł', text: 'Rozmowy w firmie, próba na nowych sprawach i pełna opinia.' },
        { kind: 'stop', name: 'Przerywamy', amount: 'Bez drugiej części', text: 'Może to zrobić każda ze stron, także ja. Dostajesz krótką opinię: co sprawdziłem i odrzuciłem, co ogranicza wzrost firmy, czego nie kupować i kiedy wrócić do tematu.' },
      ],
      facts: [
        ['Dla kogo', 'Czujesz, że firma mogłaby robić więcej, ale nie wiesz, co ją hamuje. Albo nie wiesz, kto używa AI i gdzie trafiają dane.'],
        ['Na końcu masz', 'Pełną opinię z odpowiedzią na pięć pytań.'],
        ['Ile to trwa', 'Do siedmiu spotkań, do czterech tygodni.'],
      ],
      one: {
        ask: 'Masz jedno pytanie? Zacznij od oceny. Jeśli okaże się, że problem jest szerszy, powiem Ci to.',
        name: 'Ocena jednej sprawy',
        amount: '3450 zł',
        facts: [
          ['Dla kogo', 'Masz ofertę na stole, gotowe wdrożenie albo prośbę zespołu o szkolenie.'],
          ['Na końcu masz', 'Opinię na jedną lub dwie strony, z trzema rubrykami: najbliższe kroki, odłożyć, nie kupować.'],
          ['Ile to trwa', 'Do trzech spotkań, do dziesięciu dni roboczych od pierwszego spotkania i otrzymania dokumentów.'],
        ],
      },
      after: [
        'Cenę potwierdzam na piśmie, zanim cokolwiek zamówisz.',
        // Both rules of the deduction stand together; in the source text the first one closes the section's introduction.
        'Cenę oceny odliczę od audytu, jeśli zamówisz go w ciągu 60 dni. Oceny nie odliczam od szkolenia ani wdrożenia. Nie chcę mieć powodu, żeby je zalecać.',
        'W obu przypadkach płacisz za dokument i wiedzę, które mają wartość także wtedy, gdy mnie już u Was nie będzie. Opinię możesz wykonać sam, ze mną albo z kimkolwiek innym.',
      ],
    },
    steps: {
      title: 'Jak to przebiega',
      items: [
        ['Rozmowa', 'Bezpłatna. Szukamy jednej liczby, która Cię boli: ile czeka klient, ilu zleceń nie bierzesz. Jeśli jej nie ma, powiem, że audytu nie potrzebujesz.'],
        ['Opis na piśmie', 'W ciągu dwóch dni roboczych dostajesz zakres, przebieg i cenę. Decydujesz po lekturze, nie na rozmowie.'],
        ['Umowa o poufności, mapa pracy i ankieta', 'Najpierw podpisujemy umowę. Potem rozpisujemy, jak naprawdę płynie u Was praca, a cała firma wypełnia krótką ankietę.'],
        ['Kartka i decyzja', 'Po drugim spotkaniu wiesz, co znalazłem. Razem decydujemy, czy idziemy dalej.'],
        ['Rozmowy i próba', `Rozmawiam z tymi, którzy znają temat z bliska.${consent.control ? ' To rozmowy o pracy, nie kontrola pracowników.' : ''} Potem robicie co najmniej pięć nowych spraw z pomocą AI, a my mierzymy czas i zapisujemy błędy. Tylko na koncie firmy albo na materiale bez danych klientów.`],
        ['Opinia', 'Wracam z dokumentem i przechodzimy przez niego razem. Czego nie zbadałem, piszę wprost.'],
      ],
    },
    time: {
      title: 'Ile to zajmie',
      items: [
        ['Twojej firmie', 'Do siedmiu spotkań po godzinie, razem z omówieniem opinii, w ciągu najwyżej czterech tygodni. Godzinę można podzielić na krótsze rozmowy, żeby nie odrywać ludzi od pracy.'],
        ['Bez rozciągania', 'Jeśli brakuje danych, dokładam do trzech spotkań bez dopłaty. Jeśli kolejne rozmowy nic nie wnoszą, kończę wcześniej i oddaję opinię z tego, co wiem.'],
      ],
    },
    notNeeded: {
      title: 'Kiedy audytu nie potrzebujesz',
      items: [
        ['Nic Was nie hamuje.', 'Klienci nie czekają, ludzie nadążają, wiesz, za co płacisz i gdzie są dane. Zostaw to w spokoju.'],
        ['Decyzja już zapadła.', 'Szukasz kogoś, kto ją tylko potwierdzi. Audyt może pokazać coś innego.'],
        ['Wiesz dokładnie, co zbudować.', 'Masz opisany projekt i potrzebujesz wykonawcy. Szybciej i taniej pójdziesz prosto do niego.'],
      ],
    },
  },

  // ------------------------------------------------------------------ /przykladowa-opinia/
  sample: {
    title: 'Tak wygląda opinia po audycie.',
    lead: 'To pierwsza strona dokumentu. Właściciel czyta ją w kilka minut i wie, gdzie firma może zrobić więcej, czego do tego brakuje i czego nie kupować.',
    note: 'Firma, osoby i liczby są zmyślone. Układ i sposób pracy są prawdziwe.',
    file: '/przykladowa-opinia.pdf',
    fileLabel: 'Otwórz całą opinię (PDF,\u00a07 stron)',
    image: '/przykladowa-opinia-strona-1.webp',
    imageAlt: 'Pierwsza strona przykładowej opinii, werdykt w pięciu częściach: Największa szansa, Czego Wam do tego brakuje, Co Wam grozi, Czego nie kupować, Najbliższe kroki.',
    // Only where the page of the document stands above the verdict; on the phone it follows it.
    imageAltAbove: ' Tę samą treść w skrócie czytasz niżej.',
    verdict: {
      title: 'Splot Serwis, obsługa techniczna lokali, 60 osób',
      rows: [
        ['Największa szansa', ['Wysyłać ofertę na każde zapytanie, które jest tego warte. Tymi samymi ludźmi.', 'Oferta wychodzi dziś do 12 z około 30 zapytań miesięcznie. Na 11 zabrakło czasu.', 'W próbie na pięciu nowych ofertach: średnio 55 minut zamiast 4 godzin. To mała próba.', 'Serwis przyjmie około 8 nowych umów bez zatrudniania.']],
        ['Czego Wam do tego brakuje', ['Dawnych ofert i cennika w jednym miejscu. Drugiej osoby, która umie przygotować ofertę. Odpowiedzi prawnika o załącznikach od klientów.']],
        ['Co Wam grozi', ['Dane klientów na prywatnych kontach AI. Używa ich 9 z 41 osób w ankiecie.', 'Wiedza o wycenie jest u jednej osoby. Dziewiąta nowa umowa wymaga technika i auta.']],
        ['Czego nie kupować', ['Systemu do ofert za 38 000 zł i 1900 zł miesięcznie. Wystarcza konto, które już macie.', 'Kolejnych miejsc na koncie AI. Płacicie za 18, korzysta 12.']],
        ['Najbliższe kroki', ['Do 16 października dawne oferty i cennik w jednym folderze.', 'Do 30 października próba na 15 bieżących ofertach. Próg: średnio najwyżej 75 minut. 2 listopada decyduje właściciel.']],
      ],
    },
    labels: {
      title: 'Trzy etykiety',
      rows: [
        { label: 'spr', title: 'Widziałem to na własne oczy.', text: 'Faktura, umowa, ustawienie konta, zapis w systemie.' },
        { label: 'roz', title: 'Ktoś mi o tym powiedział.', text: 'Piszę, ile osób to potwierdza. Jedna osoba to sygnał, nie dowód.' },
        { label: 'nie', title: 'Nie wiem.', text: 'Piszę, czego brakuje, kto może to sprawdzić i czy zmieni to decyzję.' },
      ],
    },
    rest: {
      title: 'Co jest dalej',
      items: [
        ['Szansa', 'Fakty, wynik próby z błędami, ile to jest warte i które miejsca odpadły.'],
        ['Braki', 'Co już jest, czego trzeba się nauczyć i kto to poprowadzi.'],
        ['Zagrożenia', 'Dokąd trafiają dane, co zależy od jednej osoby i ile kosztuje wzrost.'],
        ['Wydatki', 'Czego nie kupować, dlaczego i kiedy wrócić do tematu.'],
        ['Kroki', 'Kto, co, do kiedy i po czym poznać, że wyszło.'],
        ['Załączniki', 'Rejestr ustaleń, karta zlecenia dla dowolnego wykonawcy i pytania do prawnika.'],
      ],
    },
    apart: { title: 'Opinia nie jest ofertą.', text: 'Nie ma w niej ceny moich usług. Jeśli poprosisz o propozycję dalszej pracy, dostaniesz ją jako osobny dokument.', link: { label: 'Zobacz, jak przebiega audyt', href: '/audyt/' } },
  },

  // ------------------------------------------------------------------ /po-audycie/
  after: {
    title: 'Szkolenie i wdrożenie? Tak, ale najpierw sprawdzam, czy pomogą.',
    lead: 'Po audycie wiadomo, gdzie firma może zrobić więcej i czego jej do tego brakuje. Czasem ludzi, którzy to umieją, czasem narzędzia, a czasem tylko porządku. Jeśli chcesz to zrobić ze mną, wygląda to tak.',
    link: { label: 'Przyszedłeś od razu po szkolenie? Wystarczy ocena jednej sprawy', href: '/audyt/#rozmiar' },
    results: {
      title: 'Co może się okazać',
      items: [
        ['Nic nowego', 'Macie to, czego potrzeba. Zostawiacie i pracujecie dalej.'],
        ['Rezygnacja', 'Przestajecie płacić za coś, z czego nikt nie korzysta.'],
        ['Zasady', 'Jedna strona o tym, co wolno wkleić, dokąd i na którym koncie.'],
        ['Porządek', 'Czasem zamiast nowego systemu wystarcza dobrze ułożony folder.'],
        ['Szkolenie', 'Gdy narzędzie jest dobre, a brakuje umiejętności.'],
        ['Wdrożenie', 'Gdy ta sama praca wraca co tydzień i da się ją opisać krok po kroku.'],
      ],
    },
    training: {
      title: 'Jeśli szkolenie, to jakie',
      items: [
        ['Dla tych, którzy go potrzebują', 'Wiadomo już, kto, z czego i od jakiego poziomu. Nie zapraszam całej firmy, żeby zapełnić salę.'],
        ['Na Waszych zadaniach', 'Ćwiczymy to, co i tak robicie w pracy, na danych przykładowych.'],
        ['Tak długo, jak trzeba', 'Zwykle od jednego do trzech dni. Jedno proste zadanie zmieści się w czterech godzinach.'],
        ['Ze sprawdzianem', 'Na koniec zespół dostaje nowe zadanie i robi je beze mnie. Po tym poznajemy, czy było warto.'],
      ],
      examplesTitle: 'Na przykład',
      examples: [
        ['Jak oddać AI jedno zadanie, które wraca co tydzień?', 'Notatka po spotkaniu, odpowiedź na typowe zapytanie, opis usługi. Zespół ustala, jak wygląda dobra wersja, i buduje instrukcję, którą umie potem sam poprawić.'],
        ['Jak przeprowadzić z AI cały proces?', 'Od pierwszej rozmowy z klientem do gotowej oferty. Także wtedy, gdy brakuje informacji albo klient zmienia zdanie.'],
        ['Jak wyrównać poziom w zespole?', 'Dla osób nietechnicznych: praca z plikami, jasne polecenia i wyłapywanie tego, co AI dopisała od siebie.'],
      ],
    },
    build: {
      title: 'Wdrażam tylko to, co ktoś u Was przejmie.',
      text: [
        'Zanim zacznę, wskazujecie osobę, która będzie się tym opiekować. Uczę ją zmieniać i naprawiać to beze mnie. Jeśli nie ma takiej osoby, odradzam wdrożenie.',
        'Najpierw łączymy narzędzia, za które już płacicie. Nowe dochodzą tylko wtedy, gdy stare nie wystarczą.',
      ],
    },
    closing: { title: 'Przyszedłeś tu po szkolenie?', text: 'Dobrze trafiłeś, tylko zacznijmy od pytania, czy to ono rozwiąże problem. Wystarczy do tego ocena jednej sprawy, nie potrzeba całego audytu.' },
  },

  // ------------------------------------------------------------------ /o-mnie/
  about: {
    title: 'Stoję między biznesem a programistami.',
    lead: [
      'Nazywam się Piotr Wrotny. Jestem analitykiem i architektem, dziś prowadzę program techniczny, nad którym pracuje kilka zespołów.',
      'Moja praca polega na tym, żeby dyrekcja, kierownicy, programiści i ludzie przy biurkach mówili o tym samym.',
    ],
    background: {
      title: 'Skąd znam temat',
      text: [
        'Pracuję tam, gdzie prawo jest ścisłe, dane są wrażliwe, a terminy ostre. Tam nie można powiedzieć „wrzućmy to do AI i zobaczymy”.',
        'Automatyzowałem pracę, zanim pojawiło się dzisiejsze AI, i robię to dalej, już z nim. Znam modele dostępne w chmurze i takie, które działają na własnych serwerach. O danych rozmawiam więc konkretnie: co może wyjść z firmy, a co powinno w niej zostać.',
        // "Poza etatem" in the source text; "Prowadziłem też" until consent.employment is given.
        `${consent.employment ? 'Poza etatem prowadziłem konsultacje. Poprawiałem też' : 'Prowadziłem też konsultacje i poprawiałem'} stronę internetową po wykonawcy, który nie umiał jej dalej rozwijać. Tak wygląda wdrożenie, którego nikt nie przejął.`,
        'Uczyłem pracy z AI około 20 osób w organizacji, w której pracuję, i 14 poza nią.',
      ],
    },
    how: {
      title: 'Jak pracuję',
      items: [
        ['Sprawdzam, zanim powiem.', 'Oddzielam to, co widziałem w dokumencie, od tego, co ktoś mi powiedział. Jeśli czegoś nie wiem, piszę „nie ustalono”.'],
        ['Rozmawiam z każdym, kogo to dotyczy.', 'Z właścicielem o pieniądzach, z zespołem o codziennej pracy, z informatykiem o danych.'],
        ['Najpierw poznaję firmę.', 'Pytam, jak naprawdę płynie praca, także wtedy, gdy procedura mówi co innego.'],
        ['Nie dokładam Ci kolejnej rzeczy do pilnowania.', 'Zaczynam od narzędzi, za które już płacisz.'],
      ],
    },
    never: {
      title: 'Czego nie robię',
      items: [
        ['Nie sprzedaję licencji ani platform.', 'Ani cudzych usług pod własnym szyldem.'],
        ['Nie obiecuję systemu na problem, którego nie rozumiem.', 'Najpierw pytam, potem mówię, czy umiem pomóc.'],
        ['Nie polecam zmiany, gdy to, co masz, wystarcza.', 'Także wtedy, gdy masz zwykły arkusz albo robisz to ręcznie.'],
      ],
    },
    plain: {
      title: 'Co powinieneś o mnie wiedzieć',
      text: [
        consent.employment ? 'Pracuję na etacie, a doradztwo prowadzę osobno. Dlatego przyjmuję jeden, najwyżej dwa audyty w miesiącu.' : 'Przyjmuję jeden, najwyżej dwa audyty w miesiącu.',
        'Audyty w tej formie dopiero zaczynam, więc nie znajdziesz tu ściany z logotypami klientów. Zamiast tego możesz przeczytać przykładową opinię i sam ocenić, jak myślę.',
      ],
      links: [
        { label: 'Przeczytaj przykładową opinię', href: '/przykladowa-opinia/' },
        { label: 'Zobacz, jak przebiega audyt', href: '/audyt/' },
      ],
    },
  },

  // ------------------------------------------------------------------ /teksty/
  texts: {
    title: 'Sprawdź, jak myślę, zanim ze mną porozmawiasz.',
    lead: 'Krótkie teksty o tym, na co warto uważać, gdy firma wydaje pieniądze na AI.',
    // One line under each title, by slug.
    notes: {
      'od-odpowiedzi-do-wyniku': 'Dlaczego pierwsza wersja w dwie minuty potrafi kosztować więcej niż praca ręczna.',
      'kiedy-obecne-narzedzie-wystarczy': 'Jak odróżnić brak funkcji od braku sposobu pracy.',
    },
  },

  // ------------------------------------------------------------------ /rozmowa/
  // The card is the first conversation's three questions. It opens a ready message in the visitor's own mail program: the site
  // itself sends and stores nothing, so no server, no provider and no consent form is needed.
  contact: {
    title: 'Opowiedz mi, jak to wygląda u Ciebie.',
    lead: 'Pierwsza rozmowa jest bezpłatna i do niczego nie zobowiązuje.',
    call: 'Zadzwoń',
    write: 'Napisz',
    sheetTitle: 'Trzy pytania na początek',
    sheetLabel: 'Możesz odpowiedzieć na jedno',
    questions: [
      { q: 'Jak dziś pracujecie?', hint: 'Na co klienci czekają najdłużej i czego nie nadążacie robić.' },
      { q: 'Za co już płacicie?', hint: 'Które narzędzia macie i kto z nich korzysta.' },
      { q: 'Gdzie trafiają Wasze dane?', hint: 'Wystarczy ogólnie. Nie przysyłaj danych klientów ani poufnych dokumentów.' },
    ],
    subject: 'Rozmowa o AI w firmie',
    button: 'Otwórz gotową wiadomość',
    how: 'Przycisk otworzy wiadomość w Twoim programie pocztowym. Wyślesz ją sam, ta strona niczego nie zapisuje.',
    empty: 'Odpowiedz krótko na jedno z pytań. Od tego zaczniemy.',
    doneTitle: 'Wiadomość powinna się już otworzyć.',
    doneText: 'Jeśli nic się nie otworzyło, skopiuj treść i wyślij ją na adres',
    next: {
      title: 'Co będzie potem',
      items: [
        ['Powiem, czy jestem potrzebny.', 'Jeśli nie, dowiesz się dlaczego i co bym zrobił na Twoim miejscu.'],
        ['Jeśli tak, usłyszysz, od czego zacząć i za ile.', 'Audyt firmy kosztuje 15 000 zł netto, płatne w dwóch częściach. Ocena jednej sprawy kosztuje 3450 zł netto. Jeśli odpowiedź znam już po tej rozmowie, po prostu Ci ją powiem.'],
        ['Dostaniesz opis na piśmie.', 'W ciągu dwóch dni roboczych. Decydujesz po lekturze.'],
      ],
    },
  },
};

// The three labels of the opinion, with the word that stands on the sheet.
export const sourceLabels = { spr: 'Sprawdzone w dokumencie', roz: 'Wiem z rozmowy', nie: 'Nie ustalono' };

export const pageRoutes = ['/', '/audyt/', '/przykladowa-opinia/', '/po-audycie/', '/o-mnie/', '/teksty/', '/rozmowa/', '/analizy/od-odpowiedzi-do-wyniku/', '/analizy/kiedy-obecne-narzedzie-wystarczy/', '/prywatnosc/', ...industryPages.map(page => page.path)];
