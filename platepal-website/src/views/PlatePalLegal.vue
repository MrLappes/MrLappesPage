<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { renderMarkdown } from '../utils/markdown.js';
import { useLegalLang, legalStrings } from '../composables/useLegalLang.js';
import '../assets/platepal-legal.css';
import tilliSearch from '../assets/platepal/tilli_search.svg';
import tilliWave from '../assets/platepal/tilli_wave.svg';
import tilliCheer from '../assets/platepal/tilli_cheer.svg';
import tilliSleepy from '../assets/platepal/tilli_sleepy.svg';

const props = defineProps({
  // privacy | terms | ai-notice | delete-account
  doc: { type: String, required: true }
});

const sources = import.meta.glob('../content/platepal-legal/*.md', {
  query: '?raw',
  import: 'default',
  eager: true
});

const mascots = {
  privacy: tilliSearch,
  terms: tilliWave,
  'ai-notice': tilliCheer,
  'delete-account': tilliSleepy
};

const TITLE_SEPARATOR = ' – ';
const NARROW_QUERY = '(max-width: 640px)';

const router = useRouter();
const { legalLang, setLegalLang } = useLegalLang();
const strings = computed(() => legalStrings[legalLang.value]);

const root = ref(null);
const narrow = ref(typeof window !== 'undefined' && window.matchMedia(NARROW_QUERY).matches);
const activeId = ref('');
const tocOpen = ref(false);

// Maintainer notes in the texts are HTML comments; they never reach the page.
const stripComments = (text) => text.replace(/<!--[\s\S]*?-->\s*\n?/g, '');
// Paragraphs about the web app that is not live yet are highlighted.
const markPending = (html) =>
  html.replace(/<p>((?:(?!<\/p>)[\s\S])*use\.plate-pal\.de(?:(?!<\/p>)[\s\S])*)<\/p>/g, '<p class="pp-pending">$1</p>');

const rendered = computed(() => {
  const source = sources[`../content/platepal-legal/${props.doc}.${legalLang.value}.md`] || '';
  const result = renderMarkdown(stripComments(source), {
    tableLabel: strings.value.table,
    stackTables: narrow.value
  });
  return {
    ...result,
    intro: markPending(result.intro),
    sections: result.sections.map((s) => ({ ...s, html: markPending(s.html) }))
  };
});

const heading = computed(() => {
  const title = rendered.value.title;
  const cut = title.lastIndexOf(TITLE_SEPARATOR);
  if (cut < 0) return { name: title, product: 'PlatePal' };
  return { name: title.slice(0, cut), product: title.slice(cut + TITLE_SEPARATOR.length) };
});

const sections = computed(() =>
  rendered.value.sections.map((section) => {
    const numbered = /^(\d+)\.\s+(.*)$/.exec(section.text);
    return numbered
      ? { ...section, num: numbered[1], label: numbered[2] }
      : { ...section, num: '', label: section.text };
  })
);

const showToc = computed(() => sections.value.length > 3);
const activeSection = computed(() => sections.value.find((s) => s.id === activeId.value));

const navItems = computed(() => [
  { to: '/app/privacy', doc: 'privacy', label: strings.value.privacy },
  { to: '/app/terms', doc: 'terms', label: strings.value.terms },
  { to: '/app/ai', doc: 'ai-notice', label: strings.value.ai },
  { to: '/app/delete-account', doc: 'delete-account', label: strings.value.deleteAccount }
]);

