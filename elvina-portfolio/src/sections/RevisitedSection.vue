<template>
  <section id="revisited" class="revisited">
    <div class="container">
      <div v-reveal class="revisited-header">
        <div class="section-label revisited-eyebrow">Other work</div>
        <h2 v-split class="revisited-title">Mobile apps, <em>revisited</em>.</h2>
      </div>

      <div ref="stack" class="revisited-grid">
        <component
          :is="item.to ? 'router-link' : 'article'"
          v-for="(item, i) in items"
          :key="item.product"
          v-reveal="i * 80"
          :to="item.to || undefined"
          :style="{ '--i': i }"
          v-tilt="1.2"
          class="rv-card"
          :class="{ 'rv-card-link': item.to }"
        >
          <div class="rv-text">
            <div class="rv-product">{{ item.kind }}</div>
            <h3 class="rv-headline">{{ item.product }}</h3>
            <p class="rv-desc">{{ item.desc }}</p>
            <a class="rv-original" :href="item.original.href" target="_blank" rel="noopener" @click.stop>
              {{ item.original.label }} ↗
            </a>
            <span v-if="item.to" class="rv-cta">View project</span>
          </div>

          <!-- Original sits behind and to the left; the redesign is the hero. -->
          <div class="rv-phones">
            <figure
              v-for="phone in item.phones"
              :key="phone.caption"
              class="rv-phone-fig"
              :class="`rv-phone-${phone.kind}`"
            >
              <div class="rv-phone" :class="{ 'rv-phone-empty': !phone.src }">
                <img v-if="phone.src" :src="phone.src" :alt="`${item.product} — ${phone.caption}`" />
                <span v-else class="rv-phone-placeholder" aria-hidden="true">Screen</span>
              </div>
              <figcaption>{{ phone.caption }}</figcaption>
            </figure>
          </div>
        </component>
      </div>
    </div>
  </section>
</template>

<script>
import docaynOriginal from '@/assets/revisited/docayn-home-original.png';
import docaynRedesign from '@/assets/revisited/docayn-home.png';
import fishbaseOriginal from '@/assets/revisited/fishbase-species-detail-original.png';
import fishbaseRedesign from '@/assets/revisited/fishbase-species-detail.png';

import { prefersReducedMotion } from '@/utils/motion';

// Same stacking as Selected work: only where a whole card fits on screen.
const STACK_QUERY = '(min-width: 901px) and (min-height: 700px)';

/*
 * To add screenshots: drop the PNGs into src/assets/revisited/, import them
 * here, and set `src` on the matching phone. Portrait phone screens (~9:19.5)
 * fit the frame best. Set `to` once a write-up page exists.
 */
export default {
  name: 'RevisitedSection',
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
      items: [
        {
          product: 'Doc Ayn',
          kind: 'Independent redesign concept',
          desc: 'I revisited the patient home screen to give appointment booking a clear starting point while keeping reminders and health tools easy to find.',
          original: {
            label: 'Original Android app · 1K+ Google Play downloads',
            href: 'https://play.google.com/store/apps/details?id=com.docayn.app',
          },
          to: '',
          phones: [
            // Home screen, before and after.
            { kind: 'original', caption: 'Original design', src: docaynOriginal },
            { kind: 'redesign', caption: 'Independent redesign', src: docaynRedesign },
          ],
        },
        {
          product: 'FishBase Guide',
          kind: 'Independent redesign concept',
          desc: 'Finding a species is one thing. Understanding what “size at maturity” means is another. I’m revisiting the species screen so readers can interpret unfamiliar measurements and understand conservation status without relying on colour alone.',
          original: {
            label: 'Original Android app · 10K+ Google Play downloads',
            href: 'https://play.google.com/store/apps/details?id=se.fishbase.qquatics',
          },
          to: '',
          phones: [
            // Species detail screen, before and after.
            { kind: 'original', caption: 'Original design', src: fishbaseOriginal },
            { kind: 'redesign', caption: 'Independent redesign', src: fishbaseRedesign },
          ],
        },
      ],
    };
  },
};
</script>

<style scoped>
/* Top padding = the 120px section rhythm + 72px of clearance so the header
   doesn't sit tight under the fixed nav when it scrolls to the top. */
