<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getFeed, getPost } from '../../showcase/api.js'
import { isPostId } from '../../showcase/links.js'
import { useLoad } from '../../showcase/useLoad.js'
import LoadState from '../../components/showcase/LoadState.vue'
import PostActions from '../../components/showcase/PostActions.vue'
import PostCard from '../../components/showcase/PostCard.vue'
import TesterCallout from '../../components/showcase/TesterCallout.vue'
import NutritionLine from '../../components/showcase/NutritionLine.vue'
import '../../assets/showcase.css'

const { t, locale } = useI18n()
const route = useRoute()
const id = computed(() => String(route.params.id ?? ''))

const { data: post, state, reload } = useLoad(id, () => getPost(id.value), () => !isPostId(id.value))

// Image URLs are data from the API: only plain https is used.
function safeHttps(url) {
  try {
    return new URL(url).protocol === 'https:' ? url : null
  } catch {
    return null
  }
}
const imageUrl = computed(() => safeHttps(post.value?.image?.full))
const placeholder = computed(() => (/^#[0-9a-f]{3,8}$/i.test(post.value?.image?.colour || '') ? post.value.image.colour : null))
const intlLocale = computed(() => (locale.value === 'jp' ? 'ja' : locale.value))
const number = (value) => new Intl.NumberFormat(intlLocale.value, { maximumFractionDigits: 1 }).format(value)

const NUTRIENTS = [
  ['calories', 'kcal'], ['protein', 'g'], ['carbs', 'g'], ['fat', 'g'], ['fiber', 'g'], ['sugar', 'g'], ['sodium', 'g'],
]
const perServing = computed(() => {
  const nutrition = post.value?.nutrition
  const servings = post.value?.servings
  if (!nutrition || !Number.isFinite(servings) || servings <= 0) return []
  return NUTRIENTS.filter(([key]) => Number.isFinite(nutrition[key])).map(([key, unit]) => ({ key, unit, value: number(nutrition[key] / servings) }))
})

const more = ref([])
watch(post, async (current) => {
  more.value = []
  if (!current) return
  document.title = `${current.title} - PlatePal`
  try {
    const page = await getFeed({})
    if (post.value === current) more.value = (page.posts || []).filter((p) => p.id !== current.id).slice(0, 3)
  } catch {
    // The extra posts are optional.
  }
})

const shared = ref(false)
async function share() {
  const url = `https://plate-pal.de/recipes/p/${encodeURIComponent(post.value.id)}`
  try {
    if (navigator.share) await navigator.share({ title: post.value.title, url })
    else {
      await navigator.clipboard.writeText(url)
      shared.value = true
    }
  } catch {
    // Cancelled or blocked: nothing to report.
  }
}
</script>

<template>
  <main v-if="state === 'ok'" class="sc">
    <article class="sc-wrap sc-detail">
      <div class="sc-detail-media" :style="placeholder ? { background: placeholder } : null">
        <img v-if="imageUrl" :src="imageUrl" :alt="t('showcase.card.imageAlt', { title: post.title })" decoding="async" :width="post.image.width" :height="post.image.height" />
      </div>
      <header>
        <span class="sc-badge sc-mono">{{ t(post.origin === 'platepal' ? 'showcase.tester.appPlatePal' : 'showcase.tester.appTracker') }}</span>
        <h1>{{ post.title }}</h1>
        <p v-if="post.author?.public_id" class="sc-post-meta">
          <router-link :to="`/recipes/u/${encodeURIComponent(post.author.public_id)}`" data-test="author">{{ t('showcase.card.by', { name: post.author.name }) }}</router-link>
        </p>
        <NutritionLine :post="post" />
      </header>
      <p v-if="post.caption" class="sc-caption" data-test="caption">{{ post.caption }}</p>

      <section aria-labelledby="sc-ing">
        <h2 id="sc-ing">{{ t('showcase.post.ingredients') }} <small>({{ t('showcase.post.servings', { n: number(post.servings) }) }})</small></h2>
        <table class="sc-table" data-test="ingredients">
          <tbody>
            <tr v-for="(row, i) in post.ingredients" :key="i">
              <th scope="row">{{ row.name }}</th>
              <td>{{ number(row.amount) }} {{ row.unit }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section v-if="perServing.length" aria-labelledby="sc-nut">
        <h2 id="sc-nut">{{ t('showcase.post.nutrition') }}</h2>
        <table class="sc-table" data-test="nutrition-table">
          <tbody>
            <tr v-for="n in perServing" :key="n.key">
              <th scope="row">{{ t(`showcase.post.nutrients.${n.key}`) }}</th>
              <td>{{ n.value }} {{ n.unit }}</td>
            </tr>
          </tbody>
        </table>
      </section>
      <p class="sc-tester-note" data-test="values-note">{{ t('showcase.post.valuesNote') }}</p>

      <PostActions :post="post" />
      <TesterCallout variant="card" />

      <p class="sc-links">
        <router-link :to="`/recipes/report?post=${encodeURIComponent(post.id)}`" data-test="report">{{ t('showcase.post.report') }}</router-link>
        <button type="button" class="sc-link-button" data-test="share" @click="share">{{ t('showcase.post.share') }}</button>
        <span v-if="shared" role="status">{{ t('showcase.post.copied') }}</span>
      </p>

      <section v-if="more.length" aria-labelledby="sc-more">
        <h2 id="sc-more">{{ t('showcase.post.more') }}</h2>
        <div class="sc-grid" data-test="more">
          <PostCard v-for="p in more" :key="p.id" :post="p" />
        </div>
      </section>

      <div class="sc-comments" data-test="comments"></div>
    </article>
  </main>
  <LoadState v-else :state="state" @retry="reload" />
</template>
