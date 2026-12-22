<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AppLinkPanel from './AppLinkPanel.vue'
import { eatIntentUrl, eatLink, eatQrLink, eatWebUrl, isAndroid, trackIntentUrl, trackLink } from '../../showcase/links.js'
import { installUrl } from '../../config/appLinks.js'

const props = defineProps({ post: { type: Object, required: true } })
const { t } = useI18n()

const android = computed(() => isAndroid(typeof navigator === 'undefined' ? '' : navigator.userAgent))
const open = ref(null) // 'tracker' | 'platepal' | null
// Null for a recipe without a usable name: the button stays hidden.
const eat = computed(() => eatLink(props.post))
const eatQr = computed(() => eatQrLink(props.post))
const eatIntent = computed(() => eatIntentUrl(props.post))
const eatWeb = computed(() => eatWebUrl(props.post))

function toggle(app) {
  open.value = open.value === app ? null : app
}
</script>

<template>
  <div class="sc-actions" data-test="actions">
    <a v-if="android" class="sc-button" data-test="track" :href="trackIntentUrl(post.id)">{{ t('showcase.actions.track') }}</a>
    <button v-else type="button" class="sc-button" data-test="track" :aria-expanded="open === 'tracker' ? 'true' : 'false'" @click="toggle('tracker')">{{ t('showcase.actions.track') }}</button>

    <template v-if="eat">
      <a v-if="android" class="sc-button" data-test="eat" :href="eatIntent">{{ t('showcase.actions.eat') }}</a>
      <button v-else type="button" class="sc-button" data-test="eat" :aria-expanded="open === 'platepal' ? 'true' : 'false'" @click="toggle('platepal')">{{ t('showcase.actions.eat') }}</button>
    </template>

    <AppLinkPanel
      v-if="open === 'tracker'"
      app="tracker"
      :qr-value="trackLink(post.id)"
      :primary-url="installUrl('tracker')"
      :primary-label="t('showcase.actions.getTracker')"
      @close="open = null"
    />
    <AppLinkPanel
      v-else-if="open === 'platepal' && eat && eatQr"
      app="platepal"
      :qr-value="eatQr"
      :primary-url="eatWeb || installUrl('platepal')"
      :primary-label="eatWeb ? t('showcase.actions.openWeb') : t('showcase.actions.getPlatePal')"
      @close="open = null"
    />
  </div>
</template>
