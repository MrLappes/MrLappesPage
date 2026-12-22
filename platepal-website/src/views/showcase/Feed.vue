<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ApiError, getFeed, isNotOpenYet } from '../../showcase/api.js'
import PlatformFilter from '../../components/showcase/PlatformFilter.vue'
import PostCard from '../../components/showcase/PostCard.vue'
import OpenSoon from '../../components/showcase/OpenSoon.vue'
import { token } from '../../showcase/adminSession.js'
import { showcaseConfig } from '../../config/showcase.js'
import TesterCallout from '../../components/showcase/TesterCallout.vue'
import '../../assets/showcase.css'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()

const PLATFORMS = ['tracker', 'platepal']
const LANGS = ['de', 'en', 'es']

// The filters live in the URL, so a link keeps them. Unknown values mean "all".
const platform = computed(() => (PLATFORMS.includes(route.query.from) ? route.query.from : 'all'))
const lang = computed(() => (LANGS.includes(route.query.lang) ? route.query.lang : 'all'))

function setQuery(key, value) {
  const query = { ...route.query }
  if (value === 'all') delete query[key]
  else query[key] = value
  router.replace({ query })
}

const posts = ref([])
const cursor = ref(null)
const loading = ref(false)
const failed = ref(false)
const expired = ref(false)
const soon = ref(false) // preview: the feed is not open yet, which is not an error
let run = 0

async function load(more = false) {
  const id = ++run
  loading.value = true
  failed.value = false
  soon.value = false
  expired.value = false
  try {
    const page = await getFeed({
      origin: platform.value === 'all' ? undefined : platform.value,
      lang: lang.value === 'all' ? undefined : lang.value,
      cursor: more ? cursor.value : undefined,
    })
    if (id !== run) return
    posts.value = more ? [...posts.value, ...page.posts] : page.posts
    cursor.value = page.next_cursor ?? null
  } catch (error) {
    if (id !== run) return
    if (showcaseConfig.showcasePreview && token.value && error instanceof ApiError && error.status === 401) {
      token.value = ''
      expired.value = true
      soon.value = true
    } else if (showcaseConfig.showcasePreview && isNotOpenYet(error)) soon.value = true
    else failed.value = true
  } finally {
    if (id === run) loading.value = false
  }
}

function reload() {
  posts.value = []
  cursor.value = null
  return load(false)
}

onMounted(reload)
watch([platform, lang], reload)

const showEmpty = computed(() => !loading.value && !failed.value && posts.value.length === 0)
</script>

<template>
  <OpenSoon v-if="soon" :expired="expired" />
  <main v-else class="sc">
    <div class="sc-wrap">
      <header class="sc-hero tl-hero" data-test="hero">
        <h1>{{ t('showcase.feed.title') }}</h1>
        <p>{{ t('showcase.feed.lead') }}</p>
      </header>

      <div data-test="tester"><TesterCallout variant="band" /></div>

      <div class="sc-filters">
        <PlatformFilter :model-value="platform" @update:model-value="setQuery('from', $event)" />
        <div class="sc-filter" role="group" :aria-label="t('showcase.filter.language')" data-test="filter-lang">
          <button
            v-for="code in ['all', ...LANGS]"
            :key="code"
            type="button"
            :data-value="code"
            :aria-pressed="lang === code ? 'true' : 'false'"
            @click="setQuery('lang', code)"
          >{{ t(`showcase.filter.${code}`) }}</button>
        </div>
      </div>

      <div data-test="grid" class="sc-grid" aria-live="polite" :aria-busy="loading ? 'true' : 'false'">
        <PostCard v-for="post in posts" :key="post.id" :post="post" />
      </div>

      <p v-if="loading" class="sc-status" role="status">{{ t('showcase.feed.loading') }}</p>
      <div v-if="failed" class="sc-status" role="alert" data-test="error">
        <p>{{ t('showcase.feed.error') }}</p>
        <button type="button" class="sc-button" data-test="retry" @click="load(posts.length > 0)">{{ t('showcase.feed.retry') }}</button>
      </div>
      <p v-if="showEmpty" class="sc-status" data-test="empty">
        {{ platform === 'platepal' ? t('showcase.empty.platepal') : t('showcase.feed.empty') }}
      </p>
      <p v-if="cursor && !loading && !failed" class="sc-more">
        <button type="button" class="sc-button" data-test="load-more" @click="load(true)">{{ t('showcase.feed.loadMore') }}</button>
      </p>
    </div>
  </main>
</template>
