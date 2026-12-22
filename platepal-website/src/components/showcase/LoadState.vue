<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import NotFound from '../../views/NotFound.vue'
import OpenSoon from './OpenSoon.vue'

defineProps({ state: { type: String, required: true } })
defineEmits(['retry'])
const { t } = useI18n()

// A removed page answers 200 in the SPA shell, so say noindex here as NotFound does.
let robots
onMounted(() => {
  robots = document.createElement('meta')
  robots.name = 'robots'
  robots.content = 'noindex'
  document.head.appendChild(robots)
})
onBeforeUnmount(() => robots?.remove())
</script>

<template>
  <OpenSoon v-if="state === 'soon' || state === 'expired'" :expired="state === 'expired'" />
  <NotFound v-else-if="state === 'notfound'" data-test="notfound" />
  <main v-else-if="state === 'gone'" class="sc" data-test="gone">
    <div class="sc-wrap sc-go">
      <h1>{{ t('showcase.state.goneTitle') }}</h1>
      <p>{{ t('showcase.state.goneText') }}</p>
      <p><router-link to="/recipes">{{ t('showcase.state.backToFeed') }}</router-link></p>
    </div>
  </main>
  <main v-else-if="state === 'retry'" class="sc" data-test="retry-state">
    <div class="sc-wrap sc-go" role="alert">
      <h1>{{ t('showcase.state.errorTitle') }}</h1>
      <p>{{ t('showcase.state.errorText') }}</p>
      <button type="button" class="sc-button" data-test="retry" @click="$emit('retry')">{{ t('showcase.feed.retry') }}</button>
    </div>
  </main>
  <main v-else class="sc" data-test="loading">
    <div class="sc-wrap sc-go"><p class="sc-status" role="status">{{ t('showcase.state.loading') }}</p></div>
  </main>
</template>
