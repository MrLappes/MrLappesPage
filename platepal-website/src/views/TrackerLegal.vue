<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { renderMarkdown } from '../utils/markdown.js';
import { useLegalLang, legalStrings } from '../composables/useLegalLang.js';
import DeleteAccountForm from '../components/legal/DeleteAccountForm.vue';
import '../assets/tracker-legal.css';
import tilliSearch from '../assets/tracker/tilli-search.svg';
import tilliWave from '../assets/tracker/tilli-wave.svg';
import tilliThink from '../assets/tracker/tilli-think.svg';
import tilliCalm from '../assets/tracker/tilli-calm.svg';

const props = defineProps({
  // privacy | terms | ai-notice | delete-account | community-rules
  doc: { type: String, required: true }
});

const sources = import.meta.glob('../content/tracker-legal/*.md', {
  query: '?raw',
  import: 'default',
  eager: true
});

const mascots = {
  privacy: tilliSearch,
  terms: tilliWave,
  'ai-notice': tilliThink,
  'delete-account': tilliCalm,
  'community-rules': tilliWave
};

const DELETE_FORM_PATH = '/tracker/delete-account';
const TITLE_SEPARATOR = ' – ';
const NARROW_QUERY = '(max-width: 640px)';

const router = useRouter();
const { locale, t } = useI18n();
const { legalLang, setLegalLang } = useLegalLang();
const strings = computed(() => legalStrings[legalLang.value]);

const root = ref(null);
const narrow = ref(typeof window !== 'undefined' && window.matchMedia(NARROW_QUERY).matches);
const activeId = ref('');
const tocOpen = ref(false);

const rendered = computed(() => {
  const source = sources[`../content/tracker-legal/${props.doc}.${legalLang.value}.md`] || '';
  return renderMarkdown(source, { tableLabel: strings.value.table, stackTables: narrow.value });
});

