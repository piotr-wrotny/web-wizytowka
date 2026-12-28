// Pages for one industry each (founder, 2026-12-28): its situations in its own words, calm, without animation. The text comes
// from wiedza/komunikacja/strona/branze/ in the knowledge base. Approved by the founder on 2026-12-28.
// The soft departments come first, sales above all, also in companies that write software (founder, 2026-12-28). `slug` is the
// same as in `story.industry.options`; the film's example (service) is separate, approved text.
export const industryPages = [
  {
    slug: 'oprogramowanie',
    path: '/branze/oprogramowanie/',
    meta: { title: 'AI u dostawcy oprogramowania', description: 'Zapytania, oferty, wymagania i zgłoszenia. Sprawdzę, gdzie AI pomoże Waszej firmie, a gdzie szkoda pieniędzy, i powiem to wprost, na piśmie.' },
    title: 'Sprzedajecie własny system. Gdzie AI pomoże Waszym ludziom?',
    lead: 'Zaczynam tam, gdzie pracuje się rozmową i dokumentem: w sprzedaży, serwisie i wdrożeniach. Powiem wprost, na piśmie, co warto zrobić. Także wtedy, gdy wystarczy to, co już macie.',
    drawing: '/branze/oprogramowanie.svg',
    situations: {
      title: 'Czy to brzmi znajomo?',
      intro: 'Tak może to wyglądać w firmie, która sprzedaje i wdraża własny system. Nie wiem, co z tego jest u Was, więc najpierw pytam.',
      items: [
        ['„Klient napisał jedno zdanie i chce wycenę.”', 'Handlowiec dopytuje albo zgaduje zakres. To, o co nikt nie zapytał, wychodzi dopiero na wdrożeniu.'],
        ['„Arkusz z wymaganiami, termin w piątek.”', 'AI chętnie wpisze wszędzie „tak”. Ktoś musi wiedzieć, które „tak” jest prawdą, i się pod nim podpisać.'],
        ['„Nowa oferta to kopia poprzedniej.”', 'Zostaje w niej cudzy zakres, stara cena albo nazwa innego klienta.'],
        ['„Sprzedaż obiecała, wdrożenie się dowiaduje.”', 'Ustalenia z rozmów zostają w mailach i notatkach. Zespół wdrożeniowy pyta klienta drugi raz o to samo.'],
        ['„Odpowiedź jest w zgłoszeniu. Tylko w którym?”', 'Rozwiązanie siedzi w szóstym komentarzu i pamięta o nim jedna osoba. Gdy ma urlop, serwis szuka od nowa.'],
        ['„Mogę to wkleić do AI?”', 'W ofercie, mailu i logu są dane klienta. Jeden wkleja, drugi nie, a zasady nikt nie spisał.'],
      ],
    },
    questions: {
      title: 'Cztery pytania, na które odpowiem na piśmie',
      items: [
        ['Czy i gdzie możecie zrobić więcej?', 'Biorę z Wami co najmniej pięć nowych spraw i mierzę, przy którym kroku AI pomaga, a przy którym nie.', 'pytanie-1'],
        ['Czego Wam do tego brakuje?', 'Może jednej listy tego, co Wasz system naprawdę umie. Może wprawy w sprawdzaniu tego, co napisało AI. A może niczego.', 'pytanie-2'],
        ['Co Wam grozi?', 'Sprawdzam, dokąd trafiają oferty, ceny i dane klientów, i na czyje konta.', 'pytanie-3'],
        ['Czego nie kupować?', 'Nazywam konkretny wydatek i podaję powód. Także wtedy, gdy już za niego płacicie.', 'nie-kupowac'],
      ],
    },
    opinion: {
      title: 'Tak mogłaby wyglądać Wasza opinia',
      sheet: 'Opinia: wdrożenia u dostawcy oprogramowania',
      verdict: [
        ['Największa szansa', 'Prowadzić więcej wdrożeń naraz tym samym zespołem. W próbie na pięciu nowych rozmowach lista ustaleń dla wdrożenia była gotowa tego samego dnia.'],
        ['Czego Wam do tego brakuje', 'Jednej listy: co system umie, a czego nie. I osoby, która jej pilnuje.'],
        ['Co Wam grozi', 'AI wpisze klientowi „tak” tam, gdzie prawdą jest „nie”. Każdą odpowiedź podpisuje człowiek.'],
        ['Czego nie kupować', 'Osobnego narzędzia do notatek ze spotkań. W próbie wystarczyło konto, które już macie.'],
        ['Najbliższe kroki', 'Lista w trzy tygodnie, jedna osoba. Potem próba na wszystkich nowych wdrożeniach przez miesiąc.'],
      ],
      price: 'Jak przebiega audyt i ile kosztuje',
    },
    developers: {
      title: 'A programiści?',
      text: [
        'Na co dzień pracuję w dużej firmie informatycznej, wśród wielu programistów i product ownerów. Prowadzę program techniczny, nad którym pracuje kilka zespołów, i stoję między nimi a biznesem.',
        'Dlatego do Waszych programistów też chętnie siadam. Sami najlepiej wiedzą, czym pisać kod, więc pytam o co innego: co wolno wysłać do AI, kto sprawdza wynik i za co firma płaci.',
      ],
      more: 'Więcej o mnie',
    },
    notNeeded: {
      title: 'Kiedy mnie nie potrzebujecie',
      items: [
        ['Macie zadanie, osobę odpowiedzialną i sposób sprawdzenia wyniku.', 'Wtedy róbcie swoje. Moja opinia niewiele doda.'],
        ['Decyzja już zapadła.', 'Opinia może powiedzieć coś innego. Jeśli i tak niczego nie zmieni, szkoda Waszych pieniędzy.'],
      ],
    },
  },
];
