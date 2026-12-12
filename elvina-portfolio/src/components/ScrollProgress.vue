<template>
  <div class="scroll-progress" aria-hidden="true">
    <div ref="bar" class="scroll-progress-bar"></div>
  </div>
</template>

<script>
// Thin fire-gradient bar along the top edge showing how far down the page
// the reader is. Purely decorative.
export default {
  name: 'ScrollProgress',
  mounted() {
    this.update = () => {
      this.ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (this.$refs.bar) this.$refs.bar.style.transform = `scaleX(${p})`;
    };
    this.onScroll = () => {
      if (this.ticking) return;
      this.ticking = true;
      requestAnimationFrame(this.update);
    };
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onScroll, { passive: true });
    this.update();
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
  },
};
</script>

<style scoped>
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 1001;
  pointer-events: none;
}
.scroll-progress-bar {
  height: 100%;
  background: var(--fire-gradient);
  transform: scaleX(0);
  transform-origin: left center;
}
</style>
