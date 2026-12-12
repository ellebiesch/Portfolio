<template>
  <canvas ref="canvas" class="hero-network" :class="`is-${activeVariant}`" aria-hidden="true"></canvas>
</template>

<script>
// Interactive hero background — "every screen is part of a bigger system".
// Three variants, picked with the `variant` prop:
//
//   network  drifting nodes linked to neighbours; near the cursor they lean
//            in, turn rust and connect to the pointer.
//   grid     an even dot grid; the cursor acts like a lens, swelling and
//            warming the dots around it. A slow diagonal wave runs at rest.
//   system   a field of labelled nodes (People, Permissions, Decisions…)
//            across the whole hero, linked to their nearest neighbours, with
//            pulses travelling along the links. Hovering a node lights it
//            and the nodes it connects to.
//
// Pauses when off screen or the tab is hidden. Reduced motion gets one
// static frame. Touch screens get the motion without the pointer reaction.
// 
import { prefersReducedMotion, hasFinePointer } from '@/utils/motion';

const INK = '74, 69, 62'; // --ink-soft
const RUST = '149, 52, 21'; // --accent

// Network
const LINK = 140;
const REACH = 190;

// Grid
const GAP = 30;
const LENS = 170;

// System — a field of labelled nodes covering the whole hero, each linked
// to its nearest neighbours, like a map of everything a screen touches.
const SYSTEM_LABELS = [
  'People', 'Permissions', 'Decisions', 'Roles', 'Workflows', 'Data',
  'Edge cases', 'Handoffs', 'Approvals', 'Audit log', 'Notifications', 'Teams',
  'Policies', 'Integrations', 'States', 'Errors', 'Reports', 'Access',
  'Requests', 'Rules', 'Billing', 'Schedules', 'Accounts', 'Alerts',
  'Dashboards', 'Exports', 'Tasks', 'Admins', 'Settings', 'Dependencies',
];
const CELL_W = 180;
const CELL_H = 110;
const NODE_REACH = 60;
const SYSTEM_FONT = '500 12px "Google Sans", sans-serif';

