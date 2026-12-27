// The story as a small drawn film behind the home page's text, scrubbed by the scroll. Loaded on demand (wide screens, motion
// on); without it the page shows its flat sheets. It is a pencil drawing on cut-out paper: every shape is sketched by rough.js
// (one sure line that keeps still: founder, 2026-12-27, "a little tidier") and moved by one GSAP timeline. The little man in a suit stands for
// the visitor; he is nobody in particular. The solution is the advisor, drawn after the founder (short black hair, a small
// moustache and beard, no glasses): first on the phone, then in the room with a notebook, listening. He helps and leaves; the
// hero stays the hero and the last frame is his.
//
// Four acts. Timeline T: the index of the section whose top has passed the top of the screen, plus how far it has scrolled.
//   I    the good world
//        0 hero      asleep under a safe blanket, the moon in the window
//   II   the trouble
//        0.4         woken up; the market's papers stream past (level, each in its lane, behind everything), four stop in
//                    front of him in an even grid, each with a question in red pencil
//        1.6 to 2.3  the papers leave and it goes quiet. He walks over to the fridge, slower and slower; it trembles, it thumps,
//                    he flinches, looks back at us, reaches again
//        2.3 stawka  he opens it, and "AI!" bursts out at him; then it shouts from everywhere. Now the problem has a name
//   III  the solution (founder, 2026-11-28): quiet, a thought, a call, a meeting where he listens, something concrete for them
//        2.75 zwrot  the shouting stops, the papers are gone, the bedroom leaves. Alone, he thinks: "Muszę to uporządkować."
//                    He picks up the phone. The advisor answers and asks his three questions (they stack up over his
//                    cut-out, since they are his); each answer is ticked
//        4 spotkanie one scene, the meeting in the company (founder, 2026-11-27), under the title "Najpierw słucham."
//                    (2026-12-27; no projector, nobody presents): the call ends; the team comes in, the advisor comes with a
//                    notebook and a pencil, turns to them and asks one question. Then THEY speak, one after another; he
//                    looks at whoever speaks, nods, and writes. What he writes is shown large beside him, as the page of
//                    his notebook: each answer becomes a row of it. The notes become the opinion: the page folds back
//                    into the notebook, which is the book he hands over before he waves and goes
//   IV   the better world
//        5 koniec    the opinion opens on its verdict (you already may and now: blue ticks; put off: a clock; do not buy:
//                    a red cross; the camera steps back so that it can be read and keeps clear of the people) and
//                    gets its green seal, then closes into a book. No desk, no advisor: the hero stands in the middle
//                    with the book in his hand, his team around him celebrating; the camera closes in on him
//
// The timeline tweens plain state objects; the ticker turns the state into transforms. Ambient motion (breathing, blinking,
// trembling, panic) runs on the clock and is gated by the state, so the scroll only ever decides what happens, not how fast a hand shakes.
import gsap from 'gsap';
import { C, SERIF, SANS, clamp01, seg, lerp, rand, n, pulse, el, group, rrect, poly, circle, kit } from './film-kit.js';

