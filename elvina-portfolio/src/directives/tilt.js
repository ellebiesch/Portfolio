/**
 * v-tilt — the card leans a few degrees toward the cursor and a soft warm
 * spotlight follows it across the surface.
 *
 *   <div v-tilt>        default max tilt (3deg)
 *   <div v-tilt="1.5">  gentler, for very wide cards
 *
 * Writes `transform` inline while the pointer is over the card, so it
 * replaces the card's own CSS hover lift; the lift is folded back in here.
 * The reveal animation uses the standalone `translate` property, so the two
 * never fight.
 */
import { canAnimatePointer } from '@/utils/motion';

const LIFT = -4;

export default {
  mounted(el, binding) {
    if (!canAnimatePointer()) return;
    const max = typeof binding.value === 'number' ? binding.value : 3;

    el.dataset.tilt = '';
    const glow = document.createElement('span');
    glow.className = 'tilt-glow';
    glow.setAttribute('aria-hidden', 'true');
    el.appendChild(glow);

    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width; // 0..1
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * max * 2;
        const ry = (px - 0.5) * max * 2;
        el.style.transform = `perspective(1400px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(${LIFT}px)`;
        el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      el.style.transform = '';
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    el._tilt = { onMove, onLeave, glow };
  },
  unmounted(el) {
    if (!el._tilt) return;
    el.removeEventListener('pointermove', el._tilt.onMove);
    el.removeEventListener('pointerleave', el._tilt.onLeave);
    el._tilt.glow.remove();
    delete el._tilt;
  },
};
