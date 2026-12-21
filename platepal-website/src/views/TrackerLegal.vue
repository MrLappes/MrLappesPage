<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { renderMarkdown } from '../utils/markdown.js';
import { useLegalLang, legalStrings } from '../composables/useLegalLang.js';
import DeleteAccountForm from '../components/legal/DeleteAccountForm.vue';

const props = defineProps({
  // privacy | terms | ai-notice | delete-account | impressum
  doc: { type: String, required: true }
});

const sources = import.meta.glob('../content/tracker-legal/*.md', {
  query: '?raw',
  import: 'default',
  eager: true
});

const router = useRouter();
const { legalLang, setLegalLang } = useLegalLang();
const strings = computed(() => legalStrings[legalLang.value]);

const rendered = computed(() => {
  const source = sources[`../content/tracker-legal/${props.doc}.${legalLang.value}.md`] || '';
  return renderMarkdown(source, { tableLabel: strings.value.table });
});

const showToc = computed(() => ['privacy', 'terms'].includes(props.doc) && rendered.value.toc.length > 3);

const navItems = computed(() => [
  { to: '/tracker/privacy', doc: 'privacy', label: strings.value.privacy },
  { to: '/tracker/terms', doc: 'terms', label: strings.value.terms },
  { to: '/tracker/ai', doc: 'ai-notice', label: strings.value.ai },
  { to: '/tracker/delete-account', doc: 'delete-account', label: strings.value.deleteAccount }
]);

function onContentClick(event) {
  const link = event.target.closest('a[data-internal]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
  event.preventDefault();
  router.push(link.getAttribute('href'));
}
</script>

<template>
  <div class="max-w-4xl mx-auto px-0 sm:px-4 py-8">
    <article
      class="legal bg-white dark:bg-gray-800 rounded-lg shadow-lg p-5 md:p-8 backdrop-blur-sm bg-opacity-90 dark:bg-opacity-90"
      :lang="legalLang"
    >
      <div class="legal-toolbar">
        <nav v-if="doc !== 'impressum'" :aria-label="strings.tracker" class="legal-nav">
          <router-link v-for="item in navItems" :key="item.doc" :to="item.to" :aria-current="item.doc === doc ? 'page' : undefined">
            {{ item.label }}
          </router-link>
        </nav>
        <div class="lang-toggle" role="group" :aria-label="strings.toggleLabel">
          <button type="button" :aria-pressed="legalLang === 'de'" @click="setLegalLang('de')">DE</button>
          <button type="button" :aria-pressed="legalLang === 'en'" @click="setLegalLang('en')">EN</button>
        </div>
      </div>

      <nav v-if="showToc" class="toc" :aria-label="strings.toc">
        <h2 class="toc-title">{{ strings.toc }}</h2>
        <ol>
          <li v-for="entry in rendered.toc" :key="entry.id">
            <a :href="`#${entry.id}`">{{ entry.text }}</a>
          </li>
        </ol>
      </nav>

      <DeleteAccountForm v-if="doc === 'delete-account'" />

      <!-- Content is our own bundled markdown; the renderer HTML-escapes input first. -->
      <div class="legal-prose" @click="onContentClick" v-html="rendered.html"></div>
    </article>
  </div>
</template>

<style scoped>
.legal {
  color: #1f2937;
  line-height: 1.7;
  overflow-wrap: anywhere;
}
:global(.dark) .legal {
  color: #e5e7eb;
}
.legal-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(107, 114, 128, 0.35);
}
.legal-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1rem;
  font-size: 0.9rem;
}
.legal-nav a[aria-current='page'] {
  font-weight: 700;
  text-decoration: none;
}
.lang-toggle {
  display: inline-flex;
  border: 1px solid #6b7280;
  border-radius: 0.5rem;
  overflow: hidden;
}
.lang-toggle button {
  padding: 0.3rem 0.8rem;
  font-weight: 600;
  background: transparent;
  color: inherit;
}
.lang-toggle button[aria-pressed='true'] {
  background: #7c4a72;
  color: #fff;
}
.lang-toggle button:focus-visible {
  outline: 3px solid #9e6593;
  outline-offset: -3px;
}
.toc {
  margin-bottom: 2rem;
  padding: 1rem 1.25rem;
  border-radius: 0.75rem;
  background: rgba(158, 101, 147, 0.08);
}
.toc-title {
  margin: 0 0 0.5rem;
  font-size: 1.1rem;
  font-weight: 600;
}
.toc ol {
  margin: 0;
  padding-left: 1.25rem;
  columns: 1;
}
@media (min-width: 768px) {
  .toc ol {
    columns: 2;
    column-gap: 2rem;
  }
}
.toc li {
  break-inside: avoid;
  margin: 0.15rem 0;
}

/* Typography for the rendered markdown */
.legal a,
.legal-prose :deep(a) {
  color: #7c4a72;
  text-decoration: underline;
  text-underline-offset: 2px;
}
:global(.dark) .legal a,
:global(.dark) .legal-prose :deep(a) {
  color: #f0a8d8;
}
.legal a:focus-visible,
.legal-prose :deep(a:focus-visible),
.legal-prose :deep(.table-scroll:focus-visible) {
  outline: 3px solid #9e6593;
  outline-offset: 2px;
  border-radius: 2px;
}
.legal-prose :deep(h1) {
  margin: 0 0 1.25rem;
  font-size: 2rem;
  line-height: 1.25;
  font-weight: 700;
  background: linear-gradient(to right, #e384c7, #9e6593);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.legal-prose :deep(h2) {
  margin: 2.25rem 0 0.75rem;
  font-size: 1.45rem;
  line-height: 1.3;
  font-weight: 600;
  scroll-margin-top: 5rem;
}
.legal-prose :deep(h3) {
  margin: 1.5rem 0 0.5rem;
  font-size: 1.15rem;
  font-weight: 600;
  scroll-margin-top: 5rem;
}
.legal-prose :deep(p) {
  margin: 0 0 1rem;
}
.legal-prose :deep(ul),
.legal-prose :deep(ol) {
  margin: 0 0 1rem;
  padding-left: 1.5rem;
}
.legal-prose :deep(ul) {
  list-style: disc;
}
.legal-prose :deep(ol) {
  list-style: decimal;
}
.legal-prose :deep(li) {
  margin: 0.3rem 0;
}
.legal-prose :deep(code) {
  padding: 0.1rem 0.35rem;
  border-radius: 0.25rem;
  background: rgba(107, 114, 128, 0.2);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.9em;
}
.legal-prose :deep(.table-scroll) {
  margin: 0 0 1.5rem;
  overflow-x: auto;
  border: 1px solid rgba(107, 114, 128, 0.4);
  border-radius: 0.5rem;
}
.legal-prose :deep(table) {
  width: 100%;
  min-width: 40rem;
  border-collapse: collapse;
  font-size: 0.9rem;
  line-height: 1.5;
  overflow-wrap: normal;
}
.legal-prose :deep(th),
.legal-prose :deep(td) {
  padding: 0.55rem 0.7rem;
  border-bottom: 1px solid rgba(107, 114, 128, 0.3);
  text-align: left;
  vertical-align: top;
}
.legal-prose :deep(th) {
  background: rgba(158, 101, 147, 0.15);
  font-weight: 600;
  white-space: nowrap;
}
.legal-prose :deep(tr:last-child td) {
  border-bottom: 0;
}
</style>
