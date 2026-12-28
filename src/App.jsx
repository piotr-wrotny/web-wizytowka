import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, CaretDown, Copy, Check, Phone, EnvelopeSimple } from '@phosphor-icons/react';
import { formatDate, readingMinutes } from './content/articles';
import { consent } from './content/site';
import { pl, site, articles, industryPages, glossary, Mark, Note, TextLink, Button, Talk, PageHead, Section, Panels, Rows, Cells, Sources, Closing, opinionMarks } from './ui';
import { isPinnedScene, sceneEnd } from './scenes';
import { Home } from './Home';
import { storyFor } from './industry';

const phoneHref = `tel:${site.phone.replace(/\s/g, '')}`;
const mailHref = `mailto:${site.email}`;

export function getPageMeta(path) {
  const own = title => `${title} | ${site.name}`;
  const article = articles.find(a => path === `/analizy/${a.slug}/`);
  if (article) return { title: own(article.title), description: article.lead };
  const industry = industryPages.find(page => page.path === path);
  if (industry) return { title: own(industry.meta.title), description: industry.meta.description };
  const pages = {
    '/audyt/': { title: own('Audyt AI z pisemną opinią'), description: 'Czy i gdzie AI pozwoli firmie zrobić więcej, czego do tego brakuje i czego nie kupować. Audyt firmy: 15 000 zł netto, płatne w dwóch częściach, do czterech tygodni.' },
    '/przykladowa-opinia/': { title: own('Przykładowa opinia po audycie AI'), description: 'Zobacz dokument, który zostaje w firmie po audycie: gdzie firma może zrobić więcej, ile to jest warte, czego nie kupować i skąd to wiadomo. Przykład fikcyjny.' },
    '/po-audycie/': { title: own('Szkolenie i wdrożenie po audycie'), description: 'Szkolenie i wdrożenie AI? Tak, ale najpierw sprawdzam, czy pomogą. Co może się okazać po audycie i jak wtedy pracuję.' },
    '/o-mnie/': { title: own('O mnie'), description: 'Analityk i architekt, prowadzę program techniczny kilku zespołów. Jak pracuję, czego nie robię i co powinieneś o mnie wiedzieć.' },
    '/teksty/': { title: own('Teksty'), description: site.texts.lead },
    '/rozmowa/': { title: own('Bezpłatna rozmowa'), description: 'Pierwsza rozmowa jest bezpłatna i do niczego nie zobowiązuje. Na końcu powiem Ci, czy w ogóle jestem potrzebny.' },
    '/prywatnosc/': { title: own('Prywatność'), description: 'Strona nie śledzi odwiedzin, nie używa cookies i nie wysyła tego, co wpiszesz.' },
  };
  return pages[path] || { title: `${site.name}, doradca AI dla firm`, description: 'Musisz coś zrobić z AI, tylko co? Sprawdzę to w Twojej firmie i powiem Ci wprost, na piśmie: gdzie AI może pomóc już teraz, co odłożyć i czego nie kupować.' };
}

