<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getPost } from '../../showcase/api.js'
import { eatIntentUrl, eatQrLink, eatWebUrl, isAndroid, isPostId, trackIntentUrl, trackLink } from '../../showcase/links.js'
import { useLoad } from '../../showcase/useLoad.js'
import { installUrl, isTesting } from '../../config/appLinks.js'
import LoadState from '../../components/showcase/LoadState.vue'
import QrCode from '../../components/QrCode.vue'
import TesterSteps from '../../components/showcase/TesterSteps.vue'
import '../../assets/showcase.css'

// /go/track/:id and /go/eat/:id. The link opens the app when it is installed; this page
// is what everyone else sees: the recipe, the way in and the tester steps.
const props = defineProps({ app: { type: String, default: 'tracker' } })
const { t } = useI18n()
const route = useRoute()
const id = computed(() => String(route.params.id ?? ''))
const { data: post, state, reload } = useLoad(id, () => getPost(id.value), () => !isPostId(id.value))

const android = computed(() => isAndroid(typeof navigator === 'undefined' ? '' : navigator.userAgent))
const appName = computed(() => t(props.app === 'tracker' ? 'showcase.tester.appTracker' : 'showcase.tester.appPlatePal'))
const intent = computed(() => (props.app === 'tracker' ? trackIntentUrl(id.value) : eatIntentUrl(post.value)))
const qr = computed(() => (props.app === 'tracker' ? trackLink(id.value) : eatQrLink(post.value)))
const primary = computed(() => (props.app === 'tracker' ? installUrl('tracker') : eatWebUrl(post.value) || installUrl('platepal')))
</script>

<template>
  <main v-if="state === 'ok'" class="sc">
    <div class="sc-wrap sc-go" data-test="go">
      <h1>{{ post.title }}</h1>
      <p v-if="post.author?.name" class="sc-post-meta">{{ t('showcase.card.by', { name: post.author.name }) }}</p>
      <p>{{ t('showcase.go.lead', { app: appName }) }}</p>

      <p v-if="android && intent"><a class="sc-button" data-test="open" :href="intent">{{ t('showcase.go.open') }}</a></p>
      <template v-else-if="qr">
        <QrCode :value="qr" :label="t('showcase.actions.qrLabel')" />
        <p>{{ t('showcase.actions.scan') }}</p>
        <p><a class="sc-button" data-test="primary" :href="primary" target="_blank" rel="noopener noreferrer">{{ t(app === 'tracker' || !eatWebUrl(post) ? 'showcase.go.getApp' : 'showcase.actions.openWeb', { app: appName }) }}</a></p>
      </template>

      <template v-if="isTesting(app)">
        <h2>{{ t('showcase.go.noApp', { app: appName }) }}</h2>
        <TesterSteps :app="app" />
        <p class="sc-tester-note">{{ t('showcase.tester.note') }}</p>
      </template>
      <p><router-link :to="`/recipes/p/${encodeURIComponent(post.id)}`">{{ t('showcase.go.view') }}</router-link></p>
    </div>
  </main>
  <LoadState v-else :state="state" @retry="reload" />
</template>
