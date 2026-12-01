<template>
  <section class="strengths">
    <div class="container">
      <div v-reveal class="section-label strengths-label">Working strengths</div>

    <!-- Two marquee rows drifting in opposite directions. Each track holds the
         row four times (two identical halves) so it loops seamlessly and still
         fills ultra-wide screens; the copies are hidden from screen readers so
         the strengths are only announced once. -->
    <div v-reveal="80" class="marquee-wrap">
      <div
        v-for="(row, r) in rows"
        :key="r"
        class="marquee"
        :class="r % 2 ? 'marquee-right' : 'marquee-left'"
      >
        <div class="marquee-track">
          <ul v-for="copy in 4" :key="copy" class="strengths-list" :aria-hidden="copy > 1 ? 'true' : null">
            <li v-for="item in row" :key="item" class="strength">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'StrengthsSection',
  data() {
    return {
      strengths: [
        'Systems UX',
        'Information architecture',
        'Complex workflow design',
        'Data-dense interfaces',
        'Design systems',
        'High-fidelity prototyping',
        'Accessibility-aware design',
        'Developer handoff',
        'Implementation QA',
        'AI-assisted product experiences',
        'Working knowledge of HTML and CSS',
      ],
    };
  },
  computed: {
    rows() {
      const half = Math.ceil(this.strengths.length / 2);
      return [this.strengths.slice(0, half), this.strengths.slice(half)];
    },
  },
};
</script>

<style scoped>
.strengths {
  padding: 100px 0;
  border-bottom: 1px solid var(--rule);
  overflow: hidden;
}
.strengths-label {
  margin-bottom: 32px;
}

.marquee-wrap {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.marquee {
  overflow: hidden;
  /* Soft fade at both edges so chips drift in and out rather than clip. */
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
}
.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee-left 40s linear infinite;
}
.marquee-right .marquee-track {
  animation-name: marquee-right;
  animation-duration: 44s;
}
.marquee:hover .marquee-track {
  animation-play-state: paused;
}
/* Each copy carries its own trailing gap (padding-right) so that shifting by
   exactly -50% lands the second copy where the first began — no seam. */
.strengths-list {
  display: flex;
  flex-shrink: 0;
  gap: 10px;
  padding: 4px 10px 4px 0;
  margin: 0;
  list-style: none;
}
@keyframes marquee-left {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@keyframes marquee-right {
  from { transform: translateX(-50%); }
  to { transform: translateX(0); }
}

.strength {
  flex-shrink: 0;
  white-space: nowrap;
  font-size: 15px;
  line-height: 1;
  color: var(--ink);
  background: var(--bg-soft);
  border: 1px solid var(--rule);
  border-radius: 999px;
  padding: 13px 20px;
  transition: border-color 0.3s ease, color 0.3s ease, transform 0.3s ease;
}
.strength:hover {
  border-color: var(--accent);
  color: var(--accent);
  transform: translateY(-2px);
}

/* Reduced motion: no drift — fall back to the original wrapped chip layout. */
@media (prefers-reduced-motion: reduce) {
  .marquee {
    -webkit-mask-image: none;
    mask-image: none;
  }
  .marquee-track {
    animation: none;
    width: auto;
  }
  .strengths-list {
    flex-wrap: wrap;
    padding: 0;
  }
  .strengths-list[aria-hidden='true'] {
    display: none;
  }
}

@media (max-width: 900px) {
  .strengths {
    padding: 64px 0;
  }
  .strength {
    font-size: 14px;
    padding: 11px 16px;
  }
}
</style>