function Header({ overHero, path }) {
  const [open, setOpen] = useState(false);
  const [onHero, setOnHero] = useState(overHero);
  const bar = useRef(null), toggle = useRef(null), navRef = useRef(null);
  useEffect(() => {
    const hero = overHero && document.querySelector('.hero');
    if (!hero) return;
    const update = () => setOnHero(hero.getBoundingClientRect().bottom > (bar.current?.offsetHeight || 0));
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [overHero]);
  useEffect(() => {
    if (!open) return;
    function keyDown(event) {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    }
    function outside(event) {
      if (!navRef.current?.contains(event.target) && !toggle.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener('keydown', keyDown);
    document.addEventListener('pointerdown', outside);
    return () => { document.removeEventListener('keydown', keyDown); document.removeEventListener('pointerdown', outside); };
  }, [open]);
  const current = href => path === href ? 'page' : href === '/teksty/' && path.startsWith('/analizy/') ? 'true' : undefined;
  return <>
    <a className="skip-link" href="#tresc">Przejdź do treści</a>
    <header className="site-header" id="gora" ref={bar} data-over-hero={onHero ? '' : undefined}>
      <div className="header-inner wrap">
        <a className="wordmark" translate="no" href="/" aria-label={`${site.name}, strona główna`}>{site.name}</a>
        <p className="header-role">{site.descriptor}</p>
        <button className="nav-toggle" ref={toggle} type="button" aria-controls="main-nav" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Zamknij' : 'Menu'}<CaretDown aria-hidden="true" /></button>
        <nav ref={navRef} className={`site-nav ${open ? 'is-open' : ''}`} id="main-nav" aria-label="Nawigacja główna">
          {site.nav.map(item => <a key={item.href} href={item.href} aria-current={current(item.href)} onClick={() => setOpen(false)}>{item.label}</a>)}
        </nav>
      </div>
    </header>
  </>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-top">
        <a className="footer-wordmark" translate="no" href="/">{site.name}</a>
        <div className="footer-side">
          <p>{site.descriptor}</p>
          <p><a href={phoneHref}>{site.phone}</a></p>
          <p><a href={mailHref}>{site.email}</a></p>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="colophon">{pl('Bez śledzenia i analityki. Fonty Brygada 1918, Archivo i IBM Plex Mono wczytują się z tej strony.')}</p>
        <a className="motion-on" href="?motion">Włącz animacje</a>
        <a href="/prywatnosc/">Prywatność</a>
        <a href="#gora">Na początek</a>
      </div>
    </div>
  </footer>;
}

/* ------------------------------------------------------------------ /audyt/ */
/* The price board: one large amount, then the way it is paid. Four fields under one drawing: the start, the card after the second
   meeting, and the two ways on, equal in form, because stopping is a normal outcome. Below it the smaller service, on a sheet of its own. */
function PriceBoard({ name, amount, unit, drawing, path, facts, one, after }) {
  const list = rows => <dl className="price-facts">{rows.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>;
  return <>
    <article className="sheet price-board">
      <header className="price-top">
        <div><h3>{name}</h3><p className="price-amount">{amount} <small>{unit}</small></p></div>
        <img src={drawing} alt="" width="640" height="320" />
      </header>
      <ol className="price-path">{path.map(step => <li key={step.name} className={`price-${step.kind}`}>
        <h4>{step.name}</h4><p className="price-part">{step.amount}</p><p>{step.text}</p>
      </li>)}</ol>
      {list(facts)}
    </article>
    <p className="price-ask">{one.ask}</p>
    <article className="sheet price-one">
      <header><h3>{one.name}</h3><p className="price-amount">{one.amount} <small>{unit}</small></p></header>
      {list(one.facts)}
    </article>
    <div className="prose price-after">{after.map(p => <p key={p}>{p}</p>)}</div>
    <p className="part-link"><Talk /></p>
  </>;
}

function AuditPage() {
  const { audit, closing, sample } = site;
  // The product itself: the first page of the document the firm gets.
  const page = <a className="sheet opinion-page" href={audit.link.href} aria-label={audit.link.label}><img src={sample.image} alt="" width="1100" height="1556" /></a>;
  return <main id="tresc" tabIndex="-1">
    <PageHead title={audit.title} lead={audit.lead} theme="blue" className="page-head-tall audit-head" visual={page}>
      <div className="page-price">{audit.price.map(p => <p key={p}>{p}</p>)}</div>
      <div className="page-actions"><Talk /><TextLink href={audit.link.href}>{audit.link.label}</TextLink></div>
    </PageHead>
    <Section id="pytania" title={audit.questions.title} wide>
      <Panels items={audit.questions.items}>
        <div className="panels-foot"><h3>{audit.questions.attachedTitle}</h3><dl>{audit.questions.attached.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl></div>
      </Panels>
      <p className="part-link"><TextLink href={audit.link.href}>{audit.link.label}</TextLink></p>
    </Section>
    <Section id="rozmiar" title={audit.cost.title} intro={audit.cost.intro} theme="desk" wide><PriceBoard {...audit.cost} /></Section>
    <Section id="przebieg" title={audit.steps.title}><Rows numbered items={audit.steps.items} /></Section>
    <Section id="czas" title={audit.time.title} theme="desk"><Rows items={audit.time.items} /></Section>
    <Section id="kiedy-nie" title={audit.notNeeded.title} theme="ink"><Rows mark="cross" items={audit.notNeeded.items} /></Section>
    <Closing {...closing} />
  </main>;
}

/* ------------------------------------------------------------------ /przykladowa-opinia/ */
function SamplePage() {
  const { sample, closing } = site;
  const page = alt => <a className="sheet opinion-page" href={sample.file}><img src={sample.image} alt={alt} width="1100" height="1556" /></a>;
  const open = <Button href={sample.file}>{sample.fileLabel}</Button>;
  // On the phone the page of the document is too small to read, so there it and its button follow the readable verdict.
  return <main id="tresc" tabIndex="-1" className="sample">
    <PageHead title={sample.title} lead={sample.lead} visual={page(sample.imageAlt + sample.imageAltAbove)}>
      <Note>{sample.note}</Note>
      <div className="page-actions">{open}</div>
    </PageHead>
    <Section id="werdykt" title="Werdykt" intro={sample.verdict.title} theme="desk">
      <div className="sheet verdict">
        <dl>{sample.verdict.rows.map(([label, texts], i) => <div key={label}>
          <dt className={`verdict-${opinionMarks[i]}`}><Mark kind={opinionMarks[i]} />{label}</dt>
          <dd>{texts.map(t => <p key={t}>{t}</p>)}</dd>
        </div>)}</dl>
        <div className="sheet-foot"><p>Przykład fikcyjny</p></div>
      </div>
      <div className="sample-phone">{page(sample.imageAlt)}{open}</div>
    </Section>
    <Section id="etykiety" title={sample.labels.title}><Sources rows={sample.labels.rows} /></Section>
    <Section id="dalej" title={sample.rest.title} theme="desk"><Cells items={sample.rest.items} /></Section>
    <Section id="oferta" title={sample.apart.title} theme="ink">
      <div className="prose"><p>{sample.apart.text}</p></div>
      <p className="part-link"><TextLink href={sample.apart.link.href}>{sample.apart.link.label}</TextLink></p>
    </Section>
    <Closing {...closing} />
  </main>;
}

/* ------------------------------------------------------------------ /branze/…/
   One industry: its situations, the four questions of the opinion, a sample verdict and when he is
   not needed. No animation; the industry's drawing at the top and four small ones, the same for every industry, by the questions. */
function IndustryPage({ page }) {
  const { ending } = storyFor(site.story, page.slug);
  return <main id="tresc" tabIndex="-1" className="industry-page">
    <PageHead title={page.title} lead={page.lead} visual={<img className="page-drawing" src={page.drawing} alt="" width="880" height="528" />}>
      <div className="page-actions"><Talk /></div>
    </PageHead>
    <Section id="sytuacje" title={page.situations.title} intro={page.situations.intro} theme="desk" wide>
      <ul className="voices">{page.situations.items.map(([said, then]) => <li key={said}><h3>{said}</h3><p>{then}</p></li>)}</ul>
    </Section>
    <Section id="pytania" title={page.questions.title} wide>
      <Panels items={page.questions.items} />
    </Section>
    <Section id="opinia" title={page.opinion.title} theme="desk">
      <div className="sheet verdict">
        <div className="sheet-bar"><p>{page.opinion.sheet}</p><p>{ending.sheet.label}</p></div>
        <dl>{page.opinion.verdict.map(([label, text], i) => <div key={label}>
          <dt className={`verdict-${opinionMarks[i]}`}><Mark kind={opinionMarks[i]} />{label}</dt>
          <dd><p>{text}</p></dd>
        </div>)}</dl>
      </div>
      <p className="part-link part-links"><TextLink href={ending.action.href}>{ending.action.label}</TextLink><TextLink href="/audyt/">{page.opinion.price}</TextLink></p>
    </Section>
    <Section id="programisci" title={page.developers.title}>
      <div className="prose">{page.developers.text.map((text) => <p key={text}>{text}</p>)}</div>
      <p className="part-link"><TextLink href="/o-mnie/">{page.developers.more}</TextLink></p>
    </Section>
    <Section id="kiedy-nie" title={page.notNeeded.title} theme="ink"><Rows mark="cross" items={page.notNeeded.items} /></Section>
    <Closing {...site.closing} />
  </main>;
}

/* ------------------------------------------------------------------ /po-audycie/ */
function AfterPage() {
  const { after } = site;
  return <main id="tresc" tabIndex="-1">
    <PageHead title={after.title} lead={after.lead}>
      <div className="page-actions"><TextLink href={after.link.href}>{after.link.label}</TextLink></div>
    </PageHead>
    <Section id="wynik" title={after.results.title} theme="desk"><Cells items={after.results.items} /></Section>
    <Section id="szkolenie" title={after.training.title}>
      <Rows items={after.training.items} />
      <div className="sheet examples">
        <div className="sheet-bar"><p>{after.training.examplesTitle}</p></div>
        <ul>{after.training.examples.map(([q, a]) => <li key={q}><h3>{q}</h3><p>{a}</p></li>)}</ul>
      </div>
    </Section>
    <Section id="wdrozenie" title={after.build.title} theme="ink"><div className="prose">{after.build.text.map(p => <p key={p}>{p}</p>)}</div></Section>
    <Closing {...after.closing} />
  </main>;
}

/* ------------------------------------------------------------------ /o-mnie/ */
function AboutPage() {
  const { about, caseStory, closing } = site;
  return <main id="tresc" tabIndex="-1">
    <PageHead title={about.title} role={site.descriptor} lead={about.lead} visual={<img className="page-portrait" src={site.portrait} alt={`${site.name}, portret`} width="880" height="1100" />} />
    <Section id="skad" title={about.background.title} theme="desk"><div className="prose">{about.background.text.map(p => <p key={p}>{p}</p>)}</div></Section>
    {consent.story && <Section id="historia" title={caseStory.title}><div className="prose">{caseStory.full.map(p => <p key={p}>{p}</p>)}</div></Section>}
    <Section id="jak" title={about.how.title}><Rows items={about.how.items} /></Section>
    <Section id="czego-nie-robie" title={about.never.title} theme="ink"><Rows mark="cross" items={about.never.items} /></Section>
    <Section id="wprost" title={about.plain.title}>
      <div className="prose">{about.plain.text.map(p => <p key={p}>{p}</p>)}</div>
      <p className="part-link part-links">{about.plain.links.map(l => <TextLink key={l.href} href={l.href}>{l.label}</TextLink>)}</p>
    </Section>
    <Closing {...closing} />
  </main>;
}

/* ------------------------------------------------------------------ /teksty/ */
function TextsPage() {
  const { texts, closing } = site;
  return <main id="tresc" tabIndex="-1">
    <PageHead title={texts.title} lead={texts.lead} />
    <section className="part texts-part" aria-label="Lista tekstów">
      <ul className="wrap texts">{articles.map(a => <li key={a.slug}>
        <p className="meta"><span>{formatDate(a.date)}</span><span>{readingMinutes(a.blocks)} min czytania</span></p>
        <div><h2><a href={`/analizy/${a.slug}/`}>{a.title}</a></h2><p>{texts.notes[a.slug]}</p></div>
        <ArrowRight aria-hidden="true" />
      </li>)}</ul>
    </section>
    <Closing {...closing} />
  </main>;
}

/* ------------------------------------------------------------------ /rozmowa/
   The phone and the address come first. The card holds the first conversation's three questions: an open question carries a
   pencil query, an answered one a tick. The button opens a ready message in the visitor's own mail program; the page sends and
   stores nothing. */
// Windows hands a mailto address over only up to about 2000 characters; a longer message is copied instead.
const MAILTO_LIMIT = 1900;

function ContactCard() {
  const { contact } = site;
  const [ready, setReady] = useState(false);
  const [answers, setAnswers] = useState(() => contact.questions.map(() => ''));
  const [empty, setEmpty] = useState(false);
  const [message, setMessage] = useState(null);
  const [copied, setCopied] = useState(null);
  const done = useRef(null), guest = useRef(null);
  useEffect(() => {
    setReady(true);
    // Whoever came by the green button of the story finds the hero of the story on the card.
    let story = false;
    try { story = sessionStorage.getItem('pw-story') === '1'; sessionStorage.removeItem('pw-story'); } catch { /* the usual colours stay */ }
    if (story) {
      document.documentElement.classList.add('from-story');
      import('./film-kit.js').then(({ drawGuest }) => drawGuest(guest.current)).catch(() => {});
    }
  }, []);
  useEffect(() => { if (message) done.current?.focus(); }, [message]);
  function change(i, value) { setAnswers(list => list.map((x, k) => k === i ? value : x)); setEmpty(false); setMessage(null); setCopied(null); }
  function submit(event) {
    event.preventDefault();
    const text = contact.questions.map(({ q }, i) => answers[i].trim() ? `${q}\n${answers[i].trim()}` : null).filter(Boolean).join('\n\n').replace(/\u00a0/g, ' ');
    if (!text) { setEmpty(true); document.getElementById('card-q0')?.focus(); return; }
    const href = `${mailHref}?subject=${encodeURIComponent(contact.subject.replace(/\u00a0/g, ' '))}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`;
    const fits = href.length <= MAILTO_LIMIT;
    setMessage({ text, fits });
    if (fits) window.location.href = href;
  }
  async function copy() {
    try { await navigator.clipboard.writeText(message.text); setCopied('yes'); } catch { setCopied('no'); }
  }
  return <div className="sheet contact-sheet card">
    <div className="contact-guest" ref={guest} aria-hidden="true" />
    <div className="sheet-bar"><h2>{contact.sheetTitle}</h2><p>{contact.sheetLabel}</p></div>
    <form noValidate onSubmit={submit} aria-label={contact.sheetTitle}>
      <fieldset disabled={!ready}>
        <legend className="visually-hidden">{contact.sheetTitle}</legend>
        {contact.questions.map(({ q, hint }, i) => <div className="card-q" key={q} data-answered={answers[i].trim() ? '' : undefined}>
          <label htmlFor={`card-q${i}`}><span className="card-q-mark" aria-hidden="true"><Mark kind="query" /><Mark kind="tick" /></span><span>{q}</span></label>
          <p className="field-hint" id={`card-hint${i}`}>{hint}</p>
          <textarea id={`card-q${i}`} name={`q${i}`} rows="2" maxLength="1500" value={answers[i]} onChange={e => change(i, e.target.value)} aria-invalid={i === 0 && empty} aria-describedby={`card-hint${i}${i === 0 && empty ? ' card-error' : ''}`} />
          {i === 0 && empty && <p className="field-error" id="card-error" role="alert">{contact.empty}</p>}
        </div>)}
        <div className="mail-foot">
          <p className="demo-notice">{contact.how}</p>
          <Button type="submit" compact>{contact.button}</Button>
        </div>
      </fieldset>
      <noscript><p className="demo-notice card-noscript">Ten formularz wymaga JavaScriptu. Zadzwoń albo napisz na podany adres.</p></noscript>
    </form>
    {message && <div className="mail-done draft-preview" ref={done} tabIndex="-1" role="region" aria-label="Treść wiadomości">
      <p className="draft-title"><Mark kind={message.fits ? 'tick' : 'bar'} />{message.fits ? contact.doneTitle : 'Skopiuj tę wiadomość.'}</p>
      <p>{message.fits ? contact.doneText : 'Jest za długa, żeby otworzyć ją jednym kliknięciem. Skopiuj treść i wyślij ją na adres'} <a href={mailHref}>{site.email}</a>.</p>
      <pre>{message.text}</pre>
      <button type="button" className="link" onClick={copy}>{copied === 'yes' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}<span>{copied === 'yes' ? 'Skopiowano' : 'Kopiuj treść'}</span></button>
      <p role="status" className={copied === 'no' ? undefined : 'visually-hidden'}>{copied === 'yes' ? 'Treść skopiowano do schowka.' : copied === 'no' ? 'Przeglądarka nie pozwoliła skopiować treści. Zaznacz ją powyżej i skopiuj ręcznie.' : ''}</p>
    </div>}
  </div>;
}

function ContactPage() {
  const { contact } = site;
  return <main id="tresc" tabIndex="-1">
    <section className="contact" aria-labelledby="page-title">
      <div className="wrap contact-grid">
        <div className="contact-intro">
          <h1 id="page-title">{contact.title}</h1>
          <p>{contact.lead}</p>
          <ul className="reach">
            <li><a href={phoneHref}><Phone aria-hidden="true" /><span><small>{contact.call}</small>{site.phone}</span></a></li>
            <li><a href={mailHref}><EnvelopeSimple aria-hidden="true" /><span><small>{contact.write}</small>{site.email}</span></a></li>
          </ul>
        </div>
        <ContactCard />
      </div>
    </section>
    <Section id="potem" title={contact.next.title}><Rows numbered items={contact.next.items} /></Section>
  </main>;
}

/* ------------------------------------------------------------------ Articles */
function Marginalia({ terms }) {
  if (!terms?.length) return null;
  return <aside className="marginalia" aria-label="Pojęcia użyte w tekście">
    <h2>Pojęcia w tym tekście</h2>
    <dl>{terms.map(key => glossary[key] && <div key={key}><dt>{glossary[key].term}</dt><dd>{glossary[key].text}</dd></div>)}</dl>
  </aside>;
}

function ArticleFrame({ kind, title, lead, meta, theses, terms, children, backHref, backLabel, dropcap = false, contact = true }) {
  return <main id="tresc" tabIndex="-1" className="article-page">
    <div className="wrap">
      <a className="back-link" href={backHref}><ArrowLeft aria-hidden="true" />{backLabel}</a>
      <header className="article-header">
        {kind && <p className="article-kind">{kind}</p>}
        <h1>{title}</h1>
        <p className="article-lead">{lead}</p>
        {meta && <p className="meta">{meta.map(m => <span key={m}>{m}</span>)}</p>}
      </header>
      {theses && <ol className="theses" aria-label="W skrócie">{theses.map(t => <li key={t}>{t}</li>)}</ol>}
      <div className="article-body">
        <div className={`article-reading ${dropcap ? 'has-dropcap' : ''}`}>{children}</div>
        <Marginalia terms={terms} />
      </div>
      {contact && <aside className="article-contact"><h2>{pl('Masz podobne pytanie w swojej firmie?')}</h2><Talk /></aside>}
    </div>
  </main>;
}

function DataTable({ block }) {
  return <table className="data-table">
    <caption>{block.caption}</caption>
    <thead><tr>{block.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
    <tbody>{block.rows.map(row => <tr key={row[0]}>{row.map((cell, i) => i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell || <span aria-hidden="true">–</span>}</td>)}</tr>)}</tbody>
  </table>;
}

function ArticlePage({ article }) {
  const meta = [formatDate(article.date), `${readingMinutes(article.blocks)} min czytania`, site.name];
  return <ArticleFrame title={article.title} lead={article.lead} meta={meta} theses={article.theses} terms={article.terms} backHref="/teksty/" backLabel="Wszystkie teksty" dropcap>
    {article.blocks.map((block, i) => {
      if (block.type === 'heading') return <h2 key={i}>{block.text}</h2>;
      if (block.type === 'pull') return <p key={i} className="pull" aria-hidden="true">{block.text}</p>;
      if (block.type === 'table') return <DataTable key={i} block={block} />;
      return <p key={i}>{block.text}</p>;
    })}
  </ArticleFrame>;
}

/* What the site really does, in plain words. Every sentence here describes the code or the hosting as it is; change it together
   with them. */
function PrivacyPage() {
  return <ArticleFrame title="Prywatność" lead="Ta strona nie śledzi odwiedzin i nie wysyła tego, co na niej wpiszesz." backHref="/" backLabel="Strona główna" contact={false}>
    <h2>Kto odpowiada za dane</h2>
    <p>Administratorem danych, które mi przekażesz, jest Piotr Wrotny. Napisz na <a href={mailHref}>{site.email}</a> albo zadzwoń: <a href={phoneHref}>{site.phone}</a>.</p>
    <h2>Gdy do mnie napiszesz albo zadzwonisz</h2>
    <p>Dostaję to, co sam podasz: adres e-mail albo numer telefonu, imię, nazwę firmy i treść wiadomości. Używam tego tylko po to, żeby odpowiedzieć i przygotować ewentualną współpracę. Podstawą jest przygotowanie umowy na Twoją prośbę, a w pozostałych sprawach mój prawnie uzasadniony interes, czyli odpowiedź na wiadomość.</p>
    <p>Wiadomości trafiają do skrzynki w Proton Mail. Usuwam je, gdy przestają być potrzebne do rozmowy, współpracy albo rozliczeń. Nie wysyłam newslettera i nie przekazuję danych do reklam.</p>
    <p>Nie przysyłaj danych swoich klientów ani poufnych dokumentów. Najpierw podpisujemy umowę o poufności.</p>
    <h2>{pl('Formularz z trzema pytaniami')}</h2>
    <p>Odpowiedzi zostają w Twojej przeglądarce. Przycisk otwiera gotową wiadomość w Twoim programie pocztowym i dopiero Ty ją wysyłasz. Po zamknięciu strony odpowiedzi znikają.</p>
    <h2>Odwiedziny strony</h2>
    <p>Nie ma tu cookies, statystyk, reklam ani fontów pobieranych od innych firm. Stronę udostępnia Cloudflare, które technicznie przetwarza adres IP i dane żądania, żeby ją wyświetlić i chronić przed atakami.</p>
    <p>Przeglądarka może zapamiętać u siebie dwie rzeczy: że włączyłeś animacje i że przyszedłeś do rozmowy z końca historii na stronie głównej. Tych informacji nikt nie odczytuje poza Twoją przeglądarką.</p>
    <h2>Twoje prawa</h2>
    <p>Możesz poprosić o wgląd w swoje dane, ich poprawienie, usunięcie, ograniczenie użycia albo przeniesienie, a także sprzeciwić się ich używaniu. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych.</p>
  </ArticleFrame>;
}

function NotFound() {
  return <main id="tresc" tabIndex="-1" className="wrap not-found"><p className="article-kind">Nie znaleziono strony</p><h1>Tej strony już tu nie ma.</h1><Button href="/">Przejdź na stronę główną</Button></main>;
}

const pages = { '/': Home, '/audyt/': AuditPage, '/przykladowa-opinia/': SamplePage, '/po-audycie/': AfterPage, '/o-mnie/': AboutPage, '/teksty/': TextsPage, '/rozmowa/': ContactPage, '/prywatnosc/': PrivacyPage };

export function App({ path: suppliedPath }) {
  const raw = suppliedPath || (typeof window !== 'undefined' ? window.location.pathname : '/');
  const path = raw === '/' ? '/' : `${raw.replace(/\/+$/, '')}/`;
  useEffect(() => {
    const meta = getPageMeta(path);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    if (window.location.hash) requestAnimationFrame(() => {
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (!target) return;
      // A pinned scene is opened at its end, where it is complete.
      if (isPinnedScene(target)) window.scrollTo({ top: sceneEnd(target), behavior: 'instant' });
      else target.scrollIntoView({ behavior: 'instant' });
    });
  }, [path]);
  const article = articles.find(a => path === `/analizy/${a.slug}/`);
  const industry = industryPages.find(page => page.path === path);
  const Page = pages[path] || NotFound;
  return <><Header overHero={path === '/'} path={path} />{article ? <ArticlePage article={article} /> : industry ? <IndustryPage page={industry} /> : <Page />}<Footer /></>;
}
