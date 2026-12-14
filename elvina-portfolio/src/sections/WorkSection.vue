<template>
  <section id="work" class="work">
    <div class="container">
      <div v-reveal class="work-header">
        <div class="work-head-main">
          <h2 v-split class="work-title">Selected <em>work</em>.</h2>
        </div>
        <div class="section-label work-range">2021 — 2026</div>
      </div>

      <!-- One case per row. Cards pin and stack as you scroll; the layout
           alternates text-left / visual-left. -->
      <div ref="stack" class="bento">
        <router-link
          v-for="(item, i) in cases"
          :key="item.product"
          v-reveal="i * 80"
          :to="item.to"
          v-tilt="1.2"
          data-cursor-label="View"
          class="bento-card"
          :class="[`bento-${item.size}`, `bento-${item.key}`]"
          :style="{ '--i': i }"
        >
          <div class="bento-text">
            <div class="bento-eyebrow">
              <span class="bento-product">{{ item.product }}</span>
              <span class="bento-role">· {{ item.role }}</span>
              <span v-if="item.status" class="bento-badge">{{ item.status }}</span>
            </div>
            <h3 class="bento-headline">{{ item.headline }}</h3>
            <p class="bento-desc">{{ item.desc }}</p>
            <span v-if="item.status !== 'Coming soon'" class="bento-cta">
              Explore the case study
            </span>
          </div>

          <!-- Brand gradient panel; screenshots sit in browser frames that
               bleed off the bottom edge. -->
          <div class="bento-visual" aria-hidden="true">
            <div v-parallax="0.04" class="bento-frames">
              <template v-if="item.before">
                <figure class="shot shot-before">
                  <span class="shot-bar"><i></i><i></i><i></i></span>
                  <span class="shot-tag">Before</span>
                  <img :src="item.before" alt="" />
                </figure>
                <figure class="shot shot-after">
                  <span class="shot-bar"><i></i><i></i><i></i></span>
                  <span class="shot-tag shot-tag-accent">After</span>
                  <img :src="item.shot" alt="" />
                </figure>
              </template>
              <figure v-else-if="item.device === 'phone'" class="shot shot-phone">
                <img :src="item.shot" alt="" />
              </figure>
              <figure v-else class="shot shot-single">
                <span class="shot-bar"><i></i><i></i><i></i></span>
                <img :src="item.shot" alt="" />
              </figure>
            </div>
          </div>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script>
import navixBefore from '@/assets/navix-group-note-before.png';
import navixAfter from '@/assets/navix-group-note-after.png';
import cpsShot from '@/assets/work/cargoos-cps-score-mobile.png';
import truckpediaShot from '@/assets/work/truckpedia-dispatch-calendar.png';
import atlasShot from '@/assets/work/atlas-dashboard.png';

import { prefersReducedMotion } from '@/utils/motion';

// Stacking only where a whole card fits under the nav on screen.
const STACK_QUERY = '(min-width: 901px) and (min-height: 700px)';

