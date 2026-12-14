<template>
  <section id="about" class="about">
    <div class="container">
      <div class="about-grid">
        <div>
          <div class="about-eyebrow">About me</div>
          <h2 v-split class="about-title">Hey, I'm <em>Elvina</em>.</h2>
        </div>
        <div class="about-body">
          <p>
            I’m a senior product designer with an IT background and six years of experience across
            healthcare, logistics, recruitment, and operational software. I’m usually the person
            asking what happens one step later: if someone changes an assignment, updates a record,
            or grants access, who needs to know and what can they do about it?
          </p>
          <p>
            Outside work, I play drums and badminton and usually have a side quest in mind.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutSection',
};
</script>

<style scoped>
.about {
  padding: 160px 0;
  border-bottom: 1px solid var(--rule);
}
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1.6fr;
  gap: 96px;
  align-items: start;
}
.about-title {
  font-family: var(--display);
  font-size: clamp(40px, 5vw, 64px);
  font-weight: 500;
  line-height: 0.98;
  letter-spacing: -0.025em;
  font-variation-settings: 'opsz' 96, 'wdth' 95;
}
.about-title em {
  font-style: normal;
  font-weight: 500;
  color: var(--accent);
}
.about-body p {
  font-size: 19px;
  line-height: 1.65;
  margin-bottom: 24px;
  color: var(--ink-soft);
}
.about-body p:first-child {
  font-size: 24px;
  color: var(--ink);
  line-height: 1.45;
}
.about-body p:first-child::first-letter {
  font-family: var(--display);
  font-size: 1.5em;
  font-weight: 600;
  color: var(--accent);
  margin-right: 0.05em;
}
.about-body em {
  font-style: italic;
  color: var(--accent);
}

@media (max-width: 900px) {
  .about {
    padding: 80px 0;
  }
  .about-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
</style>
