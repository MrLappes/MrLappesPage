<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { isTesting } from '../../config/appLinks.js'
import TesterSteps from '../../components/showcase/TesterSteps.vue'
import '../../assets/showcase.css'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const app = computed(() => String(route.params.app))
const testing = computed(() => isTesting(app.value))

// Once an app has production access its steps page has nothing to say.
watchEffect(() => {
  if (!testing.value) router.replace('/recipes')
})
</script>

<template>
  <main v-if="testing" class="sc">
    <div class="sc-wrap sc-go">
      <h1>{{ t('showcase.tester.title') }}</h1>
      <p>{{ t('showcase.tester.text') }}</p>
      <h2>{{ t(app === 'tracker' ? 'showcase.tester.appTracker' : 'showcase.tester.appPlatePal') }}</h2>
      <TesterSteps :app="app" />
      <p class="sc-tester-note">{{ t('showcase.tester.note') }}</p>
    </div>
  </main>
</template>