export default {
  name: 'WorkSection',
  mounted() {
    if (prefersReducedMotion()) return;
    this.mq = window.matchMedia(STACK_QUERY);
    this.onScroll = () => {
      if (this.frame) return;
      this.frame = requestAnimationFrame(() => {
        this.frame = null;
        this.updateStack();
      });
    };
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onScroll, { passive: true });
    this.updateStack();
  },
  beforeUnmount() {
    if (this.onScroll) {
      window.removeEventListener('scroll', this.onScroll);
      window.removeEventListener('resize', this.onScroll);
    }
    cancelAnimationFrame(this.frame);
  },
  methods: {
    // As the next card slides up over a pinned card, the pinned one
    // shrinks back and fades a little (--stack-p goes 0 → 1).
    updateStack() {
      const cards = [...this.$refs.stack.children];
      const vh = window.innerHeight;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        let p = 0;
        if (next && this.mq.matches) {
          const nextTop = parseFloat(getComputedStyle(next).top) || 0;
          const travel = vh - nextTop;
          p = Math.min(Math.max((vh - next.getBoundingClientRect().top) / travel, 0), 1);
        }
        card.style.setProperty('--stack-p', p.toFixed(3));
      });
    },
  },
  data() {
    return {
      // Order and copy from the December 2026 copy revision.
      cases: [
        {
          key: 'navix',
          size: 'featured',
          to: '/case-studies/navix',
          product: 'Navix Health',
          role: 'Lead Product Designer',
          headline: 'Document the group session once.',
          desc: 'I redesigned Group Notes so clinicians could enter shared session details once and keep each patient’s notes separate.',
          before: navixBefore,
          shot: navixAfter,
        },
        {
          key: 'truckpedia',
          size: 'featured',
          to: '/case-studies/truckpedia',
          product: 'Truckpedia',
          role: 'UX/UI Designer',
          headline: 'See where the next load fits before assigning it.',
          desc: 'Dispatchers had to piece together the wider schedule before assigning a load. I brought unassigned loads and scheduled work into one planning calendar so they could see where a new assignment fit into the day.',
          shot: truckpediaShot,
        },
        {
          key: 'cargoos',
          size: 'featured',
          to: '/case-studies/cps',
          product: 'Cargoos CPS',
          role: 'Product Designer & Strategist',
          status: 'Beta',
          device: 'phone',
          headline: 'When a driver’s score changes, show why.',
          desc: 'I designed three views of the same scoring system. Drivers could see what contributed to their score, carriers could review the trip activity behind it, and admins could investigate anomalies.',
          shot: cpsShot,
        },
        {
          key: 'atlas',
          size: 'featured',
          to: '/case-studies/atlas',
          product: 'Atlas ATS',
          role: 'Design Consultant/Freelance',
          // No write-up yet, so the card shows this badge instead of a CTA.
          status: 'Coming soon',
          headline: 'Make candidate information easier to work with.',
          desc: 'I worked on the redesign of a legacy applicant tracking system for executive search, clarifying how recruiters move between candidate profiles and hiring pipelines as they decide who moves forward.',
          shot: atlasShot,
        },
      ],
    };
  },
};
</script>

<style scoped>
.work {
  padding: 160px 0;
  border-bottom: 1px solid var(--rule);
}
.work-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 64px;
  gap: 32px;
}
.work-eyebrow {
  margin-bottom: 24px;
}
.work-range {
  margin-bottom: 8px;
}
.work-head-main {
  max-width: 820px;
}
.work-title {
  font-family: var(--display);
  font-size: clamp(38px, 5vw, 64px);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1;
  font-variation-settings: 'opsz' 96, 'wdth' 95;
}
.work-title em {
  font-style: normal;
  font-family: var(--display);
  font-weight: 700;
  letter-spacing: -0.04em;
  color: var(--fire-5);
  background: var(--fire-gradient);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.work-sub {
  margin-top: 24px;
  font-size: 19px;
  line-height: 1.6;
  color: var(--ink-soft);
  max-width: 640px;
}

/* ---- Bento grid ---------------------------------------------------- */
.bento {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 56px;
}
.bento-card {
  --lift: 0px;
  display: grid;
  align-items: center;
  gap: 32px;
  padding: 40px;
  border-radius: 24px;
  border: 1px solid var(--rule);
  background: var(--bg-card);
  color: inherit;
  text-decoration: none;
  overflow: hidden;
  /* A soft shadow above each card so its edge reads when it slides over
     the one before it. */
  box-shadow: 0 -16px 40px -28px rgba(11, 11, 10, 0.22);
  transform-origin: center top;
  transform: translateY(var(--lift)) scale(calc(1 - var(--stack-p, 0) * 0.06));
  transition: border-color 0.3s ease, box-shadow 0.4s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
/* Wash over a card as the next one covers it. */
.bento-card::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 3;
  border-radius: inherit;
  background: var(--bg);
  opacity: calc(var(--stack-p, 0) * 0.55);
  pointer-events: none;
}
.bento-card:hover,
.bento-card:focus-visible {
  --lift: -4px;
  border-color: var(--accent-glow);
  box-shadow: 0 24px 48px -28px rgba(11, 11, 10, 0.25);
}

/* Stacking cards: each one pins a little lower than the last, so a strip
   of every earlier card stays visible above the current one. */
@media (min-width: 901px) and (min-height: 700px) {
  .bento-card {
    position: sticky;
    top: calc(104px + var(--i, 0) * 22px);
  }
}

/* Alternate sides: visual on the left for every second case. */
.bento-featured:nth-child(even) {
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
}
.bento-featured:nth-child(even) .bento-visual {
  order: -1;
}
.bento-featured {
  grid-column: span 2;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: 72px;
  padding: 64px;
}
.bento-half {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  min-height: 360px;
}

.bento-eyebrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 24px;
}
.bento-product {
  font-family: var(--mono);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
}
.bento-badge {
  font-size: 12px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--accent-glow);
  color: var(--accent);
}
.bento-headline {
  font-family: var(--display);
  font-size: clamp(26px, 2.6vw, 34px);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: var(--ink);
  font-variation-settings: 'opsz' 96, 'wdth' 95;
}
.bento-featured .bento-headline {
  font-size: clamp(32px, 3.8vw, 52px);
}
.bento-desc {
  margin-top: 24px;
  font-size: 17px;
  line-height: 1.55;
  color: var(--ink-soft);
  max-width: 440px;
}
.bento-featured .bento-desc {
  font-size: 19px;
}
.bento-role {
  font-family: var(--mono);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-soft);
  margin-left: -4px;
}
.bento-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 40px;
  font-size: 17px;
  font-weight: 600;
  color: var(--accent);
}

