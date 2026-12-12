/**
 * v-split — headlines rise in word by word, each word sliding up out of its
 * own line mask, the first time the heading scrolls into view.
 *
 *   <h2 v-split>Plain words and <em>styled phrases</em>.</h2>
 *   <h1 v-split="{ delay: 150 }">
 *
 * Plain text is split into words. Child elements (<em>, <mark>) move as a
 * single unit so their gradient text fill stays intact. The heading keeps an
 * aria-label with its full text, and the word wrappers are hidden from
 * assistive tech, so it still reads as one sentence.
 */
import { prefersReducedMotion } from '@/utils/motion';

const STAGGER = 55; // ms between words

let observer = null;
function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-split-in');
        // Unmask after the last word lands (delay + stagger + 900ms transition).
        const el = entry.target;
        const words = el.querySelectorAll('.sw').length;
        const delay = parseFloat(el.style.getPropertyValue('--split-delay')) || 0;
        setTimeout(() => el.classList.add('is-split-done'), delay + words * STAGGER + 1000);
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0 }
  );
  return observer;
}

function wrap(node, index) {
  const outer = document.createElement('span');
  outer.className = 'sw';
  outer.setAttribute('aria-hidden', 'true');
  const inner = document.createElement('span');
  inner.className = 'sw-i';
  inner.style.setProperty('--i', index);
  outer.appendChild(inner);
  inner.appendChild(node);
  return outer;
}

export default {
  mounted(el, binding) {
    if (prefersReducedMotion()) return;
    const delay = (binding.value && binding.value.delay) || 0;

    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    el.style.setProperty('--split-delay', `${delay}ms`);
    el.style.setProperty('--split-stagger', `${STAGGER}ms`);

    let i = 0;
    let last = null; // inner span of the previous word
    let lastEl = null; // the previous word, if it was a styled element
    let gap = true; // was there whitespace since the previous word?
    const headingStyle = getComputedStyle(el);
    const inkColor = headingStyle.color;
    const frag = document.createDocumentFragment();
    const add = (node) => {
      // Text glued to the previous word with no space (e.g. the "." after
      // <mark>…</mark>) joins that word, so it can never wrap on its own.
      if (last && !gap) {
        if (lastEl && node.nodeType === Node.TEXT_NODE) {
          // Tuck it inside the styled phrase so it wraps with the last word,
          // but keep the heading's own colour rather than the gradient fill.
          const tail = document.createElement('span');
          tail.className = 'sw-tail';
          tail.style.color = inkColor;
          tail.style.webkitTextFillColor = inkColor;
          tail.style.fontWeight = headingStyle.fontWeight;
          tail.style.fontStyle = headingStyle.fontStyle;
          tail.appendChild(node);
          lastEl.appendChild(tail);
        } else {
          last.appendChild(node);
        }
      } else {
        const w = wrap(node, i++);
        last = w.firstChild;
        lastEl = node.nodeType === Node.ELEMENT_NODE ? node : null;
        frag.appendChild(w);
      }
      gap = false;
    };
    Array.from(el.childNodes).forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(' '));
            gap = true;
          } else {
            add(document.createTextNode(part));
          }
        });
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        add(node);
      }
    });
    el.textContent = '';
    el.appendChild(frag);
    el.dataset.split = '';
    getObserver().observe(el);
  },
  unmounted(el) {
    if (observer) observer.unobserve(el);
  },
};
