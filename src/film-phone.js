// The story on a phone (founder, 2026-12-05): not the film scrubbed by the scroll, but five upright frames drawn with the
// same pencil (film-kit.js) and set between the real text of the story. Each frame is built when it comes near, plays once
// on its own clock when most of it is on the screen, pauses when it is scrolled away and ends on a held last picture. Nothing
// is pinned. Without it (no JavaScript, reduced motion, a wide screen) the page is as it was.
//
//   sen        the hero asleep under the safe blanket (hero of the page; it only breathes)
//   lodowka    he walks to the fridge, it trembles and thumps, he opens it and "AI!" bursts out, then shouts from everywhere.
//              The first picture is a closed fridge: nothing gives the answer away before the door opens
//   zwrot      alone and quiet: "Muszę to uporządkować.", then the phone, the advisor and the three questions, each ticked
//   spotkanie  the meeting in the company ("Najpierw słucham."): the advisor, with a notebook and a pencil, asks once; three
//              people answer, he listens and writes, and each answer becomes a row on the page of his notes, shown large
//              above them; the page folds back into the notebook, which is the book he hands over
//   koniec     the opinion open on its verdict (a tick, a clock, a red cross), the green seal; it closes into the book,
//              back in his hand, and his team celebrates around him
import gsap from 'gsap';
import { C, SERIF, SANS, seg, lerp, n, pulse, el, group, rrect, poly, circle, kit } from './film-kit.js';

const set = (node, value) => node.setAttribute('transform', value);
const show = (node, on) => node.setAttribute('visibility', on ? 'visible' : 'hidden');
const blink = (time, i) => ((time * (.27 + i * .031) + i * .37) % 1 < .034 ? .12 : 1);

/* The hero (and anyone drawn like him) from a plain state object; the state says what he does, the clock how it moves. */
function pose(person, S, time) {
  const stride = Math.sin((S.walk || 0) * Math.PI * 8), walking = (S.walk || 0) % 1 !== 0, panic = S.panic || 0;
  const mx = S.mx + panic * Math.sin(time * 21) * 2.5, my = S.my - (walking ? Math.abs(stride) * 5 : 0) - (S.bob || 0);
  set(person.g, `translate(${n(mx)} ${n(my)}) rotate(${n((S.mr || 0) + panic * Math.sin(time * 9) * 2.5)}) scale(${n(S.k || 1)} ${n((S.k || 1) * (1 - panic * .05))})`);
  person.legs.forEach((leg, i) => set(leg, `rotate(${n(walking ? (i ? 1 : -1) * stride * 24 : 0)})`));
  const look = panic * Math.sin(time * 2.6) * 9;
  set(person.face, `translate(${n((S.faceX || 0) + look)} ${n((S.faceY || 0) + panic * -2)})`);
  const wide = Math.max(panic, S.startle || 0);
  person.eyes.forEach(eye => {
    eye.setAttribute('ry', n(3.3 * (S.eye ?? 1) * (1 + wide * .5) * (wide > .1 ? 1 : blink(time, S.id || 0))));
    eye.setAttribute('rx', n(3.3 * (1 + wide * .35)));
  });
  const smile = S.smile || 0;
  person.mouth.setAttribute('opacity', n((1 - panic) * (1 - smile)));
  person.grin.setAttribute('opacity', n(smile));
  person.gasp.setAttribute('opacity', n(panic));
  const cheer = S.cheer || 0, reach = S.reach || 0, startle = S.startle || 0, call = S.call || 0, hold = S.hold || 0, decide = S.decide || 0;
  const turns = person.arms.map((arm, i) => {
    const side = i ? -1 : 1;
    const swing = walking ? -stride * 14 * (i ? (1 - reach) * (1 - hold) : 1) : 0;
    const acting = i
      ? -reach * 76 - decide * 168 * (1 - call) - startle * 30 - call * 179 - hold * 150 - cheer * (1 - hold) * 164 - (S.wave || 0) * (150 + Math.sin(time * 9) * 14)
      : decide * 10 + startle * 30 + cheer * (164 + Math.sin(time * 6 + 2) * 6) + (S.give || 0) * 62;
    return side * (7 + panic * (150 + Math.sin(time * 13 + i) * 9)) + acting + swing;
  });
  // Whoever carries the notebook (the advisor) holds it and the pencil in front of him while he listens.
  if (person.notes) person.notes.pose(turns[0], turns[1], S.listen || 0, S.write || 0, time, S.written, S.gone);
  else person.arms.forEach((arm, i) => set(arm, `rotate(${n(turns[i])}) scale(1 ${n(i ? lerp(1, .54, call) : 1)})`));
}

/* Text on a phone frame is set larger than in the film: a frame 600 wide is about 340 px on the screen, so a 28 px font
   reads at about 16 px. */
