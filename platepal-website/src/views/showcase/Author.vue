<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getAuthor } from '../../showcase/api.js'
import { useLoad } from '../../showcase/useLoad.js'
import { avatarSrc } from '../../showcase/avatars.js'
import LoadState from '../../components/showcase/LoadState.vue'
import PostCard from '../../components/showcase/PostCard.vue'
import TesterCallout from '../../components/showcase/TesterCallout.vue'
import '../../assets/showcase.css'

const { t } = useI18n()
const route = useRoute()
const publicId = computed(() => String(route.params.publicId ?? ''))

const { data: page, state, reload } = useLoad(publicId, () => getAuthor(publicId.value))

// Further pages are appended; a failure keeps what is shown and offers a retry.
const extra = ref([])
const cursor = ref(undefined) // undefined until a further page was read
const moreFailed = ref(false)
// A different author starts from the first page again.
watch(publicId, () => {
  extra.value = []
  cursor.value = undefined
  moreFailed.value = false
})
const posts = computed(() => [...(page.value?.posts || []), ...extra.value])
const next = computed(() => (cursor.value === undefined ? page.value?.next_cursor ?? null : cursor.value))

async function loadMore() {
  moreFailed.value = false
  try {
    const result = await getAuthor(publicId.value, next.value)
    extra.value = [...extra.value, ...result.posts]
    cursor.value = result.next_cursor ?? null
  } catch {
    moreFailed.value = true
  }
}
</script>

<template>
  <main v-if="state === 'ok'" class="sc">
    <div class="sc-wrap">
      <header class="sc-hero sc-author" data-test="author-head">
        <img :src="avatarSrc(page.author.avatar)" alt="" width="72" height="72" class="sc-avatar" data-test="avatar" />
        <div>
          <h1>{{ page.author.name }}</h1>
          <span class="sc-badge sc-mono" data-test="badge">{{ t(page.author.kind === 'platepal' ? 'showcase.tester.appPlatePal' : 'showcase.tester.appTracker') }}</span>
          <p class="sc-mono" data-test="count">{{ t('showcase.author.count', { n: page.count }, page.count) }}</p>
        </div>
      </header>

      <TesterCallout variant="card" />

      <div class="sc-grid" data-test="grid">
        <PostCard v-for="post in posts" :key="post.id" :post="post" />
      </div>
      <p v-if="moreFailed" class="sc-status" role="alert">{{ t('showcase.state.errorText') }}</p>
      <p v-if="next" class="sc-more">
        <button type="button" class="sc-button" data-test="load-more" @click="loadMore">{{ t(moreFailed ? 'showcase.feed.retry' : 'showcase.feed.loadMore') }}</button>
      </p>
    </div>
  </main>
  <LoadState v-else :state="state" @retry="reload" />
</template>
