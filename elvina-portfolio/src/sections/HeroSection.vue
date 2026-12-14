<template>
  <section class="hero">
    <hero-network :variant="heroVariant" />
    <div class="container">
      <div class="status-pill">Senior Product Designer · Davao, Philippines · UTC+8</div>
      <h1 v-split="{ delay: 150 }">
        Every screen is part of a
        <mark class="hl">bigger system</mark>.
      </h1>
      <p class="hero-sub">
        I design around the <span class="sub-hl">people</span>,
        <span class="sub-hl">permissions</span>, and <span class="sub-hl">decisions</span> that keep
        complex systems working.
      </p>
      <div class="hero-cta">
        <router-link :to="{ path: '/home', hash: '#work' }" v-magnetic class="btn btn-primary">
          View selected work
        </router-link>
        <router-link :to="{ path: '/home', hash: '#contact' }" v-magnetic class="btn btn-secondary">
          Get in touch
        </router-link>
      </div>
      <div ref="stats" class="hero-stats">
        <div v-for="(stat, i) in stats" :key="stat.label" class="stat" @mouseenter="replay(i)">
          <!-- Odometer: each digit is a reel of 0–9 that rolls to its value. -->
          <div
            class="stat-num"
            :class="{ 'is-rolled': rolled[i], 'no-anim': instant[i] }"
            :aria-label="String(stat.value)"
          >
            <span v-for="(d, pos) in digits(stat.value)" :key="pos" class="digit" aria-hidden="true">
              <span class="reel" :style="{ '--stop': stopFor(d, pos), '--digit-delay': pos * 90 + 'ms' }">
                <span v-for="n in 30" :key="n">{{ (n - 1) % 10 }}</span>
              </span>
            </span>
          </div>
          <!-- eslint-disable-next-line vue/no-v-html -->
          <div class="stat-label" v-html="stat.label"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import HeroNetwork from '@/components/HeroNetwork.vue';

// Held back until the stats row's own fadeUp (0.4s delay) has started.
const ROLL_START_MS = 600;
// Matches the .reel transition, so a hover can't restart a roll mid-spin.
const ROLL_MS = 2000;

export default {
  name: 'HeroSection',
  components: { HeroNetwork },
  computed: {
    // Preview other backgrounds with ?hero=network or ?hero=grid.
    heroVariant() {
      const v = this.$route.query.hero;
      return ['network', 'grid', 'system'].includes(v) ? v : 'system';
    },
  },
  data() {
    return {
      stats: [
        { value: 6, label: 'Years in product<br />and UX design' },
        { value: 15, label: 'Products designed<br />and shipped' },
        { value: 5, label: 'Industries across<br />B2B SaaS' },
        { value: 3, label: 'Core product surfaces<br />Web · Mobile · AI' },
      ],
      rolled: [false, false, false, false],
      instant: [false, false, false, false],
      busy: [false, false, false, false],
    };
  },
  mounted() {
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.reduced) {
      this.instant = this.stats.map(() => true);
      this.rolled = this.stats.map(() => true);
      return;
    }
    // Roll when the bar comes into view (on load for most screens).
    this.io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        this.io.disconnect();
        this.startTimer = setTimeout(() => {
          this.rolled = this.stats.map(() => true);
          this.stats.forEach((_, i) => this.lock(i, ROLL_MS + i * 140));
        }, ROLL_START_MS);
      },
      { threshold: 0.4 }
    );
    this.io.observe(this.$refs.stats);
  },
  beforeUnmount() {
    clearTimeout(this.startTimer);
    if (this.io) this.io.disconnect();
  },
  methods: {
    // Two digits, so 6 reads as 06 and lines up with 15 in the same row.
    digits(n) {
      return String(n).padStart(2, '0').split('').map(Number);
    },
    // Reel position to stop on. The ones digit spins two full turns and
    // the tens digit one, like a real odometer.
    stopFor(d, pos) {
      return (pos === 0 ? 10 : 20) + d;
    },
    lock(i, ms) {
      this.busy[i] = true;
      setTimeout(() => (this.busy[i] = false), ms);
    },
    // Hovering a stat snaps its reels back to zero and rolls them again.
    replay(i) {
      if (this.reduced || !this.rolled[i] || this.busy[i]) return;
      this.instant[i] = true;
      this.rolled[i] = false;
      this.$nextTick(() => {
        // Two frames: let the browser paint the reset before rolling again.
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            this.instant[i] = false;
            this.rolled[i] = true;
            this.lock(i, ROLL_MS);
          })
        );
      });
    },
  },
};
</script>

