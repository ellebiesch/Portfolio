<template>
    <scroll-progress v-if="!loading" />
    <cursor-follower v-if="!loading" />
    <navigation-element v-if="!loading" />
    
      <loading-element v-if="loading" />
      <router-view v-if="!loading" />

    <footer-element v-if="!loading" class="w-full" />
</template>

<script>
import NavigationElement from '../components/NavigationElement.vue';
import LoadingElement from '../components/LoadingElement.vue';
import FooterElement from '../components/FooterElement.vue';
import ScrollProgress from '../components/ScrollProgress.vue';
import CursorFollower from '../components/CursorFollower.vue';
export default {
  components: {
    NavigationElement,
    FooterElement,
    ScrollProgress,
    CursorFollower,
  },
  data() {
    return {
      loading: true,
    };
  },
  mounted(){
    setTimeout(()=>{
      this.loading = false
      console.log('Loading Completed: ', this.loading)
    }, 1300)
  }
};
</script>

<style scoped>
.main-view {
  animation: fadeIn 0.15s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>
