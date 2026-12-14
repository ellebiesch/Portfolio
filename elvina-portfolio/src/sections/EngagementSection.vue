<template>
  <section class="engagement">
    <div class="container">
      <div class="engagement-grid">
        <div v-reveal class="engagement-head">
          <div class="engagement-eyebrow">Product Design Consultant · Current</div>
          <h2 v-split class="engagement-title">Primoro</h2>
        </div>
        <div v-reveal="120" class="engagement-body">
          <p>
            I design connected dental practice software across tablet, patient mobile, staff mode, the
            web staff portal, and internal admin tools. My work includes role-based access control
            (RBAC) and feature access across practices. I challenge requirements, build AI-assisted
            prototypes, and lead functional and visual QA to check that the product behaves as
            intended.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'EngagementSection',
};
</script>

<style scoped>
.engagement {
  padding: 160px 0;
  border-bottom: 1px solid var(--rule);
}
.engagement-grid {
  display: grid;
  grid-template-columns: 1fr 1.6fr;
  gap: 96px;
  align-items: start;
}
.engagement-eyebrow {
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 10px;
  line-height: 1.5;
}
/* Live dot — this is the one engagement that is still running. */
.engagement-eyebrow::before {
  content: '';
  flex-shrink: 0;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.2);
}
.engagement-title {
  font-family: var(--display);
  font-size: clamp(48px, 6vw, 80px);
  font-weight: 500;
  line-height: 0.98;
  letter-spacing: -0.03em;
  font-variation-settings: 'opsz' 96, 'wdth' 95;
}
.engagement-lead {
  font-family: var(--display);
  font-size: clamp(26px, 2.6vw, 34px);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin-bottom: 28px;
  font-variation-settings: 'opsz' 96, 'wdth' 95;
}
.engagement-body p {
  font-size: 18px;
  line-height: 1.65;
  margin-bottom: 20px;
  color: var(--ink-soft);
}
.engagement-attrs {
  display: flex;
  gap: 48px;
  margin-top: 40px;
  padding-top: 28px;
  border-top: 1px solid var(--rule);
  flex-wrap: wrap;
}
.engagement-attr {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.attr-label {
  font-family: var(--mono);
  font-size: 13px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ink-soft);
}
.attr-value {
  font-size: 17px;
  color: var(--ink);
  font-weight: 500;
}

@media (max-width: 900px) {
  .engagement {
    padding: 80px 0;
  }
  .engagement-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .engagement-attrs {
    gap: 24px 32px;
  }
}
</style>