/* ---- Visuals ------------------------------------------------------- */
.bento-visual {
  position: relative;
  display: flex;
  align-self: stretch;
  min-height: 420px;
  padding: 40px;
  border-radius: 20px;
  overflow: hidden;
  /* Brand panel: peach glow warming toward rust in the far corner. */
  background:
    radial-gradient(90% 80% at 0% 0%, #fdf1e7 0%, rgba(253, 241, 231, 0) 60%),
    radial-gradient(70% 70% at 100% 100%, rgba(149, 52, 21, 0.22) 0%, rgba(149, 52, 21, 0) 65%),
    linear-gradient(135deg, #fbeadd 0%, #f6d9bf 55%, #f0c4a6 100%);
  box-shadow: inset 0 0 0 1px rgba(149, 52, 21, 0.08);
}
.bento-frames {
  display: flex;
  gap: 16px;
  flex: 1;
  align-items: stretch;
}
.shot {
  position: relative;
  flex: 1;
  margin: 0;
  border-radius: 12px;
  border: 1px solid rgba(11, 11, 10, 0.08);
  background: var(--bg);
  overflow: hidden;
  box-shadow: 0 18px 40px -18px rgba(92, 28, 16, 0.35);
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
/* Browser chrome: three dots and an address pill. */
.shot-bar {
  position: absolute;
  z-index: 1;
  inset: 0 0 auto;
  height: 32px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 14px;
  background: #ffffff;
  border-bottom: 1px solid var(--rule);
}
.shot-bar i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ddd8cf;
}
.shot-bar::after {
  content: '';
  margin: 0 auto;
  width: 38%;
  height: 12px;
  border-radius: 999px;
  background: var(--bg-soft);
}
.shot img {
  position: absolute;
  inset: 32px 0 0;
  width: 100%;
  height: calc(100% - 32px);
  object-fit: cover;
  object-position: top left;
  transition: scale 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}
.bento-card:hover .shot img {
  scale: 1.035;
}
.bento-card:hover .shot-after,
.bento-card:hover .shot-single,
.bento-card:hover .shot-phone {
  transform: translateY(-6px);
}
/* Before/After label sits in the right of the browser bar. */
.shot-tag {
  position: absolute;
  z-index: 2;
  top: 5px;
  right: 10px;
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  background: var(--bg-soft);
  border: 1px solid var(--rule);
  color: var(--ink-soft);
}
.shot-tag-accent {
  background: var(--accent);
  border-color: var(--accent);
  color: white;
}
.shot-before img {
  opacity: 0.85;
}
/* The phone mockup is tall and narrow — show it whole, no browser frame. */
.shot-phone {
  border: none;
  background: none;
  box-shadow: none;
  border-radius: 0;
  overflow: visible;
}
.bento-card:hover .shot-phone img {
  scale: 1;
}
.shot-phone img {
  inset: 0;
  height: 100%;
  object-fit: contain;
  object-position: center;
  filter: drop-shadow(0 16px 28px rgba(92, 28, 16, 0.25));
}

@media (prefers-reduced-motion: reduce) {
  .bento-card,
  .shot {
    transition-duration: 0.01ms;
  }
}

@media (max-width: 1100px) {
  .bento-half {
    grid-column: span 2;
  }
}
@media (max-width: 900px) {
  .work {
    padding: 80px 0;
  }
  .work-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
  }
  .bento {
    gap: 32px;
  }
  .bento-card,
  .bento-featured,
  .bento-half {
    grid-template-columns: 1fr;
    gap: 28px;
    padding: 28px;
    border-radius: 20px;
  }
  .bento-featured:nth-child(even) {
    grid-template-columns: 1fr;
  }
  .bento-featured:nth-child(even) .bento-visual {
    order: 0;
  }
  .bento-visual,
  .bento-featured .bento-visual {
    min-height: 260px;
    padding: 24px;
  }
}
</style>
