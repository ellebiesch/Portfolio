/**
 * v-parallax — the element drifts against the scroll direction as it moves
 * through the viewport, so it feels like it sits on a deeper layer.
 *
 *   <div v-parallax>        default speed (0.08)
 *   <div v-parallax="0.12">
 *
 * One shared scroll listener + rAF loop for every element. Disabled for
 * reduced motion and on narrow screens, where it just costs battery.
 */
import { prefersReducedMotion } from '@/utils/motion';

const items = new Set();
let ticking = false;
let listening = false;

function update() {
  ticking = false;
  const vh = window.innerHeight;
  items.forEach(({ el, speed }) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) return;
    const offset = (r.top + r.height / 2 - vh / 2) * -speed;
    el.style.translate = `0 ${offset.toFixed(1)}px`;
  });
}

function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(update);
}

function enabled() {
  return !prefersReducedMotion() && window.matchMedia('(min-width: 901px)').matches;
}

export default {
  mounted(el, binding) {
    if (!enabled()) return;
    const speed = typeof binding.value === 'number' ? binding.value : 0.08;
    items.add({ el, speed });
    el.style.willChange = 'translate';
    if (!listening) {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      listening = true;
    }
    onScroll();
  },
  unmounted(el) {
    items.forEach((item) => {
      if (item.el === el) items.delete(item);
    });
    if (!items.size && listening) {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      listening = false;
    }
  },
};