.revisited {
  padding: 192px 0 160px;
  border-bottom: 1px solid var(--rule);
}
.revisited-header {
  max-width: 720px;
  margin-bottom: 48px;
}
.revisited-eyebrow {
  margin-bottom: 20px;
}
.revisited-title {
  font-family: var(--display);
  font-size: clamp(32px, 3.6vw, 48px);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1.05;
  font-variation-settings: 'opsz' 96, 'wdth' 95;
}
.revisited-title em {
  font-style: normal;
  font-weight: 700;
  color: var(--fire-5);
  background: var(--fire-gradient);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.revisited-sub {
  margin-top: 16px;
  font-size: 17px;
  line-height: 1.6;
  color: var(--ink-soft);
}

/* ---- Cards: one per row, text 40% / phones 60% ---------------------- */
.revisited-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 56px;
}
.rv-card {
  position: relative;
  --lift: 0px;
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  /* Top-aligned so the eyebrows line up across cards. */
  align-items: start;
  gap: 48px;
  padding: 48px;
  border-radius: 24px;
  border: 1px solid var(--rule);
  background: var(--bg-card);
  color: inherit;
  text-decoration: none;
  box-shadow: 0 -16px 40px -28px rgba(11, 11, 10, 0.22);
  /* Stacking: shrinks back slightly as the next card covers it. */
  transform-origin: center top;
  transform: translateY(var(--lift)) scale(calc(1 - var(--stack-p, 0) * 0.06));
  transition: border-color 0.3s ease, box-shadow 0.4s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
/* Wash that fades a covered card into the page. */
.rv-card::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 3;
  border-radius: inherit;
  background: var(--bg);
  opacity: calc(var(--stack-p, 0) * 0.55);
  pointer-events: none;
}
@media (min-width: 901px) and (min-height: 700px) {
  .rv-card {
    position: sticky;
    top: calc(104px + var(--i, 0) * 22px);
  }
}
.rv-card-link:hover,
.rv-card-link:focus-visible {
  border-color: var(--accent-glow);
  box-shadow: 0 24px 48px -28px rgba(11, 11, 10, 0.25);
  --lift: -4px;
}
.rv-text {
  max-width: 520px;
}
.rv-product {
  font-family: var(--mono);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 14px;
}
.rv-headline {
  font-family: var(--display);
  font-size: clamp(26px, 2.6vw, 36px);
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: -0.025em;
  color: var(--ink);
  font-variation-settings: 'opsz' 96, 'wdth' 95;
}
/* Same size as the Selected work descriptions. */
.rv-desc {
  margin-top: 20px;
  font-size: 19px;
  line-height: 1.6;
  color: var(--ink-soft);
}
.rv-original {
  display: inline-block;
  margin-top: 24px;
  font-size: 16px;
  font-weight: 500;
  color: var(--ink-soft);
  text-decoration: underline;
  text-decoration-color: var(--rule);
  text-underline-offset: 4px;
  transition: color 0.2s ease, text-decoration-color 0.2s ease;
}
.rv-original:hover {
  color: var(--accent);
  text-decoration-color: currentColor;
}
.rv-cta {
  display: inline-flex;
  gap: 8px;
  margin-top: 24px;
  font-size: 16px;
  font-weight: 600;
  color: var(--accent);
}
.rv-soon {
  display: inline-block;
  margin-top: 24px;
  font-size: 13px;
  color: var(--ink-muted);
}

/* ---- Phone pair ------------------------------------------------------
   Sized off the column's own width (container query units) so the pair
   fits whatever the card gives it: redesign = --w, original = 0.85 * --w,
   overlapped by 0.15 * --w, so the pair spans 1.7 * --w in total. Always one
   row, on every screen size — the pair just scales down. */
.rv-phones {
  container-type: inline-size;
  display: flex;
  justify-content: center;
  align-items: flex-end;
}
.rv-phone-fig {
  --w: min(220px, calc(100cqw / 1.7));
  margin: 0;
  text-align: center;
}
.rv-phone-original {
  width: calc(var(--w) * 0.85);
  margin-right: calc(var(--w) * -0.15);
  z-index: 1;
}
.rv-phone-redesign {
  width: var(--w);
  z-index: 2;
}
.rv-phone {
  position: relative;
  aspect-ratio: 9 / 19;
  border-radius: 32px;
  border: 1px solid var(--rule);
  background: var(--bg);
  overflow: hidden;
  box-shadow: 0 24px 60px -24px rgba(11, 11, 10, 0.18);
}
.rv-phone-original .rv-phone {
  opacity: 0.6;
  filter: saturate(0.6);
}
.rv-phone img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
}
.rv-phone-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-soft);
}
.rv-phone-placeholder {
  font-size: 12px;
  color: var(--ink-muted);
}
.rv-phone-fig figcaption {
  margin-top: 12px;
  font-size: 12px;
  color: var(--ink-soft);
}
/* The original's caption would otherwise sit partly under the redesign. */
.rv-phone-original figcaption {
  padding-right: 15%;
}

@media (prefers-reduced-motion: reduce) {
  .rv-card {
    transition-duration: 0.01ms;
  }
}
@media (max-width: 900px) {
  .revisited {
    padding: 136px 0 80px;
  }
  .revisited-grid {
    gap: 32px;
  }
  .rv-card {
    grid-template-columns: 1fr;
    gap: 32px;
    padding: 28px;
    border-radius: 20px;
  }
}
</style>
