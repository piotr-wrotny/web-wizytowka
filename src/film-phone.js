// The story on a phone (founder, 2026-12-05): not the film scrubbed by the scroll, but five upright frames drawn with the
// same pencil (film-kit.js) and set between the real text of the story. Each frame is built when it comes near, plays once
// on its own clock when most of it is on the screen, pauses when it is scrolled away and ends on a held last picture. Nothing
// is pinned. Without it (no JavaScript, reduced motion, a wide screen) the page is as it was.
//
//   sen        the hero asleep under the safe blanket (hero of the page; it only breathes)
//   lodowka    he walks to the fridge, it trembles and thumps, he opens it and "AI!" bursts out, then shouts from everywhere.
//              The first picture is a closed fridge: nothing gives the answer away before the door opens
//   zwrot      alone and quiet: "Muszę to uporządkować.", then the phone, the advisor and the three questions, each ticked
//   spotkanie  the meeting in the company: the advisor asks, three people answer, each answer is written on the slide;
//              the slide comes down as the book, handed over
//   koniec     the compendium open on its recommendation, the green seal; it closes into the book, back in his hand, and
//              his team celebrates around him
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
  set(person.face, `translate(${n((S.faceX || 0) + look)} ${n(panic * -2)})`);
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
  person.arms.forEach((arm, i) => {
    const side = i ? -1 : 1;
    const swing = walking ? -stride * 14 * (i ? (1 - reach) * (1 - hold) : 1) : 0;
    const acting = i
      ? -reach * 76 - decide * 168 * (1 - call) - startle * 30 - call * 152 - hold * 150 - cheer * (1 - hold) * 128 - (S.present || 0) * (104 + Math.sin(time * 2.4) * 8) - (S.wave || 0) * (150 + Math.sin(time * 9) * 14)
      : decide * 10 + startle * 30 + cheer * (128 + Math.sin(time * 6 + 2) * 10) + (S.give || 0) * 62;
    set(arm, `rotate(${n(side * (7 + panic * (150 + Math.sin(time * 13 + i) * 9)) + acting + swing)}) scale(1 ${n(i ? lerp(1, .58, call) : 1)})`);
  });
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
};

const players = new Set();   // while developing: the players that are alive, for window.__kadr

/* The player: builds each frame when it comes near, plays it when it is mostly on the screen, pauses it when it is not.
   One ticker for all of them, and only while a frame is on the screen; only that frame's pencil line "boils". */
export async function startPhoneFilm({ slots, content }) {
  await Promise.all([`800 52px Archivo`, `600 26px Archivo`, `italic 30px "Brygada 1918"`, `26px "Brygada 1918"`].map(f => document.fonts.load(f, 'AIąż?'))).catch(() => {});
  const frames = slots.map(slot => ({ slot, name: slot.dataset.kadr, scene: null, svg: null, ratio: 0 })).filter(f => SCENES[f.name]);
  const start = performance.now();
  let boil = 0, boilAt = 0, ticking = false;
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
    const flip = now - boilAt > 240;
    if (flip) { boilAt = now; boil ^= 1; }
    for (const frame of frames) {
      if (!frame.scene || frame.ratio <= 0) continue;
      frame.scene.render(time);
      if (flip) frame.svg.classList.toggle('boil', !!boil);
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
  const debug = (name, t) => { const f = frames.find(x => x.name === name); build(f); f.scene.tl.pause().seek(t, false); f.scene.render(t); f.svg.classList.toggle('boil'); return f.scene.tl.duration(); };
  // Only a slot with a frame to draw is shown, and only its screen gives up its flat sheet (see the stylesheet).
  // A slot belongs to the player that took it last: a player stopped late (React may start two) leaves it alone.
  frames.forEach(frame => { frame.slot.dataset.on = ''; frame.slot.kadrOwner = debug; near.observe(frame.slot); seen.observe(frame.slot); });
  // While developing: show any frame at any second, without waiting for the clock (window.__kadr('lodowka', 4)).
  if (import.meta.env.DEV) { players.add(debug); window.__kadr = (...args) => [...players].at(-1)?.(...args); }

  return () => {
    dead = true;
    players.delete(debug);
    near.disconnect();
    seen.disconnect();
    if (ticking) gsap.ticker.remove(tick);
    frames.forEach(frame => {
      frame.scene?.tl.kill();
      frame.svg?.remove();
      if (frame.slot.kadrOwner !== debug) return;
      delete frame.slot.kadrOwner;
      delete frame.slot.dataset.on;
      const s = section(frame.slot);
      delete s.dataset.burst; delete s.dataset.played; delete s.dataset.passed;
    });
  };
}