function onContentClick(event) {
  const link = event.target.closest('a[data-internal]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
  event.preventDefault();
  router.push(link.getAttribute('href'));
}

function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function goToSection(id, { smooth = true } = {}) {
  const target = document.getElementById(id);
  if (!target) return;
  tocOpen.value = false;
  target.scrollIntoView({ behavior: smooth && !reducedMotion() ? 'smooth' : 'instant', block: 'start' });
  target.focus({ preventScroll: true });
  activeId.value = id;
  history.replaceState(history.state, '', `#${id}`);
}

// Scroll-spy: the current section is the last heading above the reading line.
let frame = 0;
function updateActive() {
  frame = 0;
  if (!root.value) return;
  const headings = root.value.querySelectorAll('.pp-section > h2');
  const line = headerHeight() + 96;
  let current = '';
  for (const h of headings) {
    if (h.getBoundingClientRect().top <= line) current = h.id;
    else break;
  }
  activeId.value = current;
}
function onScroll() {
  if (!frame) frame = requestAnimationFrame(updateActive);
}

// The site header is sticky; sticky parts of this page sit right below it.
function headerHeight() {
  const header = document.querySelector('header');
  return header ? header.offsetHeight : 0;
}
function syncHeaderHeight() {
  if (root.value) root.value.style.setProperty('--pp-header-h', `${headerHeight()}px`);
  onScroll();
}

let media;
const onMedia = (event) => {
  narrow.value = event.matches;
};

onMounted(() => {
  media = window.matchMedia(NARROW_QUERY);
  media.addEventListener('change', onMedia);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', syncHeaderHeight, { passive: true });
  syncHeaderHeight();
  const hash = decodeURIComponent(window.location.hash.slice(1));
  if (hash) nextTick(() => goToSection(hash, { smooth: false }));
});

onBeforeUnmount(() => {
  if (media) media.removeEventListener('change', onMedia);
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', syncHeaderHeight);
  if (frame) cancelAnimationFrame(frame);
});

watch([() => props.doc, legalLang], () => {
  tocOpen.value = false;
  nextTick(updateActive);
});
</script>

<template>
  <div ref="root" class="pp" :lang="legalLang">
    <header class="pp-hero">
      <div class="pp-wrap pp-hero-main">
        <div class="pp-hero-text">
          <h1 class="pp-title">
            <span class="pp-product">{{ heading.product }}</span>
            <span class="pp-name">{{ heading.name }}</span>
          </h1>
          <!-- Version lines come from our own bundled markdown; the renderer HTML-escapes input first. -->
          <div v-if="rendered.meta.length" class="pp-stamp" @click="onContentClick">
            <p v-for="(line, n) in rendered.meta" :key="n" :class="n === 0 ? 'pp-version' : 'pp-note'" v-html="line"></p>
            <p class="pp-note">{{ strings.translationNote }}</p>
          </div>
          <div v-else class="pp-stamp">
            <p class="pp-note">{{ strings.translationNote }}</p>
          </div>
        </div>
        <div class="pp-mascot" aria-hidden="true">
          <img :key="doc" :src="mascots[doc]" alt="" width="160" height="160" />
        </div>
      </div>

      <div class="pp-wrap pp-controls">
        <nav class="pp-tabs" :aria-label="strings.docs">
          <router-link
            v-for="item in navItems"
            :key="item.doc"
            :to="item.to"
            class="pp-tab"
            :aria-current="item.doc === doc ? 'page' : undefined"
          >
            {{ item.label }}
          </router-link>
        </nav>
        <div class="pp-lang" role="group" :aria-label="strings.toggleLabel">
          <button type="button" lang="de" :aria-pressed="legalLang === 'de'" @click="setLegalLang('de')">
            Deutsch
          </button>
          <button type="button" lang="en" :aria-pressed="legalLang === 'en'" @click="setLegalLang('en')">
            English
          </button>
        </div>
      </div>
    </header>

    <!-- Phones: the table of contents is a bar below the site header. -->
    <div v-if="showToc" class="pp-jump">
      <button
        type="button"
        class="pp-jump-toggle"
        :aria-expanded="tocOpen"
        aria-controls="pp-jump-list"
        @click="tocOpen = !tocOpen"
      >
        <span class="pp-jump-label">{{ strings.toc }}</span>
        <span v-if="activeSection" class="pp-jump-current">
          <span v-if="activeSection.num" class="pp-toc-num">{{ activeSection.num }}</span>
          {{ activeSection.label }}
        </span>
        <svg class="pp-jump-chevron" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
          <path d="M1.5 4 6 8.5 10.5 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
      </button>
      <nav v-show="tocOpen" id="pp-jump-list" class="pp-jump-list" :aria-label="strings.toc">
        <ol>
          <li v-for="s in sections" :key="s.id">
            <a :href="`#${s.id}`" :aria-current="s.id === activeId ? 'location' : undefined" @click.prevent="goToSection(s.id)">
              <span class="pp-toc-num">{{ s.num }}</span>
              <span>{{ s.label }}</span>
            </a>
          </li>
        </ol>
      </nav>
    </div>

    <div class="pp-wrap pp-body" :class="{ 'has-toc': showToc }">
      <aside v-if="showToc" class="pp-side">
        <nav class="pp-toc" :aria-label="strings.toc">
          <p class="pp-toc-title">{{ strings.toc }}</p>
          <ol>
            <li v-for="s in sections" :key="s.id">
              <a :href="`#${s.id}`" :aria-current="s.id === activeId ? 'location' : undefined" @click.prevent="goToSection(s.id)">
                <span class="pp-toc-num">{{ s.num }}</span>
                <span>{{ s.label }}</span>
              </a>
            </li>
          </ol>
        </nav>
      </aside>

      <!-- Content is our own bundled markdown; the renderer HTML-escapes input first. -->
      <article class="pp-article" :class="`pp-doc-${doc}`" @click="onContentClick">
        <div v-if="rendered.intro" class="pp-prose pp-intro" v-html="rendered.intro"></div>

        <section v-for="s in sections" :key="s.id" class="pp-section" :aria-labelledby="s.id">
          <h2 :id="s.id" tabindex="-1">
            <span v-if="s.num" class="pp-num">{{ s.num }}</span>
            <span>{{ s.label }}</span>
          </h2>
          <div class="pp-prose" v-html="s.html"></div>
        </section>

        <p class="pp-foot">
          <router-link to="/impressum">{{ strings.impressum }}</router-link>
        </p>
      </article>
    </div>
  </div>
</template>
