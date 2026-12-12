<template>
  <div v-if="enabled" class="cursor" :class="stateClass" aria-hidden="true">
    <div ref="ring" class="cursor-ring">
      <span class="cursor-label">{{ label }}</span>
    </div>
    <div ref="dot" class="cursor-dot"></div>
  </div>
</template>

<script>
// Custom cursor: a small dot that tracks the pointer exactly and a ring that
// trails it. Over links and buttons the ring grows; over anything marked
// data-cursor-label="…" it fills and shows the label (e.g. "View").
// Mouse-only — never mounted on touch screens or for reduced motion.
import { canAnimatePointer } from '@/utils/motion';

const INTERACTIVE = 'a, button, [role="button"], label, summary, input, textarea, select';
const EASE = 0.2;

export default {
  name: 'CursorFollower',
  data() {
    return {
      enabled: false,
      visible: false,
      hovering: false,
      pressed: false,
      label: '',
    };
  },
  computed: {
    stateClass() {
      return {
        'is-visible': this.visible,
        'is-hover': this.hovering && !this.label,
        'is-label': !!this.label,
        'is-pressed': this.pressed,
      };
    },
  },
  mounted() {
    if (!canAnimatePointer()) return;
    this.enabled = true;
    document.documentElement.classList.add('has-custom-cursor');

    this.mouse = { x: -100, y: -100 };
    this.ringPos = { x: -100, y: -100 };

    this.onMove = (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      this.visible = true;
    };
    this.onOver = (e) => {
      const target = e.target instanceof Element ? e.target : null;
      const labelled = target && target.closest('[data-cursor-label]');
      this.label = labelled ? labelled.dataset.cursorLabel : '';
      this.hovering = !!(target && target.closest(INTERACTIVE));
    };
    this.onLeaveDoc = () => {
      this.visible = false;
    };
    this.onDown = () => (this.pressed = true);
    this.onUp = () => (this.pressed = false);

    window.addEventListener('pointermove', this.onMove, { passive: true });
    document.addEventListener('pointerover', this.onOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', this.onLeaveDoc);
    window.addEventListener('pointerdown', this.onDown);
    window.addEventListener('pointerup', this.onUp);

    const loop = () => {
      const { dot, ring } = this.$refs;
      if (dot && ring) {
        this.ringPos.x += (this.mouse.x - this.ringPos.x) * EASE;
        this.ringPos.y += (this.mouse.y - this.ringPos.y) * EASE;
        dot.style.transform = `translate3d(${this.mouse.x}px, ${this.mouse.y}px, 0)`;
        ring.style.transform = `translate3d(${this.ringPos.x}px, ${this.ringPos.y}px, 0)`;
      }
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  },
  beforeUnmount() {
    if (!this.enabled) return;
    cancelAnimationFrame(this.raf);
    document.documentElement.classList.remove('has-custom-cursor');
    window.removeEventListener('pointermove', this.onMove);
    document.removeEventListener('pointerover', this.onOver);
    document.documentElement.removeEventListener('pointerleave', this.onLeaveDoc);
    window.removeEventListener('pointerdown', this.onDown);
    window.removeEventListener('pointerup', this.onUp);
  },
};
</script>

<style scoped>
.cursor {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 2000;
  opacity: 0;
  transition: opacity 0.25s ease;
}
.cursor.is-visible {
  opacity: 1;
}
.cursor-dot,
.cursor-ring {
  position: fixed;
  top: 0;
  left: 0;
  will-change: transform;
}
.cursor-dot {
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
  border-radius: 50%;
  background: var(--accent);
  transition: opacity 0.2s ease;
}
.cursor-ring {
  width: 0;
  height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
/* The visible circle is a pseudo-element so it can resize around the
   ring's centre without disturbing the JS-driven translate. */
.cursor-ring::before {
  content: '';
  position: absolute;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid rgba(11, 11, 10, 0.28);
  transform: translate(-50%, -50%);
  left: 0;
  top: 0;
  transition:
    width 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    height 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    background-color 0.3s ease,
    border-color 0.3s ease;
}
.cursor-label {
  position: absolute;
  transform: translate(-50%, -50%);
  left: 0;
  top: 0;
  font-family: var(--sans);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: #fff;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.is-hover .cursor-ring::before {
  width: 56px;
  height: 56px;
  border-color: var(--accent);
  background-color: rgba(246, 217, 191, 0.35);
}
.is-hover .cursor-dot {
  opacity: 0;
}

.is-label .cursor-ring::before {
  width: 88px;
  height: 88px;
  border-color: transparent;
  background-color: var(--ink);
}
.is-label .cursor-label {
  opacity: 1;
  transition-delay: 0.08s;
}
.is-label .cursor-dot {
  opacity: 0;
}

.is-pressed .cursor-ring::before {
  width: 26px;
  height: 26px;
}
.is-pressed.is-label .cursor-ring::before {
  width: 76px;
  height: 76px;
}
</style>
