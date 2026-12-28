import { ArrowRight } from '@phosphor-icons/react';
import { site as rawSite, sourceLabels } from './content/site';
import { industryPages as rawIndustryPages } from './content/industries';
import { articles as rawArticles } from './content/articles';
import { glossary as rawGlossary } from './content/glossary';

/* Polish typesetting: a one-letter word never ends a line. Binds i, w, z, o, a, u (and capitals) to the next word, and an
   amount to its currency. */
export function pl(text) {
  return typeof text === 'string'
    ? text.replace(/(?<=^|[\s(„])([aiouwzAIOUWZ])\s(?=\S)/g, '$1\u00a0').replace(/(\d) (?=\d{3}\b|zł|euro|dni|osób|strony)/g, '$1\u00a0').replace(/zł netto/g, 'zł\u00a0netto')
    : text;
}
const plDeep = v => typeof v === 'string' ? pl(v) : Array.isArray(v) ? v.map(plDeep) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, plDeep(x)])) : v;
// Addresses and the phone number are used in links, so they stay as written.
export const site = { ...plDeep(rawSite), email: rawSite.email, phone: rawSite.phone };
export const articles = plDeep(rawArticles);
export const industryPages = plDeep(rawIndustryPages);
export const glossary = plDeep(rawGlossary);

/* The reviewer's pencil. Blue confirms, red corrects. These marks are the site's one graphic device: they appear where
   something was checked, corrected, or is still an open question. */
const marks = {
  tick: 'M2.5 9.5l4 4.5L15.5 3',
  bar: 'M4 2.5v13M4 9h10',
  query: 'M5.5 6.2c0-2 1.5-3.4 3.6-3.4 2 0 3.4 1.2 3.4 3 0 2.9-3.5 2.7-3.5 5.6M9 15.1v.4',
  cross: 'M3.5 3.5l11 11M14.5 3.5l-11 11',
  wait: 'M6 3v12M12 3v12',
};
export function Mark({ kind }) {
  return <svg className={`mark mark-${kind}`} viewBox="0 0 18 18" aria-hidden="true" focusable="false"><path d={marks[kind]} pathLength="1" /></svg>;
}
/* The three rubrics (now, put off, do not buy), each with its own pencil sign. */
export const verdictMarks = ['tick', 'wait', 'cross'];
/* The five blocks of the first page of the opinion: the largest chance, what is missing, what threatens, what not to buy, the
   nearest steps. The film shows four of them and keeps its own signs. */
export const opinionMarks = ['tick', 'query', 'bar', 'cross', 'tick'];

export function Note({ children, className = '' }) {
  return <p className={`note ${className}`}><Mark kind="bar" /><span>{children}</span></p>;
}

export function TextLink({ href, children, className = '', arrow = true, ...rest }) {
  return <a className={`link ${className}`} href={href} {...rest}><span>{children}</span>{arrow && <ArrowRight aria-hidden="true" />}</a>;
}

export function Button({ href, children, type, compact = false }) {
  const inner = <><span>{children}</span><ArrowRight aria-hidden="true" /></>;
  const cls = `btn${compact ? ' btn-compact' : ''}`;
  return href ? <a className={cls} href={href}>{inner}</a> : <button className={cls} type={type || 'button'}>{inner}</button>;
}

/* The one action of the site, everywhere in the same words. */
export function Talk() {
  return <Button href={site.talk.href}>{site.talk.label}</Button>;
}

/* Text whose words light up with scroll progress. */
export function Words({ text }) {
  const tokens = text.split(/( +)/);
  const n = tokens.filter(t => t.trim()).length;
  let i = 0;
  return <span className="words" style={{ '--n': n }}>{tokens.map((t, k) => t.trim() ? <span key={k} style={{ '--i': i++ }}>{t}</span> : t)}</span>;
}