const BLUE = { hatch: C.blue, gap: 3.4, angle: -50, weight: 1.15 };
const TEAM = [
  { hair: 'long', cloth: { hatch: C.soft, gap: 5, angle: 40 }, smile: true },
  { hair: 'bald', glasses: true, cloth: { hatch: C.soft, gap: 4, angle: -60, weight: 1 }, smile: true },
  { hair: 'bun', cloth: { hatch: C.ink, gap: 6, angle: 10, weight: 1 }, smile: true },
];
const pop = 'back.out(2)';
const grow = (node, [x, y], s) => { show(node, s > .001); set(node, `translate(${x} ${y}) scale(${n(Math.max(.0001, s))}) translate(${-x} ${-y})`); };

/* A speech bubble over whoever speaks: the body kept inside the frame, the tail down to the top of their head. */
function bubble(k, parent, text, sx, tipY, bodyY, W = 600) {
  const g = group(parent, { visibility: 'hidden' });
  k.measure.font = `italic 30px ${SERIF}`;
  const w = Math.ceil(k.measure.measureText(text).width) + 56, h = 84;
  const x = Math.min(Math.max(sx - w / 2, 12), W - 12 - w);
  const tx = Math.min(Math.max(sx, x + 40), x + w - 40);
  k.sketch(g, poly([[tx - 16, bodyY + h - 6], [sx, tipY], [tx + 16, bodyY + h - 6]]), { width: 1.6 });
  k.sketch(g, rrect(x, bodyY, w, h, 26), { width: 1.6 });
  k.sketch(g, poly([[tx - 13, bodyY + h - 9], [tx + 13, bodyY + h - 9], [lerp(tx, sx, .12), bodyY + h + 8]]), { stroke: null });
  k.label(g, text, x + w / 2, bodyY + 43, `font:italic 30px ${SERIF};fill:${C.ink}`, { 'text-anchor': 'middle', 'dominant-baseline': 'central' });
  return { g, tip: [sx, tipY] };
}

/* A sheet of the consultation at phone size: the bar with its title (and its label, beside it or under it), the paper
   behind whatever the caller draws. close(h) gives it its height once the content is laid out. */
function paperSheet(k, parent, w, title, tag) {
  const g = group(parent);
  const back = group(g);
  k.measure.font = `500 24px ${SANS}`;
  const one = !tag || k.measure.measureText(`${title}    ${tag}`).width < w - 44;
  const bar = one ? 56 : 92;
  k.stroke(g, `M2 ${bar}L${w - 2} ${bar}`, C.line, 1.4);
  k.label(g, title, 22, 37, `font:500 24px ${SANS};fill:${C.ink}`);
  if (tag) k.label(g, tag, one ? w - 22 : 22, one ? 37 : 72, `font:500 24px ${SANS};fill:${C.soft}`, one ? { 'text-anchor': 'end' } : {});
  return { g, bar, close: h => k.sketch(back, rrect(0, 0, w, h, 4), { width: 1.7 }) };
}

