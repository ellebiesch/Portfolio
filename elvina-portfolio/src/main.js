import './style.css';
import './assets/case-study.css';

import { createApp } from 'vue';
import App from './App.vue';
import VueLazyLoad from 'vue-lazyload-next'
import vuetify from './plugins/vuetify';
import router from './router';
import { MotionPlugin } from '@vueuse/motion';
import reveal from './directives/reveal';
import tilt from './directives/tilt';
import magnetic from './directives/magnetic';
import parallax from './directives/parallax';
import split from './directives/split';

const app = createApp(App);

app.directive('reveal', reveal);
app.directive('tilt', tilt);
app.directive('magnetic', magnetic);
app.directive('parallax', parallax);
app.directive('split', split);

app.use(MotionPlugin).use(router).use(vuetify)
.use(VueLazyLoad, {
//     loading: '/src/assets/placeholder.jpg', // Optional loading state
//   error: '/src/assets/error-image.jpg',   // Optional error state
    preLoad: 1.3,
    attempt: 3,                             
    throttleWait: 500
});

app.mount('#app')
