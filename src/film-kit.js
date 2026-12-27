// The drawing kit of the story: pencil on cut-out paper (rough.js), shared by the film on wide screens (film.js) and the
// frames of the story on a phone (film-phone.js). Every shape is one sure pencil line (founder, 2026-12-27: tidier; until
// then each was sketched twice and the two drawings alternated, so the line "boiled").
import rough from 'roughjs';

export const NS = 'http://www.w3.org/2000/svg';
export const C = { paper: '#fcfdfb', ink: '#14161a', soft: '#4d5359', line: '#c6ccc7', blue: '#2340c8', blueSoft: '#cdd6ff', red: '#c02a16', glow: '#ff6a4d', green: '#1f7a4d' };
export const SERIF = "'Brygada 1918', Georgia, serif", SANS = "Archivo, 'Segoe UI', sans-serif";
export const clamp01 = x => Math.min(1, Math.max(0, x));
export const seg = (t, a, b) => { const x = clamp01((t - a) / (b - a)); return x * x * (3 - 2 * x); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const rand = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const n = x => Math.round(x * 100) / 100;
export const pulse = (x, a, b) => (x > a && x < b ? Math.sin(((x - a) / (b - a)) * Math.PI) : 0);

export function el(name, attrs = {}, parent) {
  const node = document.createElementNS(NS, name);
  for (const key in attrs) node.setAttribute(key, attrs[key]);
  parent?.appendChild(node);
  return node;
}
export const group = (parent, attrs) => el('g', attrs, parent);
export const rrect = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
export const poly = points => `M${points.map(p => p.join(' ')).join('L')}Z`;
export const circle = (cx, cy, r) => `M${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}Z`;

/* The drawing kit: sketched shapes, tick marks, figures and the green seal, bound to one SVG. */
export function kit(svg) {
  const rc = rough.svg(svg);
  let seed = 7;

  /* One sketched shape: a paper-coloured cut-out with a pencil outline and, if asked, pencil hatching over it. One line of
     a steady width, drawn once by a sure hand: a little bowed, never doubled, and it does not move. The hatching is even. */
  function sketch(parent, d, { fill = C.paper, stroke = C.ink, width = 1.9, hatch, gap = 5, angle = -41, weight = 1.1, rough: r = .5 } = {}) {
    const g = group(parent);
    const base = { roughness: r, bowing: .7, seed: seed += 2, preserveVertices: true, disableMultiStroke: true, disableMultiStrokeFill: true };
    if (fill || stroke) g.appendChild(rc.path(d, { ...base, fill: fill || undefined, fillStyle: 'solid', stroke: stroke || 'none', strokeWidth: width + .2 }));
    if (hatch) g.appendChild(rc.path(d, { ...base, roughness: r * .7, stroke: 'none', fill: hatch, fillStyle: 'hachure', hachureGap: gap, hachureAngle: angle, fillWeight: weight }));
    return g;
  }
  const stroke = (parent, d, color = C.ink, width = 1.9) => sketch(parent, d, { fill: null, stroke: color, width });
  const shade = (parent, cx, cy, rx) => { const g = sketch(parent, `M${cx - rx} ${cy}Q${cx} ${cy - 12} ${cx + rx} ${cy}Q${cx} ${cy + 12} ${cx - rx} ${cy}Z`, { fill: null, stroke: null, hatch: C.ink, gap: 4, angle: -20, weight: 1 }); g.setAttribute('opacity', '.3'); return g; };

  const tickMark = (parent, x, y, k = 1, color = C.blue) => el('path', { d: `M${x} ${y + 1 * k}L${x + 9 * k} ${y + 11 * k}L${x + 26 * k} ${y - 12 * k}`, fill: 'none', stroke: color, 'stroke-width': 3.4 * Math.sqrt(k), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 }, parent);
  /* The pencil's verdict beside a row of the opinion, by the order of the rows: do it now (a blue tick), put it off (a clock
     in plain pencil), do not buy (a red cross). A tick there would say the opposite. Each mark draws itself. */
  function verdictMark(parent, x, y, kind, k = 1) {
    if (kind === 0) return tickMark(parent, x, y, k);
    const cx = x + 13 * k, r = 11 * k;
    const d = kind === 1
      ? `${circle(cx, y, r)}M${cx} ${y - 6.5 * k}L${cx} ${y}L${cx + 5.5 * k} ${y + 3 * k}`
      : `M${cx - 9 * k} ${y - 9 * k}L${cx + 9 * k} ${y + 9 * k}M${cx + 9 * k} ${y - 9 * k}L${cx - 9 * k} ${y + 9 * k}`;
    return el('path', { d, fill: 'none', stroke: kind === 1 ? C.ink : C.red, 'stroke-width': (kind === 1 ? 2.8 : 3.4) * Math.sqrt(k), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 }, parent);
  }
  /* A pencil: its point at the origin, its body going up. */
  function pencil(parent, k = 1) {
    const g = group(parent);
    const inner = group(g, { transform: `scale(${k})` });
    sketch(inner, rrect(-3.2, -33, 6.4, 25, 1.5), { fill: C.blue, width: 1 });
    sketch(inner, poly([[-3.2, -8.5], [3.2, -8.5], [0, 0]]), { width: 1 });
    sketch(inner, poly([[-1.2, -3.2], [1.2, -3.2], [0, 0]]), { fill: C.ink, stroke: null });
    return g;
  }
  /* The rings of a notebook along the top edge of a sheet w wide: it is a page of notes, not a slide. */
  function rings(parent, w, step = 26) {
    const count = Math.floor((w - 36) / step), x0 = (w - count * step) / 2;
    for (let i = 0; i <= count; i++) {
      const x = x0 + i * step;
      sketch(parent, circle(x, 9, 2.6), { fill: C.line, stroke: null });
      stroke(parent, `M${x - 2.5} 10Q${x - 6} -9 ${x} -9Q${x + 6} -9 ${x + 2.5} 10`, C.ink, 1.5);
    }
  }
  /* The advisor listens: a notebook in one hand, a pencil in the other. The caller says where his arms would be without
     them (walking, handing over, waving); listening brings both in front of him, writing moves the pencil. Each answer
     leaves a line on the small page. When the notes have become the book, both are gone. */
  function noter(person) {
    const pad = el('g');
    person.g.insertBefore(pad, person.arms[0].parentNode);
    sketch(pad, rrect(-19, -25, 38, 50, 2), { width: 1.4 });
    sketch(pad, rrect(-19, -25, 38, 8, 2), { hatch: C.ink, gap: 2, width: 1.2 });
    const marks = [[-8, 9], [2, 12], [12, 6]].map(([y, to]) => stroke(pad, `M-12 ${y}L${to} ${y}`, C.ink, 1.4));
    const pen = pencil(person.g, .8);
    const rad = Math.PI / 180;
    let at = [0, -128];
    return {
      at: () => at,
      pose(a0, a1, listen, write, time, written = [1, 1, 1], gone = false) {
        const A = lerp(a0, -24, listen), s0 = lerp(1, .85, listen);
        const B = lerp(a1, 40 + Math.sin(time * 27) * 6 * write, listen), s1 = lerp(1, .62, listen);
        person.arms[0].setAttribute('transform', `rotate(${n(A)}) scale(1 ${n(s0)})`);
        person.arms[1].setAttribute('transform', `rotate(${n(B)}) scale(1 ${n(s1)})`);
        const h0 = [-45 - 82 * s0 * Math.sin(A * rad), -180 + 82 * s0 * Math.cos(A * rad)];
        const h1 = [45 - 82 * s1 * Math.sin(B * rad), -180 + 82 * s1 * Math.cos(B * rad)];
        at = [h0[0] + lerp(0, 13, listen), h0[1] + lerp(10, -13, listen)];
        pad.setAttribute('visibility', gone ? 'hidden' : 'inherit');
        pen.setAttribute('visibility', gone ? 'hidden' : 'inherit');
        pad.setAttribute('transform', `translate(${n(at[0])} ${n(at[1])}) rotate(${n(lerp(A, -7, listen))})`);
        const turn = lerp(B, 38, listen) * rad;
        pen.setAttribute('transform', `translate(${n(h1[0] - 15 * Math.sin(turn))} ${n(h1[1] + 15 * Math.cos(turn))}) rotate(${n(turn / rad)})`);
        marks.forEach((mark, i) => mark.setAttribute('opacity', n(written[i] ?? 1)));
      },
    };
  }
  /* A figure, built around its feet; arms, legs and face are separate so it can act. The hero wears a suit and a blue tie;
     the people of his team are drawn the same way and are nobody in particular either. */
  function figure(parent, { tie = false, hair = 'short', cloth = { hatch: C.ink, gap: 3.2, weight: 1.25 }, smile = false, glasses = false, beard = false, trousers = cloth } = {}) {
    const g = group(parent);
    const limb = (x, y, d, opts) => { const inner = group(group(g, { transform: `translate(${x} ${y})` })); sketch(inner, d, opts); return inner; };
    const legs = [-1, 1].map(side => {
      const leg = limb(side * 16, -98, rrect(-12, -4, 24, 98, 9), trousers);
      sketch(leg, rrect(-15 + side * 5, 86, 34, 13, 6), { hatch: C.ink, gap: 2.2 });
      return leg;
    });
    const legGroup = legs.map(leg => leg.parentNode);
    sketch(g, rrect(-40, -194, 80, 104, 18), cloth);
    if (tie) {
      sketch(g, poly([[-13, -193], [13, -193], [0, -148]]), { width: 1.4 });
      sketch(g, poly([[-4.5, -190], [4.5, -190], [6.5, -150], [0, -138], [-6.5, -150]]), { fill: C.blue, width: 1.2 });
    } else sketch(g, 'M-12 -193Q0 -176 12 -193Z', { width: 1.3 });
    // The advisor wears a shirt, collar open and no tie: collar points, a placket down the front and its buttons.
    if (beard) {
      [-1, 1].forEach(side => sketch(g, poly([[side * 13, -194], [side * 2, -177], [side * 17, -171]]), { ...cloth, width: 1.3 }));
      stroke(g, 'M0 -176L0 -92', C.ink, 1.2);
      for (const y of [-160, -138, -116]) sketch(g, circle(0, y, 2.2), { width: 1 });
    }
    const head = group(group(g, { transform: 'translate(0 -224)' }));
    const ink = { hatch: C.ink, gap: 2.4, angle: 20, weight: 1.3 };
    if (hair === 'long') sketch(head, 'M-36 -6Q-44 30 -38 52L-24 50Q-28 20 -26 -6ZM36 -6Q44 30 38 52L24 50Q28 20 26 -6Z', ink);
    if (hair === 'bun') sketch(head, circle(0, -40, 13), ink);
    sketch(head, circle(0, 0, 35));
    if (hair === 'bald') stroke(head, 'M-30 -18Q0 -30 30 -18', C.ink, 1.4);
    // The advisor's hair (after the founder's photo, 2026-11-28): an ordinary short cut, a little fuller on top than the
    // others' and brushed to one side. It keeps close to the head: any higher and it reads as a big head of hair.
    else if (beard) sketch(head, 'M-34 -9Q-37 -27 -22 -35Q-2 -41 16 -37Q35 -30 34 -9Q26 -19 12 -22Q-10 -25 -34 -9Z', { ...ink, gap: 2 });
    else sketch(head, hair === 'long' ? 'M-34 -8A35 35 0 0 1 34 -8Q20 -22 4 -24Q-16 -22 -34 -8Z' : 'M-33 -12A35 35 0 0 1 33 -12Q16 -25 0 -20Q-18 -16 -33 -12Z', ink);
    const face = group(head);
    const eyes = [-1, 1].map(side => el('ellipse', { cx: side * 11.5, cy: 3, rx: 3.3, ry: 3.3, fill: C.ink }, face));
    if (glasses) el('path', { d: `${circle(-11.5, 3, 8)}${circle(11.5, 3, 8)}M-3.5 3L3.5 3`, fill: 'none', stroke: C.ink, 'stroke-width': 1.5 }, face);
    const line = { fill: 'none', stroke: C.ink, 'stroke-width': 1.8, 'stroke-linecap': 'round' };
    const mouth = el('path', { d: 'M-5 18Q0 20 5 18', ...line, opacity: smile ? 0 : 1 }, face);
    const grin = el('path', { d: beard ? 'M-6 17Q0 23 6 17' : 'M-8 15Q0 25 8 15', ...line, opacity: smile ? 1 : 0 }, face);
    if (beard) {
      // After the founder's photo (2026-11-28): dark, strong eyebrows, a full moustache, and a goatee on the chin only, not
      // along the jaw. A few pencil strokes each, nothing bushy.
      el('path', { d: 'M-19 -7Q-12 -11.5 -5 -7.5M5 -7.5Q12 -11.5 19 -7', fill: 'none', stroke: C.ink, 'stroke-width': 3.2, 'stroke-linecap': 'round' }, face);
      el('path', { d: 'M-10.5 14.5Q-5.5 8.5 0 11.5Q5.5 8.5 10.5 14.5', fill: 'none', stroke: C.ink, 'stroke-width': 3.8, 'stroke-linecap': 'round' }, face);
      sketch(face, 'M-7.5 23.5Q-9 33 0 36.5Q9 33 7.5 23.5Q0 26.5 -7.5 23.5Z', { fill: C.ink, hatch: C.ink, gap: 1.4, angle: 80, weight: 1.4, width: 1.2 });
    }
    const gasp = el('ellipse', { cx: 0, cy: 19, rx: 5, ry: 7, fill: C.ink, opacity: 0 }, face);
    const arms = [-1, 1].map(side => {
      const arm = limb(side * 45, -180, rrect(-10, -6, 20, 80, 9), cloth);
      sketch(arm, circle(0, 82, 10.5), { width: 1.5 });
      return arm;
    });
    return { g, legs, legGroup, head, face, eyes, mouth, grin, gasp, arms };
  }

  /* The one green on the site: the seal on the finished opinion. A sign that it is done, not a certificate. */
  function seal(parent, r) {
    const g = group(parent);
    sketch(g, circle(0, 0, r), { fill: C.green, stroke: C.green, hatch: '#165c39', gap: 5, angle: 50, weight: .8, width: 1.2 });
    el('path', { d: `M${-.42 * r} ${.02 * r}L${-.1 * r} ${.36 * r}L${.46 * r} ${-.34 * r}`, fill: 'none', stroke: C.paper, 'stroke-width': Math.max(2, r * .15), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
    return g;
  }
  /* The book as he holds it: a booklet with a blue ribbon and the green seal. */
  function booklet(parent) {
    sketch(parent, rrect(-20, -8, 40, 52, 3), { width: 1.4 });
    sketch(parent, poly([[-16, -8], [-9, -8], [-9, 44], [-16, 44]]), { fill: C.blue, width: 1 });
    seal(group(parent, { transform: 'translate(5 18)' }), 11);
  }

  /* Text: measured with a canvas, wrapped to a width, set as SVG text. */
  const measure = document.createElement('canvas').getContext('2d');
  function wrap(text, font, maxWidth) {
    measure.font = font;
    const lines = [];
    let line = '';
    for (const word of text.split(' ')) {
      const next = line ? `${line} ${word}` : word;
      if (line && measure.measureText(next).width > maxWidth) { lines.push(line); line = word; } else line = next;
    }
    lines.push(line);
    return lines;
  }
  function label(parent, text, x, y, style, attrs = {}) {
    const t = el('text', { x, y, style, ...attrs }, parent);
    t.textContent = text;
    return t;
  }
  /* A sheet of the consultation: a bar with its title and label, then whatever the caller draws. */
  function sheet(parent, w, h, title, tag) {
    const g = group(parent);
    sketch(g, rrect(0, 0, w, h, 4), { width: 1.7 });
    stroke(g, `M2 46L${w - 2} 46`, C.line, 1.4);
    label(g, title, 22, 30, `font:600 17px ${SANS};fill:${C.ink}`);
    if (tag) label(g, tag, w - 22, 30, `font:500 15px ${SANS};fill:${C.soft}`, { 'text-anchor': 'end' });
    return g;
  }
  /* A speech bubble; the origin is the tip of its tail, at the bottom left (or at the bottom right, mirrored). */
  function speech(parent, text, mirrored = false, t = 34) {
    const g = group(parent, { visibility: 'hidden' });
    measure.font = `italic 30px ${SERIF}`;
    const w = Math.ceil(measure.measureText(text).width) + 56;
    // t: how far along the body the tail stands, so a bubble can keep inside the picture and still point at its speaker.
    const inner = group(g, { transform: `translate(${mirrored ? t + 2 - w : -t - 2} -128)` });
    const x = v => (mirrored ? w - v : v);
    sketch(inner, poly([[x(t + 10), 80], [x(t), 126], [x(t + 70), 80]]), { width: 1.6 });
    sketch(inner, rrect(0, 0, w, 84, 26), { width: 1.6 });
    sketch(inner, poly([[x(t + 13), 78], [x(t + 6), 112], [x(t + 64), 78]]), { stroke: null });
    label(inner, text, w / 2, 43, `font:italic 30px ${SERIF};fill:${C.ink}`, { 'text-anchor': 'middle', 'dominant-baseline': 'central' });
    return g;
  }
  /* The bedroom of the first act: a bed under a window with the moon (in the film's own coordinates, ground at 643). */
  function drawBed(bed) {
    sketch(bed, rrect(236, 268, 132, 132, 5), { fill: C.blueSoft, hatch: C.blue, gap: 7, angle: 40, weight: .8 });
    stroke(bed, 'M302 270L302 398M238 334L366 334', C.ink, 1.5);
    sketch(bed, 'M322 288A17 17 0 1 0 344 312A13 13 0 1 1 322 288Z', { width: 1.2 });
    for (const [x, y] of [[262, 296], [280, 362], [348, 366], [256, 318]]) sketch(bed, circle(x, y, 2.6), { width: 1 });
    shade(bed, 250, 643, 215);
    sketch(bed, rrect(84, 612, 14, 30, 3), { hatch: C.soft, gap: 3 });
    sketch(bed, rrect(404, 612, 14, 30, 3), { hatch: C.soft, gap: 3 });
    sketch(bed, rrect(56, 468, 18, 148, 6), { hatch: C.soft, gap: 4 });
    sketch(bed, rrect(70, 574, 362, 42, 6), { hatch: C.soft, gap: 6, angle: 30 });
    sketch(bed, rrect(78, 544, 350, 34, 10));
    sketch(bed, rrect(90, 520, 104, 30, 13));
  }
  /* The safe blanket, laid over the sleeper. */
  const drawBlanket = top => sketch(top, 'M210 572L210 486Q211 462 238 461L410 457Q433 459 434 484L434 572Z', { fill: C.blueSoft, hatch: C.blue, gap: 9, angle: 60, weight: .9 });
  /* The fridge: a body, a red inside, a door that opens, the light in its gap, the rays and the ring of the burst. */
  function drawFridge(fridge) {
    shade(fridge, 830, 643, 95);
    const fridgeBody = group(fridge);
    sketch(fridgeBody, rrect(760, 330, 140, 310, 8));
    sketch(fridgeBody, rrect(769, 339, 122, 292, 4), { fill: C.red, stroke: C.ink, hatch: '#7d160a', gap: 7, angle: 70 });
    const gapLight = stroke(fridgeBody, 'M761 344L761 628', C.glow, 3.5);
    const door = group(fridgeBody);
    sketch(door, rrect(760, 330, 140, 310, 8));
    stroke(door, 'M762 432L898 432', C.ink, 1.6);
    sketch(door, rrect(771, 452, 9, 66, 4), { hatch: C.ink, gap: 2.5 });
    sketch(door, rrect(771, 366, 9, 40, 4), { hatch: C.ink, gap: 2.5 });
    sketch(door, 'M812 478L846 474L850 514L815 519Z', { width: 1.3 });
    stroke(door, 'M820 488L840 485M821 497L842 494M822 506L835 504', C.soft, 1.1);
    sketch(door, circle(831, 478, 4), { fill: C.blue, stroke: C.ink, width: 1 });
    const rays = group(fridge);
    for (const [a, b] of [[[752, 360], [724, 348]], [[751, 420], [718, 418]], [[752, 500], [722, 508]], [[752, 580], [726, 596]], [[780, 322], [770, 296]], [[832, 320], [834, 290]], [[884, 322], [896, 296]], [[908, 380], [934, 370]], [[908, 520], [936, 528]]]) stroke(rays, `M${a.join(' ')}L${b.join(' ')}`, C.glow, 3.6);
    return { fridgeBody, gapLight, door, rays };
  }
  /* "AI!" in red: a bubble with its tail to one side (dir 1 or -1). */
  function shout(parent, dir) {
    const g = group(parent, { visibility: 'hidden' });
    const inner = group(g);
    sketch(inner, poly([[-30 * dir, 28], [-46 * dir, 64], [2 * dir, 28]]), { fill: C.red, stroke: C.red, width: 1 });
    sketch(inner, rrect(-66, -46, 132, 78, 24), { fill: C.red, stroke: C.red, hatch: '#8f1c0c', gap: 8, angle: 60, weight: .8 });
    label(inner, 'AI!', 0, -7, `font:800 52px ${SANS};font-stretch:112%;fill:${C.paper}`, { 'text-anchor': 'middle', 'dominant-baseline': 'central' });
    return { g, inner };
  }
  /* A phone, in a hand: a smartphone that reads as one at this size (a dark body, a lit screen, the speaker and a camera dot). */
  function handset(arm) {
    const g = group(arm, { visibility: 'hidden', transform: 'translate(0 90) rotate(180)' });
    sketch(g, rrect(-12, -7, 24, 44, 5), { hatch: C.ink, gap: 1.8, width: 1.5 });
    sketch(g, rrect(-9, -1, 18, 30, 2), { fill: C.blueSoft, stroke: C.ink, width: 1 });
    stroke(g, 'M-4 -4L4 -4', C.paper, 1.6);
    sketch(g, circle(0, 33, 1.6), { fill: C.paper, stroke: null });
    return g;
  }
  /* Closed, the opinion is a book (its cover wording comes with the content). A real one: a back cover, a block of pages, a
     spine, a ribbon. The cover carries the seal only once the opinion has been sealed (the caller shows it); green is kept
     for the ending. */
  function drawBook(cover, ending) {
    const COVER = [250, 330];
    sketch(cover, rrect(16, 13, COVER[0], COVER[1], 5), { hatch: C.ink, gap: 3, angle: 30 });
    sketch(cover, rrect(9, 8, COVER[0] + 2, COVER[1] + 1, 3), { hatch: C.soft, gap: 2.2, angle: 0, weight: .8, width: 1.2 });
    sketch(cover, poly([[176, COVER[1] + 6], [196, COVER[1] + 6], [196, COVER[1] + 44], [186, COVER[1] + 34], [176, COVER[1] + 44]]), { fill: C.blue, width: 1.1 });
    sketch(cover, rrect(0, 0, COVER[0], COVER[1], 5), { width: 2 });
    sketch(cover, rrect(0, 0, 32, COVER[1], 4), { fill: C.blueSoft, hatch: C.blue, gap: 5, angle: 70, weight: 1 });
    stroke(cover, `M54 96L${COVER[0] - 22} 96`, C.ink, 1.4);
    stroke(cover, `M54 ${COVER[1] - 24}L${COVER[0] - 22} ${COVER[1] - 24}`, C.line, 1.2);
    // The title is fitted to the cover, whatever the words are.
    ending.book.forEach((line, k) => {
      const base = k ? 25 : 33, font = size => `${k ? 'italic' : '600'} ${size}px ${SERIF}`;
      measure.font = font(base);
      const size = Math.floor(base * Math.min(1, (COVER[0] - 54 - 26) / measure.measureText(line).width));
      label(cover, line, 54, k ? 176 : 142, `font:${font(size)};fill:${C.ink}`);
    });
    label(cover, ending.label, 54, 78, `font:500 12.5px ${SANS};fill:${C.soft}`);
    const coverSeal = seal(group(cover, { transform: `translate(${COVER[0] - 58} ${COVER[1] - 78}) rotate(-12)` }), 30);
    return { COVER, coverSeal };
  }
  return { sketch, stroke, shade, tickMark, verdictMark, pencil, rings, noter, figure, seal, booklet, measure, wrap, label, sheet, speech, drawBed, drawBlanket, drawFridge, shout, handset, drawBook };
}

/* After the green button of the story: the hero stands on the contact card with his book. Decoration only. */
export function drawGuest(container) {
  if (!container || container.firstChild) return;
  const svg = el('svg', { viewBox: '-70 -330 170 340', focusable: 'false' }, container);
  const { figure, booklet } = kit(svg);
  const guest = figure(svg, { tie: true, smile: true });
  guest.arms[1].setAttribute('transform', 'rotate(-152)');
  guest.arms[0].setAttribute('transform', 'rotate(7)');
  booklet(group(guest.arms[1], { transform: 'translate(0 96) rotate(180)' }));
}