/* --- The frames. Each draws in its own viewBox and returns a timeline (seconds, paused) and a render for every frame. */
const SCENES = {
  // The good world. The bedroom of the film, seen close: the bed, the window with the moon, the sleeper, the "z".
  sen: {
    view: [600, 500],
    build({ svg, k }) {
      const world = group(svg, { transform: 'scale(1.28) translate(-20 -258)' });
      const bed = group(world);
      k.drawBed(bed);
      const slot = group(world);
      const top = group(world);
      k.drawBlanket(top);
      const hero = k.figure(slot, { tie: true });
      const zs = [0, 1, 2].map(() => k.label(world, 'z', 0, 0, `font:italic 600 44px ${SERIF};fill:${C.paper}`, { 'text-anchor': 'middle' }));
      const S = { mx: 400, my: 520, mr: -90, eye: .1 };
      return {
        tl: gsap.timeline({ paused: true }),
        render(time) {
          pose(hero, S, time);
          set(top, `translate(0 572) scale(1 ${n(1 + Math.sin(time * 1.9) * .025)}) translate(0 -572)`);
          zs.forEach((z, i) => {
            const u = (time * .3 + i / 3) % 1;
            set(z, `translate(${n(196 + u * 46)} ${n(478 - u * 96)}) scale(${n(.45 + u * .7)})`);
            z.setAttribute('opacity', n(Math.sin(u * Math.PI)));
          });
        },
      };
    },
  },

  // The trouble. He walks over, slower and slower; the fridge trembles, thumps; he flinches, looks at us, reaches again,
  // opens it, and "AI!" bursts out at him. Then it shouts from everywhere, and that last picture is held.
  lodowka: {
    view: [600, 750],
    build({ svg, k, cue }) {
      const cam = group(svg);
      const world = group(cam);
      const fridge = group(world);
      const { fridgeBody, gapLight, door, rays } = k.drawFridge(fridge);
      const blast = el('circle', { cx: 830, cy: 486, r: 10, fill: 'none', stroke: C.glow, visibility: 'hidden' }, fridge);
      const shade = k.shade(world, 0, 643, 58);
      const hero = k.figure(world, { tie: true });
      // Where the shouting comes from and where it stops: the fridge first, then all round him, never over his face.
      const plan = [[[838, 470], [700, 300], 1.2, -1], [[480, 40], [548, 214], .9, 1], [[1000, 60], [884, 208], .85, -1], [[1000, 700], [905, 612], .8, -1]];
      const shouts = plan.map(([, , , dir]) => k.shout(world, dir));
      const S = { mx: 548, my: 640, faceX: 8, walk: 0, reach: 0, startle: 0, panic: 0, hint: 0, thump: 0, storm: 0, door: 1, shake: 0, ring: 0 };
      const H = plan.map(() => ({ s: 0, k: 0 }));
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'sine.inOut' } });
      const at = (t, d, vars, target = S) => tl.to(target, { duration: d, ...vars }, t);
      // The quiet walk: the camera does not move; only he does, slower with every step.
      at(.5, 1.5, { mx: 648, walk: 1, ease: 'sine.out' });
      at(.8, 1.2, { hint: .45 });
      at(2.0, .7, { hint: 1, ease: 'none' });
      at(2.1, .25, { reach: 1 });
      at(2.45, .06, { thump: 1, ease: 'power2.out' });
      at(2.51, .2, { thump: 0 });
      at(2.45, .15, { reach: 0, startle: 1, mx: 624, ease: 'power2.out' });
      at(2.65, .15, { faceX: -8 });
      at(3.05, .2, { faceX: 8, startle: 0 });
      at(3.2, .3, { reach: 1, mx: 648 });
      // He opens it.
      const BURST = 3.75;
      at(3.5, .25, { door: -.3, ease: 'power2.out' });
      tl.call(() => cue('burst'), null, BURST);
      at(BURST, .2, { hint: 0, reach: 0 });
      at(BURST, .06, { shake: 1, ease: 'power2.out' });
      at(BURST + .06, .35, { shake: 0 });
      at(BURST, .6, { ring: 1, ease: 'power2.out' });
      at(BURST, .4, { storm: 1, panic: 1 });
      at(BURST, .45, { mx: 556, ease: 'power2.out' });
      at(BURST + .4, .4, { faceX: 0 });
      H.forEach((h, i) => {
        const t0 = BURST + .05 + i * .32;
        at(t0, .4, { s: 1, ease: 'back.out(2.4)' }, h);
        at(t0, .45, { k: 1, ease: 'power2.out' }, h);
      });
      at(BURST + 2.6, .01, {});
      return {
        tl,
        render(time) {
          // The camera frames the man and the fridge: film x 480 to 960, y 100 to 700. The burst shakes it for a moment.
          set(cam, `translate(${n(Math.sin(time * 61) * S.shake * 9)} ${n(Math.cos(time * 53) * S.shake * 7)}) scale(1.25) translate(-480 -100)`);
          const tremble = Math.sin(time * 34) * (S.hint * 1.1 + S.storm * .5);
          set(fridge, `translate(0 ${n(-S.thump * 16)})`);
          set(fridgeBody, `rotate(${n(tremble + S.thump * 3)} 830 640)`);
          set(door, `translate(900 0) skewY(${n((1 - S.door) * -5)}) scale(${n(S.door)} 1) translate(-900 0)`);
          gapLight.setAttribute('opacity', n(S.hint * (.55 + .45 * Math.sin(time * 9))));
          rays.setAttribute('opacity', n(Math.max(seg(S.hint, .4, 1) * (.5 + .5 * Math.sin(time * 11)), S.thump, S.storm)));
          show(blast, S.ring > .001 && S.ring < .999);
          blast.setAttribute('r', n(60 + S.ring * 560));
          blast.setAttribute('stroke-width', n(2 + (1 - S.ring) * 9));
          blast.setAttribute('opacity', n((1 - S.ring) * .8));
          pose(hero, S, time);
          set(shade, `translate(${n(S.mx)} 0)`);
          shade.setAttribute('opacity', '.3');
          shouts.forEach(({ g, inner }, i) => {
            const h = H[i], [from, to, size] = plan[i];
            show(g, h.s > .001);
            set(g, `translate(${n(lerp(from[0], to[0], h.k))} ${n(lerp(from[1], to[1], h.k))}) scale(${n(Math.max(.0001, h.s) * size)})`);
            set(inner, `rotate(${n(Math.sin(time * 7 + i * 1.7) * 6 * h.s)}) scale(${n(1 + Math.sin(time * 11 + i) * .04)})`);
          });
        },
      };
    },
  },

  // The turn. Alone in the quiet: "Muszę to uporządkować." Then the phone; the advisor answers in a round cut-out and asks
  // the three questions of the first conversation, one under another above them; each is ticked when he has answered.
  zwrot: {
    view: [600, 750],
    build({ svg, k, content }) {
      const defs = el('defs', {}, svg);
      const world = group(svg);
      const shade = k.shade(world, 0, 726, 58);
      const hero = k.figure(world, { tie: true });
      const phone = k.handset(hero.arms[1]);
      const VIG = [454, 520, 112];
      const vig = group(world, { visibility: 'hidden' });
      k.sketch(vig, circle(...VIG), { hatch: C.line, gap: 10, angle: -30, weight: .7, width: 1 });
      el('circle', { cx: VIG[0], cy: VIG[1], r: VIG[2] }, el('clipPath', { id: 'kadr-vig' }, defs));
      const caller = k.figure(group(group(vig, { 'clip-path': 'url(#kadr-vig)' }), { transform: `translate(${VIG[0]} ${VIG[1] + 210}) scale(1.04)` }), { beard: true, smile: true, cloth: BLUE });
      caller.legGroup.forEach(leg => leg.setAttribute('visibility', 'hidden'));
      k.handset(caller.arms[0]).setAttribute('visibility', 'visible');
      caller.arms[0].setAttribute('transform', 'rotate(186) scale(1 .54)');
      caller.arms[1].setAttribute('transform', 'rotate(-7)');
      set(caller.face, 'translate(-5 1)');
      k.stroke(vig, circle(...VIG), C.ink, 2.6);
      // Who he is: the advisor's name under his cut-out (founder, 2026-12-27), plain, in paper on the blue screen.
      k.label(vig, content.name, VIG[0], VIG[1] + VIG[2] + 34, `font:600 29px ${SANS};fill:${C.paper}`, { 'text-anchor': 'middle', 'dominant-baseline': 'central' });
      const thought = bubble(k, world, content.say, 170, 452, 300);
      const pills = content.questions.map((question, i) => {
        const g = group(world, { visibility: 'hidden' });
        const lines = k.wrap(question, `italic 28px ${SERIF}`, 470);
        k.measure.font = `italic 28px ${SERIF}`;
        const w = Math.ceil(Math.max(...lines.map(line => k.measure.measureText(line).width))) + 92, h = 26 + lines.length * 34;
        k.sketch(g, rrect(0, -h / 2, w, h, Math.min(30, h / 2)), { width: 1.6 });
        lines.forEach((line, j) => k.label(g, line, 66, (j - (lines.length - 1) / 2) * 34, `font:italic 28px ${SERIF};fill:${C.ink}`, { 'dominant-baseline': 'central' }));
        // They are the advisor's questions: they stand on his side of the frame, flush with its right edge.
        return { g, x: 588 - w, y: 70 + i * 96, tick: k.tickMark(g, 22, 0, .95) };
      });
      const S = { mx: 170, my: 722, faceX: 0, decide: 0, call: 0, smile: 0, say: 0, vig: 0, q0: 0, q1: 0, q2: 0, t0: 0, t1: 0, t2: 0 };
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'sine.inOut' } });
      const at = (t, d, vars) => tl.to(S, { duration: d, ...vars }, t);
      at(.5, .4, { decide: 1, faceX: 4 });
      at(.8, .35, { say: 1, ease: pop });
      at(2.8, .25, { say: 0 });
      at(2.9, .3, { decide: 0 });
      at(3.0, .4, { call: 1, faceX: 6 });
      at(3.35, .4, { vig: 1, ease: pop });
      [0, 1, 2].forEach(i => {
        at(4.0 + i * 1.1, .3, { [`q${i}`]: 1, ease: pop });
        at(4.5 + i * 1.1, .25, { [`t${i}`]: 1, ease: 'none' });
      });
      at(7.0, .3, { smile: 1 });
      at(7.9, .01, {});
      return {
        tl,
        render(time) {
          pose(hero, S, time);
          show(phone, S.call > .5);
          set(shade, `translate(${S.mx} 0)`);
          grow(vig, VIG, S.vig);
          caller.eyes.forEach(eye => eye.setAttribute('ry', n(3.3 * blink(time, 5))));
          grow(thought.g, thought.tip, S.say);
          pills.forEach(({ g, x, y, tick }, i) => {
            const on = S[`q${i}`];
            show(g, on > .001);
            set(g, `translate(${x} ${y}) scale(${n(Math.max(.0001, on))})`);
            tick.setAttribute('stroke-dashoffset', n(1 - S[`t${i}`]));
          });
        },
      };
    },
  },

  // The meeting in the company. The advisor, notebook in hand, asks once; three people answer about their own work, and he
  // listens and writes: each answer becomes a row on the page of his notes, shown large above them. The page folds back
  // into the notebook, which is the book he hands over before he goes.
  spotkanie: {
    view: [600, 750],
    build({ svg, k, content }) {
      const defs = el('defs', {}, svg);
      const world = group(svg);
      // The ground is a little higher than in the other frames: the advisor's name stands under his feet.
      const GROUND = 705, K = .78, HEAD = GROUND - 262 * K;
      // The page of notes: its title and heading, then a numbered row with a hairline for each answer, written in as it is said.
      const slide = group(world);
      const SW = 500, sheet = paperSheet(k, slide, SW, content.slide.title);
      k.rings(slide, SW, 32);
      const head = k.wrap(content.slide.heading, `600 28px ${SERIF}`, SW - 44);
      head.forEach((line, j) => k.label(slide, line, 22, sheet.bar + 40 + j * 34, `font:600 28px ${SERIF};fill:${C.ink}`));
      const rowY = i => sheet.bar + 40 + head.length * 34 + 24 + i * 50;
      const rows = content.talk.tasks.map((task, i) => {
        const row = group(slide, { opacity: 0 });
        const reveal = el('rect', { x: 56, y: rowY(i) - 22, width: 0, height: 44 }, el('clipPath', { id: `kadr-row${i}` }, defs));
        k.measure.font = `600 26px ${SANS}`;
        const size = Math.min(26, 26 * (SW - 58 - 22) / k.measure.measureText(task).width), width = k.measure.measureText(task).width * size / 26;
        k.stroke(row, `M22 ${rowY(i) - 24}L${SW - 22} ${rowY(i) - 24}`, C.line, 1);
        k.label(row, String(i + 1), 24, rowY(i), `font:500 28px ${SERIF};fill:${C.blue}`, { 'dominant-baseline': 'central' });
        k.label(row, task, 58, rowY(i), `font:600 ${n(size)}px ${SANS};fill:${C.ink}`, { 'dominant-baseline': 'central', 'clip-path': `url(#kadr-row${i})` });
        return { row, reveal, width };
      });
      const SH = rowY(2) + 30;
      sheet.close(SH);
      const writer = k.pencil(slide, 3.2);
      const slideAt = [300, 6 + SH / 2];
      // People: three of his team, the hero, and the advisor in blue, turned to them.
      const xs = [52, 156, 260, 364, 496];
      const shades = xs.map(() => k.shade(world, 0, GROUND + 3, 46));
      const team = TEAM.map(opts => k.figure(world, opts));
      const hero = k.figure(world, { tie: true });
      const advisor = k.figure(world, { beard: true, smile: true, cloth: BLUE, trousers: { hatch: C.ink, gap: 3.2, weight: 1.25 } });
      advisor.notes = k.noter(advisor);
      const people = [...team, hero, advisor];
      const P = xs.map((x, i) => ({ id: i, mx: x, my: GROUND, k: K * (i < 3 ? [.95, .97, .92][i] : 1), smile: i === 3 ? 0 : 1, faceX: i === 4 ? -5 : 5, walk: 0, listen: 0, give: 0, wave: 0, hold: 0 }));
      const V = P[4], H = P[3];
      // Who speaks: the advisor asks, then the three of them answer.
      const says = [bubble(k, world, content.talk.ask, xs[4], HEAD - 8, 378), ...content.talk.answers.map((text, i) => bubble(k, world, text, xs[i], HEAD - 8, 378))];
      const nameTag = k.label(world, content.name, xs[4], GROUND + 30, `font:600 29px ${SANS};fill:${C.ink}`, { 'text-anchor': 'middle', 'dominant-baseline': 'central', opacity: 0 });
      const cover = group(world, { visibility: 'hidden' });
      const { COVER, coverSeal } = k.drawBook(cover, content.ending);
      coverSeal.parentNode.setAttribute('visibility', 'hidden');
      const S = { say0: 0, say1: 0, say2: 0, say3: 0, r0: 0, r1: 0, r2: 0, bind: 0, bk: 0, pass: 0, take: 0, left: 0, name: 0 };
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'sine.inOut' } });
      const at = (t, d, vars, target = S) => tl.to(target, { duration: d, ...vars }, t);
      at(.3, .4, { listen: 1 }, V);
      at(.3, .4, { name: 1 });
      at(11.0, .25, { name: 0 });
      at(.7, .35, { say0: 1, ease: pop });
      at(2.3, .2, { say0: 0 });
      [0, 1, 2].forEach(i => {
        const t0 = 2.6 + i * 2.1;
        at(t0, .35, { [`say${i + 1}`]: 1, ease: pop });
        at(t0 + 1.0, .65, { [`r${i}`]: 1, ease: 'none' });
        at(t0 + 1.75, .2, { [`say${i + 1}`]: 0 });
      });
      // The finished page is held; then it folds back into the notebook, and the notebook is the book the advisor hands over.
      // The change is seen, in one place: the page comes down into the notebook, the notebook grows into the book, and only
      // then does he hold it out.
      at(9.6, .7, { bind: 1 });
      at(10.1, .3, { bk: 1, ease: pop });
      at(10.5, .3, { listen: 0 }, V);
      at(10.5, .35, { give: 1 }, V);
      at(10.5, .35, { pass: 1 });
      at(11.0, .5, { take: 1 });
      at(11.0, .5, { hold: 1, smile: 1 }, H);
      at(11.1, .3, { give: 0, wave: 1, left: 1 }, V);
      at(11.8, 1.2, { mx: 700, walk: 1, wave: 0 }, V);
      at(13.4, .01, {});
      // Where the book is: in the advisor's hand, then held up in the hero's.
      const giveAt = [xs[4] - 96 * K, GROUND - 156 * K], holdAt = [xs[3] + 82 * K, GROUND - 330 * K];
      return {
        tl,
        render(time) {
          // Everyone looks at whoever speaks; the speaker looks at the advisor. He nods while they speak and looks down to write.
          const speaker = [0, 1, 2].find(i => S[`say${i + 1}`] > .5) ?? -1, heard = Math.max(0, S.say1, S.say2, S.say3);
          const line = [0, 1, 2].findIndex(i => S[`r${i}`] > 0 && S[`r${i}`] < 1);
          V.write = line < 0 ? 0 : pulse(S[`r${line}`], 0, 1);
          V.written = [S.r0, S.r1, S.r2];
          V.gone = S.bk > .5;
          V.faceX = S.left ? (V.wave ? 3 : 5) : -5 - Math.min(1, heard);
          V.faceY = V.listen * (heard * (1 - V.write) * (.5 + .5 * Math.sin(time * 5.2)) * 2.4 + V.write * 4);
          P.forEach((p, i) => { if (i < 4) p.faceX = speaker >= 0 && speaker !== i && xs[speaker] < p.mx ? -5 : 5; });
          people.forEach((person, i) => { pose(person, P[i], time); set(shades[i], `translate(${n(P[i].mx)} 0) scale(${n(P[i].k)} 1)`); });
          says.forEach(({ g, tip }, i) => grow(g, tip, S[`say${i}`]));
          nameTag.setAttribute('opacity', n(S.name));
          rows.forEach(({ row, reveal, width }, i) => {
            row.setAttribute('opacity', n(seg(S[`r${i}`], 0, .12)));
            reveal.setAttribute('width', n(S[`r${i}`] * (width + 8)));
          });
          show(writer, line >= 0);
          if (line >= 0) set(writer, `translate(${n(62 + S[`r${line}`] * rows[line].width + Math.sin(time * 27) * 2.5)} ${n(rowY(line) + 8 - Math.abs(Math.sin(time * 27)) * 4)}) rotate(140)`);
          // The page folds back into the notebook in his hands; there the notebook becomes the book.
          const u = S.bind, pad = [V.mx + advisor.notes.at()[0] * K, GROUND + advisor.notes.at()[1] * K];
          show(slide, u < .999);
          slide.setAttribute('opacity', n(1 - seg(u, .8, 1)));
          set(slide, `translate(${n(lerp(slideAt[0], pad[0], u))} ${n(lerp(slideAt[1], pad[1], u * u) - Math.sin(u * Math.PI) * 30)}) rotate(${n(lerp(-1.2, -7, u))}) scale(${n(lerp(1, .1, u))}) translate(${-SW / 2} ${-SH / 2})`);
          const bx = lerp(lerp(pad[0], giveAt[0], S.pass), holdAt[0], S.take), by = lerp(lerp(pad[1], giveAt[1], S.pass), holdAt[1], S.take);
          show(cover, S.bk > .001);
          set(cover, `translate(${n(bx)} ${n(by)}) rotate(${n(lerp(-7, lerp(4, -3, S.take), S.pass))}) scale(${n(Math.max(.0001, S.bk) * .26)}) translate(${-COVER[0] / 2} ${-COVER[1] / 2})`);
        },
      };
    },
  },

  // The better world. The opinion open on its verdict (a labelled example), marked row by row and sealed in green;
  // it closes into the book, which comes to the hero's raised hand, and his team celebrates around him.
  koniec: {
    view: [600, 860],
    build({ svg, k, content }) {
      const world = group(svg);
      const GROUND = 845, K = .7, HEAD = GROUND - 262 * K;
      const { ending, team: lines } = content;
      const xs = [92, 196, 318, 492];
      // The team stays off the stage while the open opinion fills it: documents never cover the figures.
      const crowd = group(world, { opacity: 0 });
      const shades = xs.map(() => k.shade(crowd, 0, GROUND + 3, 46));
      const team = TEAM.map(opts => k.figure(crowd, opts));
      const hero = k.figure(crowd, { tie: true });
      const people = [team[0], team[1], hero, team[2]];
      const P = xs.map((x, i) => ({ id: i, mx: x, my: GROUND, k: K * [.95, .97, 1, .92][i], smile: i === 2 ? 0 : 1, faceX: x < 318 ? 5 : -5, hold: 0, cheer: 0, bob: 0 }));
      const H = P[2];
      const says = [bubble(k, world, lines[0], xs[0], HEAD - 8, 290), bubble(k, world, lines[1], xs[3], HEAD - 8, 406)];
      // The opinion, open on its verdict: you already may (a blue tick and a blue label, since 2026-12-27), now (a tick),
      // put off (a clock), do not buy (a red cross). Four groups need a taller frame than the others have.
      const comp = group(world);
      const CW = 548, sheet = paperSheet(k, comp, CW, ending.title, ending.label);
      k.label(comp, ending.part, 22, sheet.bar + 38, `font:500 24px ${SANS};letter-spacing:.04em;fill:${C.soft}`);
      let y = sheet.bar + 78;
      const extra = ending.rows.length - 3;
      const ticks = ending.rows.map((row, i) => {
        const text = k.wrap(row.text, `28px ${SERIF}`, CW - 88), from = y;
        k.label(comp, row.label, 66, from + 12, `font:700 27px ${SANS};fill:${i < extra ? C.blue : C.ink}`, { 'dominant-baseline': 'central' });
        text.forEach((line, j) => k.label(comp, line, 66, from + 48 + j * 34, `font:28px ${SERIF};fill:${C.ink}`, { 'dominant-baseline': 'central' }));
        y += 48 + text.length * 34 + 16;
        if (i < ending.rows.length - 1) k.stroke(comp, `M22 ${y - 12}L${CW - 22} ${y - 12}`, C.line, 1);
        return k.verdictMark(comp, 22, from + 12, Math.max(0, i - extra));
      });
      const CH = y + 58;
      sheet.close(CH);
      const compSeal = k.seal(group(comp), 32);
      const compAt = [300, 20 + CH / 2];
      const cover = group(world, { visibility: 'hidden' });
      const { COVER, coverSeal } = k.drawBook(cover, ending);
      const S = { comp: 0, c0: 0, c1: 0, c2: 0, c3: 0, seal: 0, close: 0, crowd: 0, bk: 0, take: 0, b0: 0, b1: 0, cheer: 0 };
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'sine.inOut' } });
      const at = (t, d, vars, target = S) => tl.to(target, { duration: d, ...vars }, t);
      at(.2, .5, { comp: 1, ease: 'power2.out' });
      ticks.forEach((_, i) => at(1.0 + i * 1.8 / ticks.length, .35, { [`c${i}`]: 1, ease: 'none' }));
      at(2.9, .35, { seal: 1, ease: 'back.out(2.6)' });
      // The sealed opinion is held before it closes into the book.
      at(4.7, .5, { close: 1, ease: 'power2.in' });
      at(4.95, .4, { crowd: 1, ease: 'power1.out' });
      at(5.0, .35, { bk: 1, ease: pop });
      at(5.4, .6, { take: 1 });
      at(5.4, .6, { hold: 1, smile: 1 }, H);
      P.forEach((p, i) => at(6.0 + i * .08, .4, { cheer: 1, ease: pop }, p));
      at(6.0, .4, { cheer: 1 });
      at(6.5, .35, { b0: 1, ease: pop });
      at(7.0, .35, { b1: 1, ease: pop });
      at(8.0, .01, {});
      const holdAt = [xs[2] + 98 * K, GROUND - 368 * K];
      return {
        tl,
        render(time) {
          crowd.setAttribute('opacity', n(S.crowd));
          show(crowd, S.crowd > .001);
          people.forEach((person, i) => {
            P[i].bob = S.cheer * Math.abs(Math.sin(time * 4 + i)) * 4;
            pose(person, P[i], time);
            set(shades[i], `translate(${n(P[i].mx)} 0) scale(${n(P[i].k)} 1)`);
          });
          says.forEach(({ g, tip }, i) => grow(g, tip, S[`b${i}`]));
          ticks.forEach((tick, i) => tick.setAttribute('stroke-dashoffset', n(1 - S[`c${i}`])));
          set(compSeal, `translate(${CW - 58} ${CH - 46}) rotate(-12) scale(${n(Math.max(.0001, S.seal))})`);
          coverSeal.parentNode.setAttribute('visibility', S.seal > .5 ? 'visible' : 'hidden');
          // The open plan closes towards where the book appears, then the book goes up in his hand.
          const shut = S.close, open = S.comp * (1 - shut);
          show(comp, open > .001);
          comp.setAttribute('opacity', n(Math.min(1, S.comp * 2) * (1 - seg(shut, .5, 1))));
          set(comp, `translate(${n(compAt[0])} ${n(lerp(compAt[1], 580, shut))}) scale(${n(lerp(lerp(.92, 1, S.comp), .2, shut))}) translate(${-CW / 2} ${-CH / 2})`);
          const bx = lerp(300, holdAt[0], S.take), by = lerp(580, holdAt[1], S.take);
          show(cover, S.bk > .001);
          set(cover, `translate(${n(bx)} ${n(by)}) rotate(${n(lerp(0, -4, S.take))}) scale(${n(Math.max(.0001, S.bk) * lerp(.5, .4, S.take))}) translate(${-COVER[0] / 2} ${-COVER[1] / 2})`);
        },
      };
    },
  },
};

