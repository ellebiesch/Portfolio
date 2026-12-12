/**
 * v-magnetic — the element drifts a few pixels toward the cursor while it is
 * hovered, then springs back. Uses the standalone `translate` property so it
 * stacks with the button's own `transform` hover lift.
 *
 *   <a v-magnetic>       default pull (0.3 of the offset, max 10px)
 *   <a v-magnetic="0.2">
 */
import { canAnimatePointer } from '@/utils/motion';

const MAX = 10;

export default {
  mounted(el, binding) {
    if (!canAnimatePointer()) return;
    const strength = typeof binding.value === 'number' ? binding.value : 0.3;
    el.dataset.magnetic = '';

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * strength;
      const dy = (e.clientY - (r.top + r.height / 2)) * strength;
      const clamp = (v) => Math.max(-MAX, Math.min(MAX, v));
      el.style.translate = `${clamp(dx).toFixed(1)}px ${clamp(dy).toFixed(1)}px`;
    };
    const onLeave = () => {
      el.style.translate = '';
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    el._magnetic = { onMove, onLeave };
  },
  unmounted(el) {
    if (!el._magnetic) return;
    el.removeEventListener('pointermove', el._magnetic.onMove);
    el.removeEventListener('pointerleave', el._magnetic.onLeave);
    delete el._magnetic;
  },
};
