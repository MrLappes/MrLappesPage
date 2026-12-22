<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { isTesting } from '../../config/appLinks.js'
import TesterSteps from './TesterSteps.vue'

defineProps({ variant: { type: String, default: 'band', validator: (v) => ['band', 'card'].includes(v) } })
const { t } = useI18n()
const apps = computed(() =>
  [
    { id: 'tracker', name: 'showcase.tester.appTracker' },
    { id: 'platepal', name: 'showcase.tester.appPlatePal' },
  ].filter((app) => isTesting(app.id)),
)
</script>

<template>
  <section v-if="apps.length && variant === 'band'" class="sc-tester sc-card" aria-labelledby="sc-tester-title">
    <h2 id="sc-tester-title">{{ t('showcase.tester.title') }}</h2>
    <p>{{ t('showcase.tester.text') }}</p>
    <div class="sc-tester-apps">
      <div v-for="app in apps" :key="app.id" data-test="tester-app">
        <h3>{{ t(app.name) }}</h3>
        <TesterSteps :app="app.id" />
      </div>
    </div>
    <p class="sc-tester-note">{{ t('showcase.tester.note') }}</p>
  </section>
  <aside v-else-if="apps.length" class="sc-tester-card sc-card" :aria-label="t('showcase.tester.title')">
    <strong>{{ t('showcase.tester.title') }}</strong>
    <ul>
      <li v-for="app in apps" :key="app.id">
        <router-link :to="`/go/test/${app.id}`">{{ t(app.name) }}</router-link>
      </li>
    </ul>
  </aside>
</template>
