import { useEffect, useRef } from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import { consent } from './content/site';
import { site, Mark, Note, TextLink, Talk, Words, Underline, Section, Rows, Sources, Closing, verdictMarks } from './ui';
import { useScenes } from './scenes';

// The opinion of the story opens with "Już możecie", as the sample opinion does: a tick, like "Teraz".
const endingMarks = ['tick', ...verdictMarks];

/* A paper from the market: an offer, a newsletter, an invitation, a note. Illustrative, written for this page. In the story
   the red pencil asks the question the paper leaves out. */
function Paper({ paper, index, query = false }) {
  return <div className="sheet paper" style={{ '--i': index }}>
    <div className="sheet-bar"><p>{paper.kind}</p><p>{site.story.paperLabel}</p></div>
    <p className="paper-claim">{paper.claim}</p>
    {query && <p className="note note-query paper-query"><Mark kind="query" /><span><span className="visually-hidden">Pytanie na marginesie: </span>{paper.query}</span></p>}
  </div>;
}

/* The story the home page tells, one message per screen: the market's noise, the pressure, the turn (start from your own
   work), listening, and the verdict in writing. The visitor is the hero. Without the film every screen shows its flat sheet. */
function Story() {
  const { story } = site;
  const deck = useRef(null);
  useScenes(deck);
  // On a phone the screens carry an upright frame of the film (see film-phone.js); elsewhere the slot is empty.
  const frames = { stawka: 'lodowka', zwrot: 'zwrot', spotkanie: 'spotkanie', koniec: 'koniec' };
  const scene = (id, theme, index, beat, visual, after) => <section className={`slide slide-stage beat beat-${id}`} id={`historia-${id}`} data-theme={theme} data-index={index} aria-labelledby={`historia-${id}-title`}>
    <div className="slide-pin">
      <div className="wrap slide-grid">
        {frames[id] && <div className={`kadr kadr-${frames[id]}`} data-kadr={frames[id]} aria-hidden="true" />}
        <div className="slide-copy">
          <h2 id={`historia-${id}-title`}><span className="slide-title-inner">{beat.title}</span></h2>
          <Underline />
          <p className="slide-text"><Words text={beat.text} /></p>
          {beat.query && <p className="note note-query slide-value"><Mark kind="query" /><span>{beat.query}</span></p>}
          {beat.action && <p className="slide-action"><TextLink href={beat.action.href}>{beat.action.label}</TextLink></p>}
        </div>
        <div className="slide-visual">{visual}</div>
      </div>
      {after}
    </div>
  </section>;
  // The green button under the happy ending exists only while the film plays. The colour floods the screen from the button and
  // the conversation page opens under it, green, with the hero standing on its card. Decoration only: the card is the same.
  const fromStory = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;
    event.preventDefault();
    const box = event.currentTarget.getBoundingClientRect(), { href } = event.currentTarget;
    const wipe = document.createElement('div');
    wipe.className = 'go-wipe';
    wipe.style.setProperty('--x', `${Math.round(box.left + box.width / 2)}px`);
    wipe.style.setProperty('--y', `${Math.round(box.top + box.height / 2)}px`);
    document.body.appendChild(wipe);
    try { sessionStorage.setItem('pw-story', '1'); } catch { /* the page simply opens in its usual colours */ }
    // Coming back with the browser's button must not find the page still covered.
    window.addEventListener('pageshow', () => wipe.remove(), { once: true });
    setTimeout(() => window.location.assign(href), 520);
  };
  return <div className="deck story" ref={deck}>
    {scene('rynek', 'desk', 0, story.chaos, <>
      <div className="market-desk">{story.papers.map((paper, i) => <Paper key={paper.kind} paper={paper} index={i} query />)}</div>
      <Note className="papers-note">{story.papersNote}</Note>
    </>)}
    {scene('stawka', 'ink', 1, story.stake, <div className="sheet plan">
      <div className="sheet-bar"><p>{story.stake.plan.title}</p><p>{story.paperLabel}</p></div>
      <ol className="plan-rows">{story.stake.plan.rows.map((row, i) => <li key={row.text} style={{ '--i': i }}>
        <p className="plan-text"><del>{row.text}</del></p>
        <p className="plan-fix"><Mark kind="bar" /><span><span className="visually-hidden">Uwaga na marginesie: </span>{row.fix}</span></p>
      </li>)}</ol>
    </div>)}
    {scene('zwrot', 'blue', 2, story.turn, <div className="sheet flow-sheet">
      <div className="sheet-bar"><p>{story.turn.sheet.title}</p><p>{story.turn.sheetLabel}</p></div>
      <ul className="fs-list fs-questions">{story.turn.sheet.items.map(item => <li key={item}><Mark kind="tick" /><span>{item}</span></li>)}</ul>
    </div>)}
    {scene('spotkanie', 'paper', 3, story.meeting, <div className="sheet flow-sheet">
      <div className="sheet-bar"><p>{story.meeting.sheet.title}</p><p>{story.paperLabel}</p></div>
      <div className="fs-slide"><p className="fs-slide-title">{story.meeting.sheet.heading}</p><ol>{story.meeting.talk.tasks.map(item => <li key={item}>{item}</li>)}</ol></div>
    </div>)}
    {scene('koniec', 'desk', 4, story.ending, <div className="sheet flow-sheet">
      <div className="sheet-bar"><p>{story.ending.sheet.title}</p><p>{story.ending.sheet.label}</p></div>
      <p className="sheet-part-title">{story.ending.sheet.part}</p>
      <dl className="fs-card rec">{story.ending.rows.map((row, i) => <div key={row.label}><dt className={`verdict-${endingMarks[i]}`}><Mark kind={endingMarks[i]} />{row.label}</dt><dd>{row.text}</dd></div>)}</dl>
    </div>, <p className="story-go"><a className="btn btn-go" href={site.talk.href} onClick={fromStory}><span>{site.talk.label}</span><ArrowRight aria-hidden="true" /></a></p>)}
  </div>;
}

