import { useEffect } from 'react';

/* Scroll-driven scenes of the story. Every .slide in the deck gets --sp (0 to 1), its progress through the viewport, which the
   stylesheet turns into the choreography; the slide under the middle of the screen lends its theme to the whole page. Without
   motion nothing here runs and every slide is simply complete. */
export const isPinnedScene = el => document.documentElement.classList.contains('js-motion') && el.classList.contains('slide-stage') && el.offsetHeight > window.innerHeight * 1.3;
export const sceneEnd = el => el.getBoundingClientRect().top + window.scrollY + Math.max(0, el.offsetHeight - window.innerHeight);

export function useScenes(deck) {
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains('js-motion')) return;
    const root = deck.current;
    const slides = Array.from(root.querySelectorAll('.slide'));
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const middle = vh / 2;
      let current = null;
      for (const el of slides) {
        const r = el.getBoundingClientRect();
        if (r.top <= middle && r.bottom > middle) current = el;
        // Not pinned: the scene is complete while its top is still a quarter of a screen below the top edge, so nothing is
        // still being drawn when the screen starts to leave. Pinned scenes carry their own hold in the stylesheet, because
        // the film is timed against them.
        const travel = r.height > vh * 1.3 ? vh * 0.85 + (r.height - vh) : vh * 0.6;
        el.style.setProperty('--sp', Math.min(1, Math.max(0, (vh * 0.85 - r.top) / travel)).toFixed(4));
      }
      const theme = current?.dataset.theme;
      if (theme && html.dataset.theme !== theme) html.dataset.theme = theme;
      if (!theme && html.dataset.theme) delete html.dataset.theme;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    // Keyboard focus must never land on something the scene has not shown yet: bring the stage to the end of its scene first.
    const onFocus = event => {
      const slide = event.target.closest?.('.slide-stage');
      if (!slide || !event.target.matches(':focus-visible')) return;
      const end = sceneEnd(slide);
      if (Math.abs(window.scrollY - end) > 4) window.scrollTo({ top: end, behavior: 'instant' });
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    root.addEventListener('focusin', onFocus);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); root.removeEventListener('focusin', onFocus); cancelAnimationFrame(frame); delete html.dataset.theme; };
  }, []);
}