// "Privacy Policy – PlatePal Tracker" is shown as the product line above the
// document name; both stay inside the one page heading.
const heading = computed(() => {
  const title = rendered.value.title;
  const cut = title.indexOf(TITLE_SEPARATOR);
  if (cut < 0) return { name: title, product: strings.value.tracker };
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

// The rules exist in German and English only. Czech and Japanese visitors get
// the English text and a note saying so.
const showRulesFallback = computed(
  () => props.doc === 'community-rules' && (locale.value === 'cs' || locale.value === 'jp') && legalLang.value === 'en'
);

const isDelete = computed(() => props.doc === 'delete-account');
const showToc = computed(() => !isDelete.value && sections.value.length > 3);
const activeSection = computed(() => sections.value.find((s) => s.id === activeId.value));

// The deletion page presents its "Method n: …" sections as cards; the web
// form sits inside the method that describes it.
const deletion = computed(() => {
  const before = [];
  const methods = [];
  const after = [];
  for (const section of sections.value) {
    const match = /^(Methode|Method)\s+(\d+)\s*:\s*(.+)$/.exec(section.text);
    if (match) {
      methods.push({
        ...section,
        step: `${match[1]} ${match[2]}`,
        label: match[3],
        hasForm: section.html.includes(`href="${DELETE_FORM_PATH}"`)
      });
    } else if (methods.length) {
      after.push(section);
    } else {
      before.push(section);
    }
  }
  return { before, methods, after, formPlaced: methods.some((m) => m.hasForm) };
});

const navItems = computed(() => [
  { to: '/tracker/privacy', doc: 'privacy', label: strings.value.privacy },
  { to: '/tracker/terms', doc: 'terms', label: strings.value.terms },
  { to: '/tracker/ai', doc: 'ai-notice', label: strings.value.ai },
  { to: DELETE_FORM_PATH, doc: 'delete-account', label: strings.value.deleteAccount }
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
  const headings = root.value.querySelectorAll('.tl-section > h2');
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
  if (root.value) root.value.style.setProperty('--tl-header-h', `${headerHeight()}px`);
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
  <div ref="root" class="tl" :lang="legalLang">
    <header class="tl-hero">
      <div class="tl-wrap tl-hero-main">
        <div class="tl-hero-text">
          <h1 class="tl-title">
            <span class="tl-product">{{ heading.product }}</span>
            <span class="tl-name">{{ heading.name }}</span>
          </h1>
          <!-- Version lines come from our own bundled markdown; the renderer HTML-escapes input first. -->
          <div v-if="rendered.meta.length" class="tl-stamp" @click="onContentClick">
            <p v-for="(line, n) in rendered.meta" :key="n" :class="n === 0 ? 'tl-version' : 'tl-note'" v-html="line"></p>
          </div>
          <div v-else class="tl-stamp">
            <p class="tl-note">{{ strings.translationNote }}</p>
          </div>
        </div>
        <div class="tl-tilli" aria-hidden="true">
          <img :key="doc" :src="mascots[doc]" alt="" width="240" height="240" />
        </div>
      </div>

      <div class="tl-wrap tl-controls">
        <nav class="tl-tabs" :aria-label="strings.docs">
          <router-link
            v-for="item in navItems"
            :key="item.doc"
            :to="item.to"
            class="tl-tab"
            :aria-current="item.doc === doc ? 'page' : undefined"
          >
            {{ item.label }}
          </router-link>
        </nav>
        <div class="tl-lang" role="group" :aria-label="strings.toggleLabel">
          <button type="button" lang="de" :aria-pressed="legalLang === 'de'" @click="setLegalLang('de')">
            Deutsch
          </button>
          <button type="button" lang="en" :aria-pressed="legalLang === 'en'" @click="setLegalLang('en')">
            English
          </button>
        </div>
      </div>
    </header>

    <div v-if="showRulesFallback" class="tl-wrap">
      <p class="tl-note" data-test="rules-fallback" role="note">{{ t('showcase.rules.fallbackNote') }}</p>
    </div>

    <!-- Phones: the table of contents is a bar below the site header. -->
    <div v-if="showToc" class="tl-jump">
      <button
        type="button"
        class="tl-jump-toggle"
        :aria-expanded="tocOpen"
        aria-controls="tl-jump-list"
        @click="tocOpen = !tocOpen"
      >
        <span class="tl-jump-label">{{ strings.toc }}</span>
        <span v-if="activeSection" class="tl-jump-current">
          <span v-if="activeSection.num" class="tl-toc-num">{{ activeSection.num }}</span>
          {{ activeSection.label }}
        </span>
        <svg class="tl-jump-chevron" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
          <path d="M1.5 4 6 8.5 10.5 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" />
        </svg>
      </button>
      <nav v-show="tocOpen" id="tl-jump-list" class="tl-jump-list" :aria-label="strings.toc">
        <ol>
          <li v-for="s in sections" :key="s.id">
            <a :href="`#${s.id}`" :aria-current="s.id === activeId ? 'location' : undefined" @click.prevent="goToSection(s.id)">
              <span v-if="s.num" class="tl-toc-num">{{ s.num }}</span>
              <span>{{ s.label }}</span>
            </a>
          </li>
        </ol>
      </nav>
    </div>

    <div class="tl-wrap tl-body" :class="{ 'has-toc': showToc }">
      <aside v-if="showToc" class="tl-side">
        <nav class="tl-toc" :aria-label="strings.toc">
          <p class="tl-toc-title">{{ strings.toc }}</p>
          <ol>
            <li v-for="s in sections" :key="s.id">
              <a :href="`#${s.id}`" :aria-current="s.id === activeId ? 'location' : undefined" @click.prevent="goToSection(s.id)">
                <span v-if="s.num" class="tl-toc-num">{{ s.num }}</span>
                <span>{{ s.label }}</span>
              </a>
            </li>
          </ol>
        </nav>
      </aside>

      <!-- Content is our own bundled markdown; the renderer HTML-escapes input first. -->
      <article class="tl-article" :class="`tl-doc-${doc}`" @click="onContentClick">
        <div v-if="rendered.intro" class="tl-prose tl-intro" v-html="rendered.intro"></div>

        <template v-if="isDelete">
          <DeleteAccountForm v-if="!deletion.formPlaced" class="tl-form-standalone" />

          <section v-for="s in deletion.before" :key="s.id" class="tl-section" :aria-labelledby="s.id">
            <h2 :id="s.id" tabindex="-1">{{ s.label }}</h2>
            <div class="tl-prose" v-html="s.html"></div>
          </section>

          <div
            v-if="deletion.methods.length"
            class="tl-methods"
            :style="{ '--tl-method-rows': Math.max(1, deletion.methods.length - 1) }"
          >
            <section
              v-for="m in deletion.methods"
              :key="m.id"
              class="tl-method"
              :class="{ 'has-form': m.hasForm }"
              :aria-labelledby="m.id"
            >
              <h2 :id="m.id" tabindex="-1">
                <span class="tl-method-step">{{ m.step }}</span>
                <span class="tl-method-name">{{ m.label }}</span>
              </h2>
              <div class="tl-prose" v-html="m.html"></div>
              <DeleteAccountForm v-if="m.hasForm" />
            </section>
          </div>

          <section v-for="s in deletion.after" :key="s.id" class="tl-section" :aria-labelledby="s.id">
            <h2 :id="s.id" tabindex="-1">{{ s.label }}</h2>
            <div class="tl-prose" v-html="s.html"></div>
          </section>
        </template>

        <template v-else>
          <section v-for="s in sections" :key="s.id" class="tl-section" :aria-labelledby="s.id">
            <h2 :id="s.id" tabindex="-1">
              <span v-if="s.num" class="tl-num">{{ s.num }}</span>
              <span>{{ s.label }}</span>
            </h2>
            <div class="tl-prose" v-html="s.html"></div>
          </section>
        </template>
      </article>
    </div>
  </div>
</template>