/* Loads a player of the film while `query` matches and stops it when it no longer does; if anything is missing the page simply
   stays flat. A run that was cleaned up while the module loaded must not start: it would take the stage from the live one. */
function useFilm(query, className, start) {
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains('js-motion')) return;
    const media = window.matchMedia(query);
    let stop = null, starting = false, cancelled = false;
    const off = () => { stop?.(); stop = null; html.classList.remove(className); };
    const on = async () => {
      if (stop || starting) return;
      starting = true;
      try {
        const run = await start.load();
        if (!cancelled) {
          const dispose = await run();
          if (cancelled || !media.matches) dispose();
          else { stop = dispose; html.classList.add(className); }
        }
      } catch { /* the flat page stays */ }
      starting = false;
    };
    const sync = () => { if (media.matches) on(); else off(); };
    sync();
    media.addEventListener('change', sync);
    return () => { cancelled = true; media.removeEventListener('change', sync); off(); };
  }, []);
}

export function Home() {
  const { story, learn, cases, noTraining, sources, askMe, caseStory, aboutHome, closing } = site;
  const film = useRef(null);
  const ending = { ...story.ending.sheet, rows: story.ending.rows, book: story.ending.book };
  // On a wide screen the film plays behind the text, scrubbed by the scroll; on a phone it is five upright frames between the
  // real text of the screens (founder, 2026-12-05).
  useFilm('(min-width: 901px) and (min-height: 560px)', 'film-on', { load: async () => {
    const { startFilm } = await import('./film.js');
    return () => startFilm({ root: film.current, name: site.name, sections: [document.querySelector('.story-hero'), ...document.querySelectorAll('.story .slide')], papers: story.papers, paperLabel: story.paperLabel, say: story.turn.say, card: { title: story.turn.sheet.title, label: story.turn.sheetLabel, questions: story.turn.sheet.items }, slide: story.meeting.sheet, ending, team: story.ending.team, talk: story.meeting.talk });
  } });
  useFilm('(max-width: 900px)', 'phone-film', { load: async () => {
    const { startPhoneFilm } = await import('./film-phone.js');
    return () => startPhoneFilm({ slots: [...document.querySelectorAll('.kadr')], content: { name: site.name, say: story.turn.say, questions: story.turn.sheet.items, slide: story.meeting.sheet, talk: story.meeting.talk, ending, team: story.ending.team } });
  } });
  return <main id="tresc" tabIndex="-1">
    <div className="film" ref={film} aria-hidden="true" />
    <section className="hero theme-blue story-hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-row">
          <div className="hero-copy">
            <h1 id="hero-title">{story.hero.lines.map((line, i) => <span className="hero-line" key={line} style={{ '--i': i }}><span className="hero-line-inner">{line}{i ? '' : ' '}</span></span>)}</h1>
            <p className="hero-lead">{story.hero.lead}</p>
            <div className="hero-actions"><Talk /></div>
            <p className="hero-who">{story.hero.who}</p>
            <div className="kadr kadr-sen" data-kadr="sen" aria-hidden="true" />
          </div>
          <div className="market-pile" aria-hidden="true">{story.papers.map((paper, i) => <Paper key={paper.kind} paper={paper} index={i} />)}</div>
        </div>
      </div>
    </section>

    <Story />

    {/* The invitation from the beginning of the story comes back, corrected: now it is known whom to teach. */}
    <section className="part learn" aria-labelledby="nauka-title">
      <div className="wrap learn-grid">
        <div className="learn-copy">
          <h2 id="nauka-title">{learn.title}</h2>
          <p>{learn.text}</p>
          <TextLink href={learn.link.href}>{learn.link.label}</TextLink>
        </div>
        <div className="sheet paper learn-paper">
          <div className="sheet-bar"><p>{learn.paper.kind}</p><p>{story.paperLabel}</p></div>
          <p className="paper-claim">{learn.paper.claim} <del>{learn.paper.cut}</del></p>
          <p className="learn-fix"><Mark kind="tick" /><span><span className="visually-hidden">Poprawka: </span>{learn.paper.fix}</span></p>
        </div>
      </div>
    </section>

    <Section id="sytuacje" title={cases.title} intro={cases.intro} theme="desk" wide>
      <ul className="says">{cases.items.map(item => <li key={item.q}>
        <h3>„{item.q}”</h3>
        <p>{item.a}</p>
        <p className="says-start"><span className="visually-hidden">{cases.startLabel}: </span>{item.start}</p>
      </li>)}</ul>
      <p className="part-link"><TextLink href={cases.link.href}>{cases.link.label}</TextLink></p>
    </Section>

    <Section id="zasada" title={noTraining.title} theme="ink">
      <div className="prose">{noTraining.text.map(p => <p key={p}>{p}</p>)}</div>
      <p className="part-link"><TextLink href={noTraining.link.href}>{noTraining.link.label}</TextLink></p>
    </Section>

    <Section id="zrodla" title={sources.title} intro={sources.text}>
      <Sources rows={sources.rows} note={sources.note} />
      <p className="part-link"><TextLink href={sources.link.href}>{sources.link.label}</TextLink></p>
    </Section>

    <Section id="pytania" title={askMe.title} theme="desk">
      <Rows mark="query" className="asked" items={askMe.items.map(item => [`„${item.q}”`, item.a])} />
    </Section>

    {consent.story && <Section id="historia" title={caseStory.title} theme="ink">
      <div className="prose"><p>{caseStory.short}</p></div>
      <p className="part-link"><TextLink href={caseStory.link.href}>{caseStory.link.label}</TextLink></p>
    </Section>}

    <section className="section about wrap" id="o-mnie" aria-labelledby="about-title">
      <div className="about-grid about-card">
        <figure className="about-photo"><img src={site.portrait} alt={`${site.name}, portret`} width="880" height="1100" loading="lazy" decoding="async" /></figure>
        <div className="about-bio">
          <h2 id="about-title">{site.name}</h2>
          <p className="about-role">{site.descriptor}</p>
          {aboutHome.text.map(p => <p key={p}>{p}</p>)}
          <p className="about-link"><TextLink href={aboutHome.link.href}>{aboutHome.link.label}</TextLink></p>
        </div>
      </div>
    </section>

    <Closing {...closing} />
  </main>;
}
