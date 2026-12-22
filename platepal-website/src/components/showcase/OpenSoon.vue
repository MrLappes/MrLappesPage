<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'

defineProps({ expired: { type: Boolean, default: false } })
const { t } = useI18n()

// The page answers 200 in the SPA shell, so say noindex here.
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
  <main class="sc" data-test="soon">
    <div class="sc-wrap sc-go">
      <h1>{{ t('showcase.soon.title') }}</h1>
      <p>{{ t('showcase.soon.text') }}</p>
      <p><router-link to="/">{{ t('showcase.soon.home') }}</router-link></p>
      <p class="sc-tester-note"><router-link to="/recipes/admin/login" data-test="soon-admin">{{ t(expired ? 'showcase.soon.signInAgain' : 'showcase.soon.admin') }}</router-link></p>
    </div>
  </main>
</template>