/* The pencil underline drawn under a scene's title. */
export function Underline() {
  return <svg className="slide-underline" viewBox="0 0 320 14" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M3 9.5C42 4 86 3.5 128 6.5s96 5.5 189-2.5" pathLength="1" /></svg>;
}

/* ------------------------------------------------------------------
   Page parts. Every section reads the same way: the heading in the left columns, its content in the right ones, so the
   reader only ever moves down.
   ------------------------------------------------------------------ */

/* The first screen of a page. */
export function PageHead({ title, role, lead, children, visual, theme, className = '' }) {
  return <section className={`page-head${theme ? ` band theme-${theme}` : ''} ${className}`} aria-labelledby="page-title">
    <div className={`wrap page-head-grid${visual ? ' has-visual' : ''}`}>
      <div className="page-head-copy">
        <h1 id="page-title">{title}</h1>
        {role && <p className="about-role page-role">{role}</p>}
        {[].concat(lead).map(p => <p className="page-lead" key={p}>{p}</p>)}
        {children}
      </div>
      {visual && <div className="page-head-visual">{visual}</div>}
    </div>
  </section>;
}

export function Section({ id, title, intro, theme, wide = false, children }) {
  const head = id ? `${id}-title` : undefined;
  return <section className={`part${theme ? ` band theme-${theme}` : ''}${wide ? ' part-wide' : ''}`} id={id} aria-labelledby={head}>
    <div className="wrap part-grid">
      <div className="part-head"><h2 id={head}>{title}</h2>{intro && <p className="part-intro">{intro}</p>}</div>
      <div className="part-body">{children}</div>
    </div>
  </section>;
}

/* Rows of a heading and a sentence. `numbered` for a real order or count, `mark` for a pencil sign before each. */
export function Rows({ items, numbered = false, mark, className = '' }) {
  const Tag = numbered ? 'ol' : 'ul';
  return <Tag className={`rows${numbered ? ' rows-numbered' : ''}${mark ? ` rows-marked rows-${mark}` : ''} ${className}`}>
    {items.map(([title, text], i) => <li key={title}>
      {numbered && <span className="rows-numeral" aria-hidden="true">{i + 1}</span>}
      {mark && <span className="rows-mark"><Mark kind={mark} /></span>}
      <div><h3>{title}</h3><p>{text}</p></div>
    </li>)}
  </Tag>;
}

/* The questions of the opinion as one drawn sheet, a fine frame with a field for each. The drawings are the same on every page. */
export function Panels({ items, children }) {
  return <div className="panels-sheet">
    <ol className={`panels panels-${items.length}`}>{items.map(([question, text, drawing], i) => <li key={question}>
      <span className="panel-number" aria-hidden="true">{i + 1}</span>
      <img className="panel-drawing" src={`/uslugi/${drawing}.svg`} alt="" width="320" height="256" />
      <div className="panel-text"><h3>{question}</h3><p>{text}</p></div>
    </li>)}</ol>
    {children}
  </div>;
}

/* Short facts side by side. */
export function Cells({ items }) {
  return <ul className="cells">{items.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul>;
}

/* Where a finding comes from: the three labels of the opinion. */
const labelMark = { spr: 'tick', roz: 'bar', nie: 'query' };
export function Sources({ rows, note }) {
  return <div className="sheet sources">
    <ul>{rows.map(row => <li key={row.label} className={`source source-${row.label}`}>
      <p className="source-label"><Mark kind={labelMark[row.label]} />{sourceLabels[row.label]}</p>
      <h3>{row.title}</h3>
      <p>{row.text}</p>
    </li>)}</ul>
    {note && <div className="sheet-foot"><p>{note}</p></div>}
  </div>;
}

/* The last screen of a page: one sentence and the one action. */
export function Closing({ title, text }) {
  return <section className="closing band theme-blue" aria-labelledby="closing-title">
    <div className="wrap"><h2 id="closing-title">{title}</h2><p>{text}</p><Talk /></div>
  </section>;
}