let current = null;          // one player at a time: a new one stops the one before (React may start two)

/* The player: builds each frame when it comes near, plays it when it is mostly on the screen, pauses it when it is not.
   One ticker for all of them, and only while a frame is on the screen. */
export async function startPhoneFilm({ slots, content }) {
  current?.stop?.();
  const token = {};
  current = token;
  await Promise.all([`800 52px Archivo`, `700 24px Archivo`, `600 26px Archivo`, `500 22px Archivo`, `italic 30px "Brygada 1918"`, `600 28px "Brygada 1918"`, `500 28px "Brygada 1918"`, `26px "Brygada 1918"`].map(f => document.fonts.load(f, 'AIąż?'))).catch(() => {});
  if (current !== token) return () => {};
  const frames = slots.map(slot => ({ slot, name: slot.dataset.kadr, scene: null, svg: null, ratio: 0 })).filter(f => SCENES[f.name]);
  const start = performance.now();
  let ticking = false;
  const section = slot => slot.closest('section') || slot.parentElement;

  let dead = false;
  function build(frame) {
    if (frame.scene || dead) return;
    const [w, h] = SCENES[frame.name].view;
    const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, preserveAspectRatio: 'xMidYMid meet', focusable: 'false' });
    const cue = name => { section(frame.slot).dataset[name] = ''; };
    frame.scene = SCENES[frame.name].build({ svg, k: kit(svg), content, cue });
    frame.scene.tl.eventCallback('onComplete', () => cue('played'));
    frame.scene.render(0);
    frame.svg = svg;
    frame.slot.appendChild(svg);
  }
  function tick() {
    const now = performance.now(), time = (now - start) / 1000;
    for (const frame of frames) {
      if (!frame.scene || frame.ratio <= 0) continue;
      frame.scene.render(time);
    }
  }
  function sync() {
    const any = frames.some(f => f.scene && f.ratio > 0);
    if (any && !ticking) { gsap.ticker.add(tick); ticking = true; }
    if (!any && ticking) { gsap.ticker.remove(tick); ticking = false; }
  }

  const near = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) build(frames.find(f => f.slot === entry.target));
  }, { rootMargin: '60% 0px' });
  const seen = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const frame = frames.find(f => f.slot === entry.target);
      frame.ratio = entry.isIntersecting ? entry.intersectionRatio : 0;
      if (!frame.scene && !entry.isIntersecting) continue;
      build(frame);
      const tl = frame.scene.tl;
      if (frame.ratio >= .6 && tl.progress() < 1) tl.play();
      else if (frame.ratio < .3) tl.pause();
      // A frame scrolled away above the screen has been passed: whatever it was holding back on the page is shown.
      if (!entry.isIntersecting && entry.boundingClientRect.top < 0) section(frame.slot).dataset.passed = '';
    }
    sync();
  }, { threshold: [0, .3, .6, 1] });
  const debug = (name, t) => { const f = frames.find(x => x.name === name); build(f); f.scene.tl.pause().seek(t, false); f.scene.render(t); return f.scene.tl.duration(); };
  // Only a slot with a frame to draw is shown, and only its screen gives up its flat sheet (see the stylesheet).
  frames.forEach(frame => { frame.slot.dataset.on = ''; near.observe(frame.slot); seen.observe(frame.slot); });
  // While developing: show any frame at any second, without waiting for the clock (window.__kadr('lodowka', 4)).
  if (import.meta.env.DEV) window.__kadr = debug;

  const dispose = () => {
    if (dead) return;
    dead = true;
    if (current === token) current = null;
    if (window.__kadr === debug) delete window.__kadr;
    near.disconnect();
    seen.disconnect();
    if (ticking) gsap.ticker.remove(tick);
    frames.forEach(frame => {
      frame.scene?.tl.kill();
      frame.svg?.remove();
      delete frame.slot.dataset.on;
      const s = section(frame.slot);
      delete s.dataset.burst; delete s.dataset.played; delete s.dataset.passed;
    });
  };
  token.stop = dispose;
  return dispose;
}