export default {
  name: 'HeroNetwork',
  props: {
    variant: {
      type: String,
      default: 'system',
      validator: (v) => ['network', 'grid', 'system'].includes(v),
    },
  },
  data() {
    return { activeVariant: this.variant };
  },
  watch: {
    variant() {
      this.pickVariant();
      this.seed();
      if (this.reduced) this.draw();
    },
  },
  mounted() {
    const canvas = this.$refs.canvas;
    this.ctx = canvas.getContext('2d');
    this.mouse = { x: -9999, y: -9999, active: false };
    this.running = false;
    this.t = 0;
    this.reduced = prefersReducedMotion();

    this.resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = rect.width;
      this.h = rect.height;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.pickVariant();
      this.seed();
      if (this.reduced) this.draw();
    };
    this.ro = new ResizeObserver(this.resize);
    this.ro.observe(canvas);

    if (this.reduced) return;

    if (hasFinePointer()) {
      this.onMove = (e) => {
        const r = canvas.getBoundingClientRect();
        this.mouse.x = e.clientX - r.left;
        this.mouse.y = e.clientY - r.top;
        this.mouse.active =
          this.mouse.x >= 0 && this.mouse.y >= 0 && this.mouse.x <= r.width && this.mouse.y <= r.height;
      };
      window.addEventListener('pointermove', this.onMove, { passive: true });
    }

    this.io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) this.start();
      else this.stop();
    });
    this.io.observe(canvas);

    this.onVisibility = () => (document.hidden ? this.stop() : this.start());
    document.addEventListener('visibilitychange', this.onVisibility);
  },
  beforeUnmount() {
    this.stop();
    if (this.ro) this.ro.disconnect();
    if (this.io) this.io.disconnect();
    if (this.onMove) window.removeEventListener('pointermove', this.onMove);
    if (this.onVisibility) document.removeEventListener('visibilitychange', this.onVisibility);
  },
  methods: {
    pickVariant() {
      this.activeVariant = this.variant;
    },
    start() {
      if (this.running || this.reduced) return;
      this.running = true;
      const tick = () => {
        if (!this.running) return;
        this.t += 1;
        this.step();
        this.draw();
        this.raf = requestAnimationFrame(tick);
      };
      this.raf = requestAnimationFrame(tick);
    },
    stop() {
      this.running = false;
      cancelAnimationFrame(this.raf);
    },
    seed() {
      if (!this.w) return;
      if (this.activeVariant === 'network') this.seedNetwork();
      else if (this.activeVariant === 'grid') this.seedGrid();
      else this.seedSystem();
    },
    step() {
      if (this.activeVariant === 'network') this.stepNetwork();
      else if (this.activeVariant === 'grid') this.stepGrid();
      else this.stepSystem();
    },
    draw() {
      this.ctx.clearRect(0, 0, this.w, this.h);
      if (this.activeVariant === 'network') this.drawNetwork();
      else if (this.activeVariant === 'grid') this.drawGrid();
      else this.drawSystem();
    },

    /* ---------------- network ---------------- */
    seedNetwork() {
      const count = Math.round(Math.min(80, Math.max(24, (this.w * this.h) / 16000)));
      this.nodes = Array.from({ length: count }, () => ({
        x: Math.random() * this.w,
        y: Math.random() * this.h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: 1.2 + Math.random() * 1.4,
        heat: 0,
      }));
    },
    stepNetwork() {
      const { w, h, mouse } = this;
      this.nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        let target = 0;
        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const d = Math.hypot(dx, dy);
          if (d < REACH) {
            target = 1 - d / REACH;
            n.x += dx * 0.012 * target;
            n.y += dy * 0.012 * target;
          }
        }
        n.heat += (target - n.heat) * 0.08;
      });
    },
    drawNetwork() {
      const { ctx, nodes, mouse } = this;
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > LINK) continue;
          const heat = Math.max(a.heat, b.heat);
          const alpha = (1 - d / LINK) * (0.14 + heat * 0.4);
          ctx.strokeStyle = `rgba(${heat > 0.15 ? RUST : INK}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      if (mouse.active) {
        nodes.forEach((n) => {
          if (n.heat < 0.1) return;
          ctx.strokeStyle = `rgba(${RUST}, ${(n.heat * 0.45).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(n.x, n.y);
          ctx.stroke();
        });
      }
      nodes.forEach((n) => {
        ctx.fillStyle =
          n.heat > 0.15 ? `rgba(${RUST}, ${(0.5 + n.heat * 0.5).toFixed(3)})` : `rgba(${INK}, 0.35)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + n.heat * 1.6, 0, Math.PI * 2);
        ctx.fill();
      });
    },

    /* ---------------- grid ---------------- */
    seedGrid() {
      this.dots = [];
      const ox = (this.w % GAP) / 2;
      const oy = (this.h % GAP) / 2;
      for (let y = oy; y <= this.h; y += GAP) {
        for (let x = ox; x <= this.w; x += GAP) this.dots.push({ x, y, heat: 0 });
      }
    },
    stepGrid() {
      const { mouse } = this;
      this.dots.forEach((d) => {
        let target = 0;
        if (mouse.active) {
          const dist = Math.hypot(mouse.x - d.x, mouse.y - d.y);
          if (dist < LENS) target = 1 - dist / LENS;
        }
        d.heat += (target - d.heat) * 0.12;
      });
    },
    drawGrid() {
      const { ctx, mouse, t } = this;
      this.dots.forEach((d) => {
        // Slow diagonal swell so the grid breathes even without a cursor.
        const wave = this.reduced ? 0 : (Math.sin((d.x + d.y) * 0.008 - t * 0.02) + 1) / 2;
        const heat = d.heat * d.heat; // ease so the lens has a soft edge
        let x = d.x;
        let y = d.y;
        if (heat > 0.01 && mouse.active) {
          // Push outward a little, like looking through a lens.
          const dx = d.x - mouse.x;
          const dy = d.y - mouse.y;
          x += dx * heat * 0.18;
          y += dy * heat * 0.18;
        }
        const r = 1 + wave * 0.5 + heat * 2.2;
        const alpha = 0.16 + wave * 0.12 + heat * 0.7;
        ctx.fillStyle = `rgba(${heat > 0.08 ? RUST : INK}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      });
    },

    /* ---------------- system ---------------- */
    seedSystem() {
      // Jittered grid so nodes spread evenly but never look regimented.
      // Seeded random keeps the layout identical between visits.
      let seed = 7;
      const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      const cols = Math.max(2, Math.round(this.w / CELL_W));
      const rows = Math.max(3, Math.round(this.h / CELL_H));
      const cw = this.w / cols;
      const ch = this.h / rows;
      this.sysNodes = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = this.sysNodes.length;
          this.sysNodes.push({
            label: SYSTEM_LABELS[(i * 7) % SYSTEM_LABELS.length],
            px: (c + 0.2 + rand() * 0.6) * cw,
            py: (r + 0.2 + rand() * 0.6) * ch,
            phase: rand() * Math.PI * 2,
            heat: 0,
            links: [],
          });
        }
      }
      // Keep the copy readable: a node whose label would sit on top of
      // text keeps a faint dot but loses its label and hover.
      const rects = this.textRects();
      this.ctx.font = SYSTEM_FONT;
      this.sysNodes.forEach((n) => {
        const box = {
          l: n.px - 14,
          r: n.px + 18 + this.ctx.measureText(n.label).width,
          t: n.py - 16,
          b: n.py + 16,
        };
        n.muted = box.r > this.w - 8 || rects.some((q) => box.l < q.r && box.r > q.l && box.t < q.b && box.b > q.t);
      });

      // Link each node to its two nearest neighbours.
      const seen = new Set();
      this.sysLinks = [];
      this.sysNodes.forEach((a, ai) => {
        this.sysNodes
          .map((b, bi) => ({ bi, d: Math.hypot(a.px - b.px, a.py - b.py) }))
          .filter((o) => o.bi !== ai)
          .sort((x, y) => x.d - y.d)
          .slice(0, 2)
          .forEach(({ bi }) => {
            const key = ai < bi ? ai + '-' + bi : bi + '-' + ai;
            if (seen.has(key)) return;
            seen.add(key);
            const b = this.sysNodes[bi];
            a.links.push(b);
            b.links.push(a);
            const k = this.sysLinks.length;
            // Each link carries one pulse, staggered so they never move in step.
            this.sysLinks.push({ a, b, offset: (k * 0.37) % 1, speed: 0.002 + (k % 3) * 0.0007 });
          });
      });
    },
    textRects() {
      // Line boxes of every piece of copy in the hero, relative to the canvas.
      const hero = this.$refs.canvas.parentElement;
      const c = this.$refs.canvas.getBoundingClientRect();
      const out = [];
      hero.querySelectorAll('.status-pill, h1, .hero-sub, .hero-cta > *, .hero-stats > *').forEach((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const list = el.matches('h1, .hero-sub') ? range.getClientRects() : [el.getBoundingClientRect()];
        for (const r of list) {
          if (r.width && r.height) {
            out.push({ l: r.left - c.left - 10, r: r.right - c.left + 10, t: r.top - c.top - 8, b: r.bottom - c.top + 8 });
          }
        }
      });
      return out;
    },
    stepSystem() {
      const { mouse, t } = this;
      this.sysNodes.forEach((n) => {
        // Gentle float around the anchor point.
        n.cx = n.px + Math.sin(t * 0.012 + n.phase) * 6;
        n.cy = n.py + Math.cos(t * 0.01 + n.phase) * 5;
        n.target = 0;
      });
        if (mouse.active) {
        this.sysNodes.forEach((n) => {
          if (n.muted) return;
          const d = Math.hypot(mouse.x - n.cx, mouse.y - n.cy);
          if (d < NODE_REACH) {
            n.target = 1;
            n.links.forEach((m) => (m.target = Math.max(m.target, 0.6)));
          } else if (d < NODE_REACH * 2.2) n.target = Math.max(n.target, 0.2);
        });
      }
      this.sysNodes.forEach((n) => {
        n.heat += (n.target - n.heat) * 0.12;
      });
    },
    drawSystem() {
      const { ctx, t } = this;
      if (this.reduced) {
        this.sysNodes.forEach((n) => {
          n.cx = n.px;
          n.cy = n.py;
        });
      }

      // Links
      this.sysLinks.forEach((l) => {
        const heat = Math.max(l.a.heat, l.b.heat);
        ctx.strokeStyle = heat > 0.3 ? `rgba(${RUST}, ${(0.25 + heat * 0.4).toFixed(3)})` : `rgba(${INK}, 0.2)`;
        ctx.lineWidth = heat > 0.3 ? 1.4 : 1;
        ctx.setLineDash(heat > 0.3 ? [] : [3, 5]);
        ctx.beginPath();
        ctx.moveTo(l.a.cx, l.a.cy);
        ctx.lineTo(l.b.cx, l.b.cy);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Pulses travelling along links
      if (!this.reduced) {
        this.sysLinks.forEach((l) => {
          const p = (l.offset + t * l.speed) % 1;
          const x = l.a.cx + (l.b.cx - l.a.cx) * p;
          const y = l.a.cy + (l.b.cy - l.a.cy) * p;
          const heat = Math.max(l.a.heat, l.b.heat);
          const fade = Math.sin(p * Math.PI); // fade in/out at the ends
          ctx.fillStyle = `rgba(${RUST}, ${(fade * (0.45 + heat * 0.5)).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, 2 + heat, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Nodes + labels
      ctx.font = SYSTEM_FONT;
      ctx.textBaseline = 'middle';
      this.sysNodes.forEach((n) => {
        if (n.muted && n.heat < 0.05) {
          ctx.fillStyle = `rgba(${INK}, 0.18)`;
          ctx.beginPath();
          ctx.arc(n.cx, n.cy, 2, 0, Math.PI * 2);
          ctx.fill();
          return;
        }
        const hot = n.heat > 0.5;
        // Halo
        if (n.heat > 0.05) {
          ctx.fillStyle = `rgba(246, 217, 191, ${(n.heat * 0.6).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(n.cx, n.cy, 13 + n.heat * 8, 0, Math.PI * 2);
          ctx.fill();
        }
        // Node ring
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = hot ? `rgb(${RUST})` : `rgba(${INK}, ${(0.32 + n.heat * 0.68).toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(n.cx, n.cy, 3.5 + n.heat * 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Label
        ctx.fillStyle = hot ? `rgb(${RUST})` : `rgba(${INK}, ${(0.42 + n.heat * 0.58).toFixed(3)})`;
        ctx.fillText(n.label, n.cx + 10, n.cy);
      });
    },
  },
};
</script>

<style scoped>
.hero-network {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}
/* Network and grid fill the hero: strongest on the right where the glow
   sits, fading toward the headline so the text stays the focus. */
.hero-network.is-network,
.hero-network.is-grid,
.hero-network.is-system {
  -webkit-mask-image: radial-gradient(ellipse 75% 85% at 72% 38%, #000 35%, rgba(0, 0, 0, 0.18) 100%);
  mask-image: radial-gradient(ellipse 75% 85% at 72% 38%, #000 35%, rgba(0, 0, 0, 0.18) 100%);
}
/* The node field sits further back so it reads as texture, not content. */
.hero-network.is-system {
  opacity: 0.8;
}
</style>
