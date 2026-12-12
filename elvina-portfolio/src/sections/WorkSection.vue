<template>
  <section id="work" class="work">
    <div class="container">
      <div v-reveal class="work-header">
        <div class="work-head-main">
          <div class="section-label work-eyebrow">Selected work</div>
          <h2 v-split class="work-title">
            A few complicated products I've helped make easier to <em>work with</em>.
          </h2>
          <p class="work-sub">
            Clinical documentation, dispatch operations, recruitment pipelines, driver performance,
            and the systems sitting behind them.
          </p>
        </div>
        <div class="section-label work-range">2021 — 2026</div>
      </div>

      <!-- One case per row, text-left, visual-right. -->
      <div class="bento">
        <router-link
          v-for="(item, i) in cases"
          :key="item.product"
          v-reveal="i * 80"
          :to="item.to"
          v-tilt="1.2"
          data-cursor-label="View"
          class="bento-card"
          :class="[`bento-${item.size}`, `bento-${item.key}`]"
        >
          <div class="bento-text">
            <div class="bento-eyebrow">
              <span class="bento-product">{{ item.product }}</span>
              <span v-if="item.status" class="bento-badge">{{ item.status }}</span>
            </div>
            <h3 class="bento-headline">{{ item.headline }}</h3>
            <p class="bento-desc">{{ item.desc }}</p>
            <span class="bento-cta">View project</span>
          </div>

          <div v-parallax="0.05" class="bento-visual" aria-hidden="true">
            <template v-if="item.before">
              <figure class="shot shot-before">
                <span class="shot-tag">Before</span>
                <img :src="item.before" alt="" />
              </figure>
              <figure class="shot shot-after">
                <span class="shot-tag shot-tag-accent">After</span>
                <img :src="item.shot" alt="" />
              </figure>
            </template>
            <figure v-else class="shot shot-single">
              <img :src="item.shot" alt="" />
            </figure>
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

export default {
  name: 'WorkSection',
  data() {
    return {
      cases: [
        {
          key: 'navix',
          size: 'featured',
          to: '/case-studies/navix',
          product: 'Navix Health',
          headline: 'Redesigning how clinicians document group sessions.',
          desc: 'A workflow and form redesign that reduces friction, improves note quality, and fits into the realities of a busy clinical day.',
          before: navixBefore,
          shot: navixAfter,
        },
        {
          key: 'truckpedia',
          size: 'featured',
          to: '/case-studies/truckpedia',
          product: 'Truckpedia',
          headline: 'Simplifying dispatch planning for busy teams.',
          desc: 'A clearer, more flexible dispatch calendar that helps teams stay on schedule and in sync.',
          shot: truckpediaShot,
        },
        {
          key: 'cargoos',
          size: 'featured',
          to: '/case-studies/cps',
          product: 'Cargoos CPS',
          headline: 'A clearer view of driver performance.',
          desc: 'A driver score that’s transparent, actionable, and useful for day-to-day operations.',
          shot: cpsShot,
        },
        {
          key: 'atlas',
          size: 'featured',
          to: '/case-studies/atlas',
          product: 'Atlas ATS',
          status: 'Coming soon',
          headline: 'Rebuilding an ATS around how recruiters actually work.',
          desc: 'A legacy applicant tracking system redesigned around the candidate pipeline, with AI-assisted search for executive recruiters.',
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
  gap: 24px;
}
.bento-card {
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
  transition: border-color 0.3s ease, box-shadow 0.4s ease, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.bento-card:hover,
.bento-card:focus-visible {
  border-color: var(--accent-glow);
  box-shadow: 0 24px 48px -28px rgba(11, 11, 10, 0.25);
  transform: translateY(-4px);
}
.bento-featured {
  grid-column: span 2;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: 48px;
  padding: 48px;
}
.bento-half {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  min-height: 360px;
}

.bento-eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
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
  margin-top: 16px;
  font-size: 17px;
  line-height: 1.55;
  color: var(--ink-soft);
  max-width: 440px;
}
.bento-featured .bento-desc {
  font-size: 19px;
}
.bento-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 28px;
  font-size: 17px;
  font-weight: 600;
  color: var(--accent);
}

/* ---- Visuals ------------------------------------------------------- */
.bento-visual {
  position: relative;
  display: flex;
  gap: 16px;
  height: 100%;
  min-height: 280px;
}
.bento-featured .bento-visual {
  min-height: 340px;
}
.shot {
  position: relative;
  flex: 1;
  margin: 0;
  border-radius: 14px;
  border: 1px solid var(--rule);
  background: var(--bg);
  overflow: hidden;
  box-shadow: 0 16px 36px -20px rgba(11, 11, 10, 0.3);
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.shot img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top left;
  transition: scale 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}
.bento-card:hover .shot img {
  scale: 1.035;
}
.bento-card:hover .shot-after,
.bento-card:hover .shot-single {
  transform: translateY(-6px);
}
.shot-tag {
  position: absolute;
  z-index: 1;
  top: 12px;
  left: 12px;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 12px;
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
.shot-before,
.shot-after {
  padding-top: 44px;
}
.shot-before img,
.shot-after img {
  top: 44px;
  height: calc(100% - 44px);
}
.shot-before {
  background: var(--bg-soft);
}
.shot-before img {
  opacity: 0.85;
}
/* The phone mockup is tall and narrow — show it whole rather than cropped. */
.bento-cargoos .shot-single {
  border: none;
  background: none;
  box-shadow: none;
}
.bento-cargoos .shot-single img {
  object-fit: contain;
  object-position: center top;
  filter: drop-shadow(0 16px 28px rgba(11, 11, 10, 0.2));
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
    gap: 16px;
  }
  .bento-card,
  .bento-featured,
  .bento-half {
    grid-template-columns: 1fr;
    gap: 28px;
    padding: 28px;
    border-radius: 20px;
  }
  .bento-visual,
  .bento-featured .bento-visual {
    min-height: 240px;
  }
}
</style>