export async function startFilm({ root, name, sections, papers, paperLabel, say, card: cardContent, slide: slideContent, ending, team: teamSays, talk }) {
  await Promise.all([`700 19px Archivo`, `800 52px Archivo`, `500 13px Archivo`, `italic 30px "Brygada 1918"`, `17px "Brygada 1918"`].map(f => document.fonts.load(f, 'AIąż?')));
  const svg = el('svg', { viewBox: '0 0 1000 800', preserveAspectRatio: 'xMaxYMid meet', focusable: 'false' });
  const { sketch, stroke, shade, tickMark, verdictMark, pencil, rings, noter, figure, seal, booklet, measure, wrap, label, sheet, speech, drawBed, drawBlanket, drawFridge, shout, handset, drawBook } = kit(svg);

  const defs = el('defs', {}, svg);
  const swarmLayer = group(svg);     // the market's stream of sheets: behind everything, so never on a face, a bubble or a text
  const world = group(svg);          // the room, seen by a camera (scale and shift)
  const front = group(svg);          // the four papers that can be read
  const top = group(svg);            // seen by the same camera as the room, but in front of the stream: sheets and speech

  // --- Act I, the bedroom: a bed on the left under a window with the moon, a fridge on the right. It leaves when order arrives.
  const bed = group(world);
  drawBed(bed);
  const manSlot = group(world);      // asleep, the man lies between the mattress and the blanket
  const bedTop = group(world);
  drawBlanket(bedTop);

  const fridge = group(world);
  const { fridgeBody, gapLight, door, rays } = drawFridge(fridge);

  // The burst itself: a ring of the fridge's light that runs out through the room.
  const blast = el('circle', { cx: 830, cy: 486, r: 10, fill: 'none', stroke: C.glow, visibility: 'hidden' }, fridge);

  // --- Acts III and IV. No furniture: people and what they hold.
  const day = group(group(world, { transform: 'translate(-226 0)' }), { visibility: 'hidden' });
  sketch(day, rrect(664, 120, 132, 132, 5));
  stroke(day, 'M730 122L730 250M666 186L794 186', C.ink, 1.5);
  sketch(day, circle(762, 154, 15), { width: 1.2, hatch: C.soft, gap: 4 });
  stroke(day, 'M762 130L762 124M782 138L787 133M738 154L732 154M743 138L738 133M786 154L792 154', C.ink, 1.3);
  // Everyone stands on the ground: a pencil shadow under each figure, moving with them.
  const teamShades = [0, 1, 2].map(() => shade(world, 0, 643, 50));
  const advisorShade = shade(world, 0, 643, 54);
  const manShade = shade(world, 0, 643, 58);
  const teamLayer = group(world);    // his team stands behind him: whoever has to pass him passes behind
  const manFront = group(world);     // once he is up, he stands in front of everything
  const hero = figure(manSlot, { tie: true });
  const man = hero.g;
  const team = [
    figure(teamLayer, { hair: 'long', cloth: { hatch: C.soft, gap: 5, angle: 40 }, smile: true }),
    figure(teamLayer, { hair: 'bald', glasses: true, cloth: { hatch: C.soft, gap: 4, angle: -60, weight: 1 }, smile: true }),
    figure(teamLayer, { hair: 'bun', cloth: { hatch: C.ink, gap: 6, angle: 10, weight: 1 }, smile: true }),
  ];
  // The advisor wears the site's blue: the colour that confirms and carries the offer.
  const blue = { hatch: C.blue, gap: 3.4, angle: -50, weight: 1.15 };
  const advisor = figure(world, { beard: true, smile: true, cloth: blue, trousers: { hatch: C.ink, gap: 3.2, weight: 1.25 } });
  // At the meeting he listens: a notebook and a pencil (see the kit).
  const notes = noter(advisor);
  // A phone, in a hand.
  const phone = handset(hero.arms[1]);
  // The other end of the call: the advisor in a round cut-out, phone at his ear.
  const VIG = [884, 462, 140];
  const vig = group(top, { visibility: 'hidden' });
  sketch(vig, circle(...VIG), { hatch: C.line, gap: 10, angle: -30, weight: .7, width: 1 });
  el('circle', { cx: VIG[0], cy: VIG[1], r: VIG[2] }, el('clipPath', { id: 'film-vig' }, defs));
  const caller = figure(group(group(vig, { 'clip-path': 'url(#film-vig)' }), { transform: `translate(${VIG[0]} ${VIG[1] + 262}) scale(1.3)` }), { beard: true, smile: true, cloth: blue });
  caller.legGroup.forEach(leg => leg.setAttribute('visibility', 'hidden'));
  handset(caller.arms[0]).setAttribute('visibility', 'visible');
  caller.arms[0].setAttribute('transform', 'rotate(186) scale(1 .54)');
  stroke(vig, circle(...VIG), C.ink, 2.6);
  // Who the advisor is (founder, 2026-12-27: the one caption in the drawing, his name, where the advisor appears). Plain
  // words in the site's sans, no frame. Under the cut-out it takes paper or ink by the ground behind it: the page turns
  // from blue to light while the call is still on, and the tick reads which of the two it is.
  const CAPTION = `font:600 23px ${SANS}`;
  const callName = label(vig, name, VIG[0], VIG[1] + VIG[2] + 32, CAPTION, { 'text-anchor': 'middle', 'dominant-baseline': 'central' });
  const ground = getComputedStyle(document.documentElement);
  const dark = () => {
    const raw = ground.getPropertyValue('--paper'), v = (raw.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
    if (v.length < 3) return false;
    const [r, g, b] = v.map(x => (x /= raw.includes('srgb') ? 1 : 255, x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4));
    return .2126 * r + .7152 * g + .0722 * b < .19;
  };
  // At the meeting it stands under his feet while he is in his place.
  const roomName = label(top, name, 0, 684, `${CAPTION};fill:${C.ink}`, { 'text-anchor': 'middle', 'dominant-baseline': 'central', opacity: 0 });
    // "z" over the sleeper: only ever seen on the blue of the first screen.
  const zs = [0, 1, 2].map(() => label(world, 'z', 0, 0, `font:italic 600 44px ${SERIF};fill:${C.paper}`, { 'text-anchor': 'middle' }));
  // On the phone, a few marks beside whoever is speaking.
  const talkMarks = [0, 1].map(() => stroke(top, 'M0 0L-22 -12M2 14L-24 14M0 28L-22 40', C.ink, 2.6));

  // --- What is said. "AI!" in red, from everywhere; the fridge first.
  const shoutPlan = [
    [[838, 470], [742, 392], 1.45, -1],
    [[250, 624], [300, 474], .9, 1],
    [[-190, 400], [120, 300], 1.0, 1],
    [[480, -330], [462, 168], 1.05, 1],
    [[1190, 660], [1000, 588], .85, -1],
    [[1150, -260], [930, 196], .78, -1],
  ];
  const shouts = shoutPlan.map(([, , , dir]) => shout(world, dir));

  // --- What the consultation is made of. The three questions of the first conversation are asked on the phone: they stack up
  // between the two of them, and each gets its tick when he has answered.
  const pills = cardContent.questions.map(question => {
    const g = group(top, { visibility: 'hidden' });
    measure.font = `italic 23px ${SERIF}`;
    const w = Math.ceil(measure.measureText(question).width) + 84;
    sketch(g, rrect(0, -27, w, 54, 27), { width: 1.6 });
    label(g, question, 60, 0, `font:italic 23px ${SERIF};fill:${C.ink}`, { 'dominant-baseline': 'central' });
    return { g, tick: tickMark(g, 20, 0, .9) };
  });
  // The page of the advisor's notebook, shown large beside him (never on a figure): what he writes while they speak. Where
  // the book is handed over, and the height of each row of the page.
  const SLIDE = [320, 216], SLIDE_AT = [1032, 318, 1.15], HANDOVER = [702, 528], rowY = i => 134 + i * 29;
  const slide = sheet(top, ...SLIDE, slideContent.title);
  rings(slide, SLIDE[0]);
  // Like a speech bubble, the page has a tail: it points at the notebook in his hands, so it reads as that page seen close.
  const tail = [(796 - SLIDE_AT[0]) / SLIDE_AT[2] + SLIDE[0] / 2, (506 - SLIDE_AT[1]) / SLIDE_AT[2] + SLIDE[1] / 2];
  sketch(slide, poly([[14, SLIDE[1] - 4], tail, [58, SLIDE[1] - 4]]), { width: 1.6 });
  sketch(slide, poly([[17, SLIDE[1] - 9], [lerp(36, tail[0], .86), lerp(SLIDE[1] - 9, tail[1], .86)], [54, SLIDE[1] - 9]]), { stroke: null });
  wrap(slideContent.heading, `600 22px ${SERIF}`, SLIDE[0] - 44).forEach((line, k) => label(slide, line, 22, 86 + k * 27, `font:600 22px ${SERIF};fill:${C.ink}`));
  // The rows of the page are what the team said, in his words: each is written in, from left to right, while its owner speaks.
  const slideRows = talk.tasks.map((task, i) => {
    const row = group(slide, { opacity: 0 });
    // A row as on the site's own sheets: a hairline above, a blue serif numeral, the note in words. No bullet points.
    const reveal = el('rect', { x: 46, y: rowY(i) - 13, width: 0, height: 27 }, el('clipPath', { id: `film-row${i}` }, defs));
    measure.font = `600 17px ${SANS}`;
    const size = Math.min(17, 17 * (SLIDE[0] - 48 - 20) / measure.measureText(task).width), width = measure.measureText(task).width * size / 17;
    stroke(row, `M22 ${rowY(i) - 15}L${SLIDE[0] - 22} ${rowY(i) - 15}`, C.line, 1);
    label(row, String(i + 1), 24, rowY(i), `font:500 20px ${SERIF};fill:${C.blue}`, { 'dominant-baseline': 'central' });
    label(row, task, 48, rowY(i), `font:600 ${n(size)}px ${SANS};fill:${C.ink}`, { 'dominant-baseline': 'central', 'clip-path': `url(#film-row${i})` });
    return { row, reveal, width };
  });
  // The pencil that writes on the large page: the same one he holds, seen as close as the page is.
  const writer = pencil(slide, 2.3);
  // The opinion, open on its verdict (a labelled example): what to do now, what to put off, what not to buy.
  // Since 2026-12-27 it opens with a fourth group, "Już możecie", as the sample opinion does: a blue tick and a blue label.
  const COMP = [470, 0], COMPK = 1.44, COMP_AT = [1042, 235];
  const comp = group(top);
  const compRows = [];
  {
    let y = 98;
    const rows = ending.rows.map(row => { const lines = wrap(row.text, `17px ${SERIF}`, COMP[0] - 96); const from = y; y += 44 + lines.length * 22; return { row, lines, from }; });
    // Room under the last row for the seal: it never lands on the words of the verdict.
    COMP[1] = y + 60;
    sheet(comp, ...COMP, ending.title, ending.label);
    label(comp, ending.part, 22, 72, `font:500 15px ${SANS};letter-spacing:.04em;fill:${C.soft}`);
    const extra = rows.length - 3;   // the groups before "Teraz": what they may already do
    rows.forEach(({ row, lines, from }, i) => {
      label(comp, row.label, 66, from + 10, `font:700 17px ${SANS};fill:${i < extra ? C.blue : C.ink}`, { 'dominant-baseline': 'central' });
      lines.forEach((line, k) => label(comp, line, 66, from + 35 + k * 22, `font:17px ${SERIF};fill:${C.ink}`, { 'dominant-baseline': 'central' }));
      if (i < rows.length - 1) stroke(comp, `M22 ${from + 30 + lines.length * 22}L${COMP[0] - 22} ${from + 30 + lines.length * 22}`, C.line, 1);
      compRows.push({ y: from + 10, tick: verdictMark(comp, 24, from + 10, Math.max(0, i - extra)) });
    });
  }
  const compSeal = seal(group(comp), 32);
  // Closed, the opinion is a book (cover wording in `ending.book`). A real one: a back cover, a block of pages, a spine, a ribbon.
  const cover = group(top, { visibility: 'hidden' });
  const { COVER, coverSeal } = drawBook(cover, ending);
  // The meeting is a conversation in which he listens: the advisor asks once, each of them answers about their own work,
  // and what they say is written down, row by row. (Until 2026-12-27 a small sheet also flew from each speaker to the
  // notebook; nobody could read it, so it is gone.)
  const lines = [speech(top, talk.ask, true), ...talk.answers.map((text, i) => speech(top, text, i > 1))];
  const bubble = speech(top, say);
  // The first of the two stands over its speaker with the tail under its right part, so both keep inside the picture.
  const teamBubbles = teamSays.map((text, i) => speech(top, text, i % 2 === 0, i ? 62 : 290));

  // --- The market's papers: a stream of small sheets, and four that can be read.
  // The small sheets belong to the trouble only (founder, 2026-11-28): they stream past and are gone when the shouting stops.
  // Nothing of the market hangs over him afterwards. Until then they gathered into a red cloud that the work quieted part by part.
  // Tidier since 2026-12-27: fewer of them (22, were 24), each in its own lane, flying level from left to right with a
  // slight sway; they do not tumble. In the market scene the lanes run between and under the four papers.
  const N = 22;
  const LANES = [[271, 558, 618, 676], [28, 118, 212, 304, 398, 486, 572, 664]];
  const sheets = Array.from({ length: N }, (_, i) => {
    const g = group(swarmLayer);
    sketch(g, rrect(-17, -22, 34, 44, 2), { width: 1.4 });
    stroke(g, `M-10 -11L${4 + rand(i) * 6} -11M-10 -3L10 -3M-10 5L${rand(i + 9) * 9} 5`, C.soft, 1);
    return g;
  });
  // The four that can be read lie in an even grid: one size, one gap, a slight tilt. What kind of paper each is stands
  // in its bar, large enough to read.
  const PW = 292;
  const claims = papers.map(paper => wrap(paper.claim, `700 19px ${SANS}`, PW - 44));
  const PH = 40 + 30 + Math.max(...claims.map(lines => lines.length)) * 24 + 12 + 42;
  const homes = [[66, 24, -1.4], [396, 24, 1.1], [66, PH + 78, 1.1], [396, PH + 78, -1.4]];
  const big = papers.map((paper, i) => {
    const g = group(front);
    const lines = claims[i], h = PH;
    sketch(g, rrect(0, 0, PW, h, 3), { width: 1.6 });
    stroke(g, `M2 40L${PW - 2} 40`, C.line, 1.3);
    label(g, paper.kind, 16, 27, `font:600 18px ${SANS};fill:${C.ink}`);
    label(g, paperLabel, PW - 16, 27, `font:500 14px ${SANS};fill:${C.soft}`, { 'text-anchor': 'end' });
    lines.forEach((line, k) => label(g, line, 16, 70 + k * 24, `font:700 19px ${SANS};font-stretch:108%;fill:${C.ink}`));
    // The pencil's question is written from left to right: a clip that widens.
    const clip = el('clipPath', { id: `film-q${i}` }, defs);
    const reveal = el('rect', { x: 0, y: h - 48, width: 0, height: 48 }, clip);
    const query = group(g, { 'clip-path': `url(#film-q${i})` });
    stroke(query, `M16 ${h - 44}L${PW - 16} ${h - 44}`, C.line, 1);
    label(query, `?  ${paper.query}`, 16, h - 17, `font:italic 21px ${SERIF};fill:${C.red}`);
    return { g, h, reveal };
  });

  // --- State and timeline. Positions on the timeline are values of T.
  const S = {
    cs: 1.45, cx: 138, cy: -208,
    mx: 400, my: 520, mr: -90, faceX: 0, faceY: 0, eye: .1, walk: 0, reach: 0, startle: 0,
    zs: 1, bl: 1, puzzled: 0, panic: 0, decide: 0, hint: 0, thump: 0, storm: 0, door: 1,
    bedX: 0, fridgeX: 0, room: 1, stream: 0, say: 0, shake: 0, ring: 0,
    call: 0, vig: 0, talk: 0, pills: 1, q0: 0, q1: 0, q2: 0, t0: 0, t1: 0, t2: 0,
    meet: 0, slideS: 0, bind: 0, bk: 0, pass: 0, big: 0, hold: 0,
    comp: 0, c0: 0, c1: 0, c2: 0, c3: 0, seal: 0, smile: 0, day: 0, cheer: 0, b0: 0, b1: 0,
  };
  const P = homes.map(([, y, r], i) => ({ x: -1000 - i * 130, y: y - 50, r: r - 22, q: 0 }));
  const H = shoutPlan.map(() => ({ s: 0, k: 0, d: 0 }));
  // His team: where each one stands, how far through their walk they are, how far their task is on its way to the slide.
  const M = [{ x: -700, walk: 0 }, { x: -820, walk: 0 }, { x: -940, walk: 0 }];
  const L = lines.map(() => ({ on: 0 }));
  // The advisor in the room, and on the phone.
  const V = { x: 1700, walk: 0, listen: 0, give: 0, wave: 0, bye: 0, name: 0 };
  // How far each row of the notes is written.
  const W = talk.tasks.map(() => ({ w: 0 }));
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'sine.inOut' } });
  const at = (t, d, vars, target = S) => tl.to(target, { duration: d, ...vars }, t);
  const pop = 'back.out(2)';

  // Act I. Close on the sleeper.
  at(.3, .14, { zs: 0 });
  at(.36, .1, { eye: 1 });
  at(.42, .28, { bl: .2 });
  at(.42, .48, { mx: 500, mr: 0 });
  at(.42, .2, { my: 462, ease: 'sine.out' });
  at(.62, .28, { my: 640, ease: 'sine.in' });
  // Act II. The camera backs away for the market: papers stream past, four stop, the pencil asks; he looks from one to the next.
  at(.55, .55, { cs: .7, cx: 164, cy: 322 });
  at(.62, .5, { stream: 1 });
  at(1.0, .2, { puzzled: 1 });
  at(1.52, .1, { puzzled: 0 });
  big.forEach((_, i) => {
    const t0 = .86 + i * .1, [x, y, r] = homes[i];
    at(t0, .2, { x, y, r, ease: 'power2.out' }, P[i]);
    at(t0 + .34, .09, { q: 1, ease: 'none' }, P[i]);
    at(1.58 + i * .03, .17, { y: -460, r: r + (i % 2 ? 14 : -14), ease: 'power2.in' }, P[i]);
  });
  // Quiet. He walks over to the fridge, slower with every step; the camera closes in and keeps closing.
  at(1.58, .2, { stream: 0 });
  at(1.58, .08, { faceX: 8 });
  at(1.62, .38, { cs: .92, cx: 38, cy: 118 });
  at(1.62, .37, { mx: 652, walk: 1, ease: 'sine.out' });
  // The camera closes in only a little (founder, 2026-12-27: the room is never empty): the bed, the window, he and the
  // fridge all stay whole in the picture, from the market to the end of the storm.
  at(1.7, .3, { hint: .45 });
  at(2.0, .27, { cs: 1.02, cx: 30, cy: 48, hint: 1, ease: 'none' });
  // He reaches; it thumps; he flinches, looks back at us, and reaches again.
  at(2.03, .05, { reach: 1 });
  at(2.09, .012, { thump: 1, ease: 'power2.out' });
  at(2.102, .04, { thump: 0 });
  at(2.09, .03, { reach: 0, startle: 1, mx: 628, ease: 'power2.out' });
  at(2.13, .03, { faceX: -8 });
  at(2.17, .04, { faceX: 8, startle: 0 });
  at(2.19, .05, { reach: 1, mx: 652 });
  // He opens it. What jumps out throws him back; then it shouts from everywhere.
  const BURST = 2.29;
  at(2.245, .045, { door: -.3, ease: 'power2.out' });
  at(BURST, .05, { hint: 0, reach: 0 });
  // The peak of the story is felt: the picture shakes for a moment and a ring of light runs out from the fridge.
  at(BURST, .012, { shake: 1, ease: 'power2.out' });
  at(BURST + .012, .07, { shake: 0 });
  at(BURST, .1, { ring: 1, ease: 'power2.out' });
  at(BURST, .08, { storm: 1, panic: 1 });
  at(BURST, .11, { mx: 556, ease: 'power2.out' });
  at(BURST - .01, .14, { cs: .85, cx: 92, cy: 176, ease: 'power2.out' });
  at(BURST + .04, .12, { stream: 1 });
  at(BURST + .1, .1, { faceX: 0 });
  H.forEach((h, i) => {
    const t0 = i ? BURST + .04 + i * .035 : BURST;
    at(t0, .1, { s: 1, ease: 'back.out(2.4)' }, h);
    at(t0, .1, { k: 1, ease: 'power2.out' }, h);
    // The shouting ends in one go, before the room leaves: no bubble is left hanging over an empty place.
    at(2.77, .09, { d: 1, ease: 'power2.in' }, h);
  });
  // Act III (founder, 2026-11-28). The shouting stops, the papers are gone and the bedroom leaves: nothing is left on the screen
  // but him. In that quiet he thinks about what he wants to do with it, and only then says so. Then he gets in touch.
  at(2.74, .16, { panic: 0 });
  at(2.92, .28, { cs: 1, cx: -140, cy: 80 });
  at(2.77, .1, { stream: 0 });
  at(2.82, .18, { storm: 0 });
  at(2.86, .14, { door: 1 });
  at(2.9, .2, { bedX: -900, fridgeX: 900, ease: 'power2.in' });
  at(2.96, .14, { mx: 400, walk: 2 });
  at(3.1, .04, { decide: 1 });
  at(3.11, .03, { say: 1, ease: pop });
  at(3.22, .03, { say: 0 });
  at(3.23, .04, { decide: 0 });
  // He picks up the phone. The advisor answers, and asks his three questions; each answer gets its tick.
  at(3.27, .05, { call: 1, faceX: 6 });
  at(3.33, .05, { vig: 1, ease: pop });
  at(3.4, .21, { talk: 3, ease: 'none' });
  [0, 1, 2].forEach(i => {
    at(3.4 + i * .07, .02, { [`q${i}`]: 1, ease: pop });
    at(3.445 + i * .07, .016, { [`t${i}`]: 1, ease: 'none' });
  });
  // The screen of the turn leaves; the camera settles for the meeting.
  at(3.8, .2, { cs: .86, cx: -65, cy: 150 });
  at(3.9, .06, { pills: 0 });
  // The call was short. A wave, and it ends.
  at(4.0, .03, { bye: 1 }, V);
  at(4.045, .03, { vig: 0, ease: 'power2.in' });
  at(4.07, .03, { call: 0, faceX: 0 });
  // One scene, the meeting in the company (the screen is 360vh, so 0.01 here is about 3.6vh of scroll): the team comes in
  // while the call is still ending, the advisor comes with his notebook and turns to them. He asks once; then each of them
  // says how they work, and he listens and writes: every answer becomes a row of his notes, shown large beside him. Each
  // bubble stays for about a quarter of a screen, and the finished page, with all three rows on it, is then held for over a
  // third of a screen before it folds away (a screen finishes its own animation and is held before anything leaves).
  // Everyone has room: nobody's arm lies on a neighbour, and the page of notes stands clear of the advisor's head.
  at(4.07, .08, { mx: 603, walk: 3 });
  at(4.04, .08, { x: 219, walk: 1, ease: 'sine.out' }, M[0]);
  at(4.046, .08, { x: 345, walk: 1, ease: 'sine.out' }, M[1]);
  at(4.052, .08, { x: 471, walk: 1, ease: 'sine.out' }, M[2]);
  at(4.085, .08, { x: 772, walk: 1, ease: 'sine.out' }, V);
  at(4.15, .02, { meet: 1, faceX: 6 });
  at(4.165, .025, { listen: 1 }, V);
  at(4.165, .02, { name: 1 }, V);
  at(4.775, .015, { name: 0 }, V);
  at(4.172, .03, { slideS: 1, ease: 'back.out(1.2)' });
  const speak = (i, from, to) => { at(from, .018, { on: 1, ease: pop }, L[i]); at(to, .012, { on: 0 }, L[i]); };
  speak(0, 4.2, 4.265);
  [0, 1, 2].forEach(i => {
    const t0 = 4.277 + i * .078;
    speak(i + 1, t0, t0 + .068);
    at(t0 + .042, .022, { w: 1, ease: 'none' }, W[i]);
  });
  // What they said becomes the opinion: the large page folds back into the notebook in his hands, and the notebook is the
  // book he hands over. Then the picture is held until the screen is released (at 4.72).
  // The change is seen, in one place: the page comes down into the notebook, the notebook in his hands grows into the book,
  // and only then does he hold it out.
  at(4.595, .03, { bind: 1 });
  at(4.622, .01, { slideS: 0, ease: 'power2.in' });
  at(4.618, .028, { bk: 1, ease: pop });
  at(4.65, .03, { give: 1 }, V);
  at(4.65, .03, { pass: 1 });
  at(4.65, .02, { listen: 0 }, V);
  at(4.66, .02, { meet: 0 });
  at(4.665, .03, { smile: 1, faceX: 6 });
  // The work is theirs now: a wave, and the advisor goes.
  at(4.79, .03, { hold: 1 });
  at(4.79, .03, { give: 0, wave: 1 }, V);
  at(4.83, .11, { x: 1900, walk: 2, ease: 'power1.in' }, V);
  at(4.87, .04, { faceX: 0 });
  // Act IV. The opinion opens on its verdict: what to do now, what to put off, what not to buy. It gets its seal.
  // The camera steps back for it: four groups of the verdict have to be read comfortably, and the sheet keeps clear of him.
  at(4.95, .09, { cs: .74, cx: -46, cy: 226 });
  at(5.0, .05, { big: 1 });
  at(5.04, .05, { comp: 1 });
  compRows.forEach((_, i) => at(5.11 + i * .105 / compRows.length, .02, { [`c${i}`]: 1, ease: 'none' }));
  at(5.215, .03, { seal: 1, ease: 'back.out(2.6)' });
  // The sealed opinion is held (over half a screen of scroll: it is the frame with the most to read). Then it closes into a book
  // again and comes back to his hand. He stands in the middle, his team gathers round and they celebrate. The camera closes
  // in on him.
  at(5.39, .03, { comp: 0 });
  // He stays where he is. Two of his team close up on his left; the third walks round behind him to his right, a moment
  // before the others move, so she passes him once and cleanly.
  at(5.4, .07, { x: 838, walk: 2, ease: 'sine.inOut' }, M[2]);
  at(5.42, .06, { x: 308, walk: 2 }, M[0]);
  at(5.42, .06, { x: 447, walk: 2 }, M[1]);
  at(5.46, .055, { big: 0 });
  at(5.51, .035, { day: 1, ease: 'back.out(1.6)' });
  at(5.525, .05, { cheer: 1, ease: pop });
  at(5.48, .1, { cs: 1, cx: -159, cy: 80 });
  at(5.555, .035, { b0: 1, ease: pop });
  at(5.585, .035, { b1: 1, ease: pop });

  root.appendChild(svg);
  const lastSection = sections[sections.length - 1];
  const cam = { s: 1, x: 0, y: 0 };
  const set = (node, value) => node.setAttribute('transform', value);
  const show = (node, on) => node.setAttribute('visibility', on ? 'visible' : 'hidden');
  /* A sheet about its own centre: upright (lie 0) or lying flat (lie 1). */
  const place = (node, [w, h], x, y, lie, scale, rot = 0) => set(node, `translate(${n(x)} ${n(y)}) matrix(1 0 ${n(-.6 * lie)} ${n(lerp(1, .42, lie))} 0 0) rotate(${n(rot)}) scale(${n(Math.max(.0001, scale))}) translate(${-w / 2} ${-h / 2})`);
  let T = -1, shown = '', last = performance.now(), slot = manSlot;
  const start = last;

  function timeline() {
    let value = 0;
    for (let i = 0; i < sections.length; i++) {
      const r = sections[i].getBoundingClientRect();
      if (r.top > 0) break;
      value = i + clamp01(-r.top / r.height);
    }
    return value;
  }
  function tick() {
    const target = timeline();
    // Follow the scroll with a short, frame-rate independent lag, so a slow machine is not left behind.
    const now = performance.now(), dt = Math.min(.1, (now - last) / 1000);
    last = now;
    T = T < 0 ? target : T + (target - T) * (1 - Math.exp(-dt * 10));
    // The film ends with the last screen of the story and scrolls away with it.
    const vh = window.innerHeight, bottom = lastSection.getBoundingClientRect().bottom;
    const shift = bottom < vh ? `translateY(${Math.round(bottom - vh)}px)` : '';
    if (shift !== shown) { root.style.transform = shift; shown = shift; }
    if (bottom <= 0) return;
    tl.time(Math.min(T, tl.duration()));
    const time = (now - start) / 1000;

    cam.s = S.cs; cam.x = S.cx + Math.sin(time * 61) * S.shake * 9; cam.y = S.cy + Math.cos(time * 53) * S.shake * 7;
    // Everyone blinks, each in their own time.
    const blink = i => ((time * (.27 + i * .031) + i * .37) % 1 < .034 ? .12 : 1);
    const view = `translate(${n(cam.x)} ${n(cam.y)}) scale(${n(cam.s)})`;
    set(world, view);
    set(top, view);

    // The bedroom. Asleep, the blanket breathes.
    const roomOn = S.bedX > -890;
    show(bed, roomOn && S.room > .01); show(bedTop, roomOn && S.room > .01); show(fridge, roomOn);
    bed.setAttribute('opacity', n(S.room)); bedTop.setAttribute('opacity', n(S.room));
    set(bed, `translate(${n(S.bedX)} 0)`);
    set(bedTop, `translate(${n(S.bedX)} 572) scale(1 ${n(S.bl * (1 + S.zs * Math.sin(time * 1.9) * .025))}) translate(0 -572)`);
    const tremble = Math.sin(time * 34) * (S.hint * 1.1 + S.storm * .5);
    set(fridge, `translate(${n(S.fridgeX)} ${n(-S.thump * 16)})`);
    set(fridgeBody, `rotate(${n(tremble + S.thump * 3)} 830 640)`);
    set(door, `translate(900 0) skewY(${n((1 - S.door) * -5)}) scale(${n(S.door)} 1) translate(-900 0)`);
    gapLight.setAttribute('opacity', n(S.hint * (.55 + .45 * Math.sin(time * 9))));
    rays.setAttribute('opacity', n(Math.max(seg(S.hint, .4, 1) * (.5 + .5 * Math.sin(time * 11)), S.thump, S.storm)));
    show(blast, S.ring > .001 && S.ring < .999);
    blast.setAttribute('r', n(60 + S.ring * 560));
    blast.setAttribute('stroke-width', n(2 + (1 - S.ring) * 9));
    blast.setAttribute('opacity', n((1 - S.ring) * .8));
    // The window of the day arrives whole, in one small pop: half-faded it read as an empty table.
    show(day, S.day > .01);
    set(day, `translate(730 186) scale(${n(Math.max(.0001, S.day))}) translate(-730 -186)`);

    // Who of the team is speaking (the advisor listens to them), and how far the pencil is through a row.
    const speaker = [0, 1, 2].find(i => L[i + 1].on > .5) ?? -1, heard = Math.max(0, ...[1, 2, 3].map(i => clamp01(L[i].on)));
    const writing = Math.max(...W.map(w => pulse(w.w, 0, 1)));

    // The man.
    const stride = Math.sin(S.walk * Math.PI * 8), panic = S.panic, awake = seg(S.mr, -60, 0), walking = S.walk % 1 !== 0;
    const mx = S.mx + panic * Math.sin(time * 21) * 2.5, my = S.my - Math.abs(stride) * 5 * (walking ? 1 : 0);
    set(man, `translate(${n(mx)} ${n(my)}) rotate(${n(S.mr + panic * Math.sin(time * 9) * 2.5)}) scale(1 ${n(1 - panic * .05)})`);
    const want = S.mr > -45 ? manFront : manSlot;
    if (want !== slot) { slot = want; slot.appendChild(man); }
    set(manShade, `translate(${n(mx)} 0)`);
    manShade.setAttribute('opacity', n(.3 * awake * (1 - Math.abs(S.my - 640) / 180)));
    hero.legs.forEach((leg, i) => set(leg, `rotate(${n((i ? 1 : -1) * stride * 24)})`));
    const look = S.puzzled * Math.sin(time * 1.5) * 8 + panic * Math.sin(time * 2.6) * 9;
    // At the meeting he listens too: he turns to whoever of his team is speaking.
    set(hero.face, `translate(${n(S.faceX * (1 - 2 * heard) + look)} ${n(S.faceY + panic * -2)})`);
    set(hero.head, `rotate(${n(S.puzzled * Math.sin(time * 1.5 + .6) * 5)})`);
    const wide = Math.max(panic, S.startle);
    hero.eyes.forEach(eye => { eye.setAttribute('ry', n(3.3 * S.eye * (1 + wide * .5) * (wide > .1 ? 1 : blink(0)))); eye.setAttribute('rx', n(3.3 * (1 + wide * .35))); });
    hero.mouth.setAttribute('opacity', n((1 - panic) * (1 - S.smile)));
    hero.grin.setAttribute('opacity', n(S.smile));
    hero.gasp.setAttribute('opacity', n(panic));
    show(phone, S.call > .5);
    hero.arms.forEach((arm, i) => {
      const side = i ? -1 : 1; // positive turns clockwise: the left arm swings out to the left
      const swing = walking ? -stride * 14 * (i ? (1 - S.reach) * (1 - S.hold) : 1) : 0;
      const acting = i
        ? -S.reach * 76 - S.decide * 168 * (1 - S.call) - S.startle * 30 - S.call * 179 - S.hold * 150 * (1 - S.big) - S.cheer * (1 - S.hold) * 128
        : S.decide * 10 + S.startle * 30 + S.cheer * (161 + Math.sin(time * 6 + 2) * 6);
      set(arm, `rotate(${n(side * (7 + S.puzzled * 24 + panic * (150 + Math.sin(time * 13 + i) * 9)) + acting + swing)}) scale(1 ${n(i ? lerp(1, .54, S.call) : 1)})`);
    });
    zs.forEach((z, i) => {
      const u = (time * .3 + i / 3) % 1;
      set(z, `translate(${n(196 + u * 46)} ${n(478 - u * 96)}) scale(${n(.45 + u * .7)})`);
      z.setAttribute('opacity', n(S.zs * Math.sin(u * Math.PI)));
    });

    // His team: they walk in, speak, and stay.
    team.forEach((member, i) => {
      const m = M[i], on = m.x > -650 && m.x < 1650;
      show(member.g, on); show(teamShades[i], on);
      if (!on) return;
      set(teamShades[i], `translate(${n(m.x)} 0)`);
      member.eyes.forEach(eye => eye.setAttribute('ry', n(3.3 * blink(i + 1))));
      // Each walks at their own step, so the three do not move as one mechanism; the stride eases in and out.
      const f = m.walk % 1, going = f !== 0, step = Math.sin(f * Math.PI * 6 + i * 1.2) * Math.min(1, f * 8, (1 - f) * 8);
      const bob = going ? Math.abs(step) * 5 : Math.sin(time * 1.6 + i * 2) * 1.2 + S.cheer * Math.abs(Math.sin(time * 4 + i)) * 4;
      set(member.g, `translate(${n(m.x)} ${n(640 - bob)}) scale(${[.95, .97, .92][i]})`);
      member.legs.forEach((leg, k) => set(leg, `rotate(${n(going ? (k ? 1 : -1) * step * 22 : 0)})`));
      // Whoever speaks talks with a hand, in front of themselves: nobody's hand lands on a neighbour. Cheering, the arms
      // go nearly straight up for the same reason.
      const says = clamp01(L[i + 1].on);
      member.arms.forEach((arm, k) => set(arm, `rotate(${n((k ? -1 : 1) * (4 + S.cheer * (164 + Math.sin(time * 6 + i * 2 + k) * 6) - (k ? says * (24 + Math.sin(time * 7) * 9) : 0)) + (going ? -step * 12 : 0))})`));
      // At the meeting everyone looks at whoever speaks (the speaker at the advisor); otherwise at the hero.
      set(member.face, `translate(${m.x < (S.meet > .5 ? (speaker >= 0 && speaker !== i ? M[speaker].x : V.x) : S.mx) ? 5 : -5} 0)`);
    });
    // The advisor in the room: he walks in with his notebook, listens and writes, hands the book over, waves and goes.
    {
      const here = V.x < 1650, step = Math.sin(V.walk * Math.PI * 6), going = V.walk % 1 !== 0;
      show(advisor.g, here); show(advisorShade, here);
      set(advisorShade, `translate(${n(V.x)} 0)`);
      advisor.eyes.forEach(eye => eye.setAttribute('ry', n(3.3 * blink(4))));
      caller.eyes.forEach(eye => eye.setAttribute('ry', n(3.3 * blink(5))));
      set(advisor.g, `translate(${n(V.x)} ${n(640 - (going ? Math.abs(step) * 5 : Math.sin(time * 1.4)))})`);
      advisor.legs.forEach((leg, k) => set(leg, `rotate(${n(going ? (k ? 1 : -1) * step * 22 : 0)})`));
      notes.pose(7 + V.give * 62 + (going ? -step * 12 : 0), -7 - V.wave * (150 + Math.sin(time * 9) * 14) + (going && !V.wave ? -step * 12 : 0), V.listen, writing, time, W.map(w => w.w), S.bk > .5);
      // He faces the team. While one of them speaks he nods; while he writes he looks down at the page.
      const nod = heard * (1 - writing) * (.5 + .5 * Math.sin(time * 5.2)) * 2.4;
      set(advisor.face, `translate(${V.wave ? 3 : -5 - heard} ${n(V.listen * (nod + writing * 4))})`);
    }
    // The phone call: the advisor in his cut-out, the three questions stacking up between them, a tick for each answer.
    const ring = Math.max(0, S.vig);
    show(vig, ring > .001);
    set(vig, `translate(${VIG[0]} ${VIG[1]}) scale(${n(Math.max(.0001, ring))}) translate(${-VIG[0]} ${-VIG[1]})`);
    if (ring > .001) callName.style.fill = dark() ? C.paper : C.ink;
    roomName.setAttribute('opacity', n(V.name));
    roomName.setAttribute('x', n(V.x));
    set(caller.arms[1], `rotate(${n(-7 - V.bye * (150 + Math.sin(time * 9) * 14))})`);
    set(caller.face, 'translate(-5 1)');
    const turn = S.talk % 1, speaking = S.talk > 0 && S.talk < 3;
    talkMarks.forEach((marks, i) => {
      set(marks, i ? `translate(${VIG[0] - 62} ${VIG[1] - 96})` : `translate(${n(S.mx - 52)} 404)`);
      marks.setAttribute('opacity', n(speaking ? (i ? pulse(turn, 0, .4) : pulse(turn, .4, .9)) : 0));
    });
    pills.forEach(({ g, tick: mark }, i) => {
      const on = Math.max(0, S[`q${i}`]) * S.pills;
      show(g, on > .001);
      // They are his questions: they stack up over the advisor's cut-out, not over the hero.
      set(g, `translate(${VIG[0] - 150} ${150 + i * 62}) scale(${n(Math.max(.0001, on) * .9)})`);
      mark.setAttribute('stroke-dashoffset', n(1 - S[`t${i}`]));
    });

    // The four papers that can be read.
    big.forEach(({ g, h, reveal }, i) => {
      const p = P[i];
      show(g, p.y > -455);
      set(g, `translate(${n(p.x)} ${n(p.y)}) rotate(${n(p.r)} ${PW / 2} ${h / 2})`);
      reveal.setAttribute('width', n(p.q * PW));
    });

    // "AI!" from everywhere.
    shouts.forEach(({ g, inner }, i) => {
      const [from, to, size] = shoutPlan[i], h = H[i];
      const scale = Math.max(0, h.s * (1 - h.d)) * size;
      show(g, scale > .001);
      set(g, `translate(${n(lerp(from[0], to[0], h.k))} ${n(lerp(from[1], to[1], h.k) + h.d * 40)}) scale(${n(scale)})`);
      set(inner, `rotate(${n(Math.sin(time * 4 + i * 1.3) * 5)}) scale(${n(1 + Math.sin(time * 7 + i * 2.1) * .06)})`);
    });
    // Who says what, where: each above their own head, one at a time.
    [[V.x - 6, 384], [M[0].x + 8, 388], [M[1].x + 8, 386], [M[2].x - 6, 390]].forEach(([x, y], i) => {
      const on = Math.max(0, L[i].on);
      show(lines[i], on > .001);
      set(lines[i], `translate(${n(x)} ${y}) scale(${n(Math.max(.0001, on) * .75)})`);
    });
    // Where the notebook is, in the room: the small sheets fly to it, and the large page folds back into it.
    const pad = [V.x + notes.at()[0], 640 + notes.at()[1]];
    slideRows.forEach((_, i) => {
      slideRows[i].row.setAttribute('opacity', n(seg(W[i].w, 0, .12)));
      slideRows[i].reveal.setAttribute('width', n(W[i].w * (slideRows[i].width + 6)));
    });
    // The pencil on the large page keeps to the end of the row being written.
    const row = W.findIndex(w => w.w > 0 && w.w < 1);
    show(writer, row >= 0);
    if (row >= 0) set(writer, `translate(${n(50 + W[row].w * slideRows[row].width + Math.sin(time * 27) * 2)} ${n(rowY(row) + 5 - Math.abs(Math.sin(time * 27)) * 3)}) rotate(140)`);
    show(bubble, S.say > .001);
    set(bubble, `translate(${n(S.mx + 6)} 372) scale(${n(Math.max(0, S.say))})`);
    [[M[0].x - 8, 386], [M[2].x + 8, 390]].forEach(([x, y], i) => {
      const b = S[`b${i}`];
      show(teamBubbles[i], b > .001);
      set(teamBubbles[i], `translate(${n(x)} ${y}) scale(${n(Math.max(0, b) * .72)})`);
    });

    // The page of notes stands large beside the advisor; when the meeting is over it folds back into the notebook in his hands.
    const fold = seg(S.bind, 0, 1);
    show(slide, S.slideS > .001);
    place(slide, SLIDE, lerp(SLIDE_AT[0], pad[0], fold), lerp(SLIDE_AT[1], pad[1], fold), 0, Math.max(0, S.slideS) * lerp(SLIDE_AT[2], .12, seg(fold, 0, .85)), fold * -7);
    // The opinion. A book: handed over between them, then held up in his hand; in between it opens, big, on its last page.
    // It begins as the notebook in the advisor's hands, and from there he holds it out.
    const hand = [S.mx + 92 + S.cheer * 8, 322 - S.cheer * 40], given = [lerp(pad[0], HANDOVER[0], S.pass), lerp(pad[1], HANDOVER[1], S.pass)];
    const bookAt = [lerp(lerp(given[0], hand[0], S.hold), COMP_AT[0], S.big), lerp(lerp(given[1], hand[1], S.hold), COMP_AT[1], S.big)];
    show(cover, S.bk > .001 && S.comp < .5);
    coverSeal.setAttribute('opacity', S.seal > .5 ? 1 : 0);
    set(cover, `translate(${n(bookAt[0])} ${n(bookAt[1])}) rotate(${n(lerp(4, -3, S.big))}) scale(${n(Math.max(.0001, S.bk) * lerp(lerp(.4, lerp(.34, .54, S.cheer), S.hold), 1.15, S.big))}) translate(${-COVER[0] / 2} ${-COVER[1] / 2})`);
    show(comp, S.comp > .001);
    place(comp, COMP, ...COMP_AT, 0, lerp(.9, COMPK, S.comp), -.8);
    compRows.forEach(({ tick: mark }, i) => mark.setAttribute('stroke-dashoffset', n(1 - S[`c${i}`])));
    set(compSeal, `translate(${COMP[0] - 58} ${COMP[1] - 46}) rotate(-12) scale(${n(Math.max(.0001, S.seal))})`);

    // Small sheets: a stream from left to right while the trouble lasts. Each keeps to its lane, level, with a slight sway;
    // sheets in one lane fly at one speed, so they never run into each other. When the trouble ends they are gone.
    const lanes = LANES[T < 2 ? 0 : 1], perLane = Math.ceil(N / lanes.length);
    for (let i = 0; i < N; i++) {
      const lane = i % lanes.length, s = rand(i + 99);
      const u = (T * .5 + time * .03 * (.85 + rand(lane + 50) * .3) + Math.floor(i / lanes.length) / perLane + rand(lane) + s * .06) % 1;
      // In the storm the lanes loosen: each sheet keeps its own height, size and tilt, so they do not read as columns.
      const wild = T < 2 ? 0 : 1, q = rand(i + 50);
      const fx = -60 + ((u + wild * q * .37) % 1) * 1180, fy = lanes[lane] + Math.sin(u * 7 + i) * (5 + wild * 12) + wild * (q - .5) * 64;
      const scale = S.stream * (lanes[lane] === 271 ? .8 : .95 + s * .3 + wild * (q - .35) * .55);
      // They come out of the picture's own left edge, not out of the column of text.
      show(sheets[i], scale > .01 && fx > -30);
      sheets[i].setAttribute('opacity', n(seg(fx, -30, 70)));
      set(sheets[i], `translate(${n(fx)} ${n(fy)}) rotate(${n((s - .5) * (14 + wild * 36) + Math.sin(u * 11 + i * 2) * (7 + wild * 6))}) scale(${n(scale)})`);
    }
  }
  gsap.ticker.add(tick);
  tick();
  return () => {
    gsap.ticker.remove(tick);
    tl.kill();
    // Only its own drawing: another run of the film may already own the root.
    svg.remove();
    if (!root.firstChild) root.style.transform = '';
  };
}