<style scoped>
.hero {
  padding-top: 140px;
  padding-bottom: 120px;
  border-bottom: 1px solid var(--rule);
  position: relative;
  overflow: hidden;
}
.hero::before {
  content: '';
  position: absolute;
  top: 0;
  right: -10%;
  width: 70%;
  height: 100%;
  background: radial-gradient(
    circle at 70% 30%,
    rgba(216, 118, 87, 0.15) 0%,
    rgba(244, 212, 197, 0.08) 30%,
    transparent 60%
  );
  pointer-events: none;
  z-index: 0;
}
.hero::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: -5%;
  width: 50%;
  height: 60%;
  background: radial-gradient(circle at 30% 70%, rgba(200, 165, 114, 0.1) 0%, transparent 50%);
  pointer-events: none;
  z-index: 0;
}
.hero .container {
  position: relative;
  z-index: 1;
}
.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 18px;
  background: var(--bg);
  border: 1px solid var(--rule);
  border-radius: 999px;
  font-family: var(--mono);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: var(--ink-soft);
  margin-bottom: 48px;
  animation: fadeUp 0.8s ease-out;
  box-shadow: 0 1px 2px rgba(11, 11, 10, 0.03);
}
.status-pill::before {
  content: '';
  display: inline-block;
  width: 7px;
  height: 7px;
  background: #4ade80;
  border-radius: 50%;
  box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.2);
  animation: pulse 2s infinite;
}
.hero h1 {
  font-family: var(--display);
  font-size: clamp(54px, 9vw, 144px);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.04em;
  max-width: 1200px;
  margin-bottom: 48px;
  font-variation-settings: 'opsz' 96, 'wdth' 90;
}
/* Accent rule under the phrase instead of a filled highlight —
   scales with the type and skips descenders. */
.hero h1 .hl {
  /* Room under the baseline so the gradient fill covers the g and y descenders. */
  padding: 0 0 0.3em;
  margin-bottom: -0.3em;
  font-family: var(--display);
  font-weight: 700;
  letter-spacing: -0.04em;
  color: var(--fire-5);
  background: var(--fire-gradient);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
/* Both hero paragraphs run the full container row, matching the headline block. */
.hero-sub {
  font-size: 21px;
  line-height: 1.5;
  font-weight: 600;
  color: var(--ink);
  margin-bottom: 48px;
  max-width: 820px;
  text-wrap: balance;
  animation: fadeUp 1s ease-out 0.2s both;
}
.hero-sub .sub-hl {
  color: var(--accent);
}
.hero-cta {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 96px;
  animation: fadeUp 1.1s ease-out 0.3s both;
}
.hero-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
  /* Floating pill bar, same rounding as the buttons. */
  padding: 30px 48px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.4);
  -webkit-backdrop-filter: blur(3px);
  backdrop-filter: blur(3px);
  border: 1px solid rgba(74, 69, 62, 0.08);
  box-shadow: 0 10px 30px -12px rgba(43, 26, 14, 0.18), 0 2px 6px rgba(43, 26, 14, 0.05);
  animation: fadeUp 1.2s ease-out 0.4s both;
}
.stat {
  padding-right: 32px;
  padding-left: 32px;
  border-right: 1px solid var(--rule);
}
.stat:last-child {
  border-right: none;
}
.stat-num {
  font-family: var(--display);
  font-size: 64px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--ink);
  margin-bottom: 8px;
  display: flex;
  align-items: baseline;
  gap: 0;
  font-variation-settings: 'opsz' 72, 'wdth' 90, 'wght' 500;
}
.stat-num .digit {
  display: inline-block;
  height: 1em;
  overflow: hidden;
  font-variant-numeric: tabular-nums;
}
.stat-num .reel {
  display: flex;
  flex-direction: column;
  translate: 0 0;
  transition: translate 1.7s cubic-bezier(0.16, 1, 0.3, 1);
  transition-delay: calc(var(--stat-delay, 0ms) + var(--digit-delay, 0ms));
}
.stat-num .reel > span {
  height: 1em;
  line-height: 1;
}
.stat-num.is-rolled .reel {
  translate: 0 calc(var(--stop) * -1em);
}
/* Stats land left to right on the first roll; a hover replay starts at once. */
.stat:nth-child(2) .stat-num { --stat-delay: 140ms; }
.stat:nth-child(3) .stat-num { --stat-delay: 280ms; }
.stat:nth-child(4) .stat-num { --stat-delay: 420ms; }
.stat:hover .stat-num { --stat-delay: 0ms; }
.stat-num.no-anim .reel {
  transition: none;
}
.stat-num .plus {
  font-family: var(--mono);
  font-size: 20px;
  color: var(--accent);
  margin-left: 4px;
}
.stat-label {
  font-family: var(--mono);
  font-size: 13px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--ink-soft);
  line-height: 1.5;
}

@media (max-width: 900px) {
  .hero {
    padding-top: 110px;
    padding-bottom: 80px;
  }
  .hero-stats {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px 0;
    /* Two rows do not suit a full pill, so round the corners instead. */
    padding: 28px 8px;
    border-radius: 32px;
  }
  .stat:nth-child(2) {
    border-right: none;
  }
  .stat {
    padding: 0 18px 16px;
  }
}
</style>
