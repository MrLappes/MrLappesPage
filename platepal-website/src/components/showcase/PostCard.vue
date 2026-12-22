<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import NutritionLine from './NutritionLine.vue'

const props = defineProps({ post: { type: Object, required: true } })
const { t, locale } = useI18n()

// Image URLs are data from the API: only plain https is used.
function safeHttps(url) {
  try {
    return new URL(url).protocol === 'https:' ? url : null
  } catch {
    return null
  }
}
const imageUrl = computed(() => safeHttps(props.post.image?.card))
const placeholder = computed(() => (/^#[0-9a-f]{3,8}$/i.test(props.post.image?.colour || '') ? props.post.image.colour : null))
const origin = computed(() => (props.post.origin === 'platepal' ? 'showcase.tester.appPlatePal' : 'showcase.tester.appTracker'))
const tracked = computed(() => (props.post.stats?.imports ?? 0) > 4)
const date = computed(() => {
  const when = new Date(props.post.published_at)
  if (Number.isNaN(when.getTime())) return ''
  // The site's Japanese locale code is jp; Intl knows it as ja.
  return new Intl.DateTimeFormat(locale.value === 'jp' ? 'ja' : locale.value, { dateStyle: 'medium' }).format(when)
})
</script>

<template>
  <article class="sc-post sc-card" data-test="post-card">
    <router-link :to="`/recipes/p/${encodeURIComponent(post.id)}`" class="sc-post-media" :style="placeholder ? { background: placeholder } : null" tabindex="-1" aria-hidden="true">
      <img v-if="imageUrl" :src="imageUrl" :alt="t('showcase.card.imageAlt', { title: post.title })" loading="lazy" decoding="async" width="640" height="480" />
    </router-link>
    <div class="sc-post-body">
      <span class="sc-badge sc-mono" data-test="origin">{{ t(origin) }}</span>
      <h3><router-link :to="`/recipes/p/${encodeURIComponent(post.id)}`">{{ post.title }}</router-link></h3>
      <NutritionLine :post="post" />
      <p class="sc-post-meta">
        <router-link v-if="post.author?.public_id" :to="`/recipes/u/${encodeURIComponent(post.author.public_id)}`">{{ t('showcase.card.by', { name: post.author.name }) }}</router-link>
        <time v-if="date" :datetime="post.published_at">{{ date }}</time>
      </p>
      <p v-if="tracked" class="sc-mono sc-tracked" data-test="tracked">{{ t('showcase.card.tracked', { n: post.stats.imports }) }}</p>
    </div>
  </article>
</template>
