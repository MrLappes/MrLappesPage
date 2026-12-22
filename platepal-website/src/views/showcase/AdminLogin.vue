<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ApiError } from '../../showcase/api.js'
import { login } from '../../showcase/adminSession.js'
import '../../assets/showcase.css'

// E-mail, password and the TOTP (or a recovery) code. The token goes into memory
// only; nothing typed here is logged or stored.
const { t } = useI18n()
const router = useRouter()
const email = ref('')
const password = ref('')
const code = ref('')
const sending = ref(false)
const failure = ref('') // '' | failed | rate | network

async function submit() {
  if (sending.value) return
  sending.value = true
  failure.value = ''
  try {
    await login(email.value.trim(), password.value, code.value.trim())
    password.value = ''
    code.value = ''
    await router.push('/recipes/admin')
  } catch (error) {
    password.value = ''
    code.value = ''
    if (error instanceof ApiError && error.status === 429) failure.value = 'rate'
    else if (error instanceof ApiError && error.status === 401) failure.value = 'failed'
    else failure.value = 'network'
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <main class="sc">
    <div class="sc-wrap sc-go sc-report">
      <h1>{{ t('showcase.admin.login.title') }}</h1>
      <form class="sc-form" novalidate data-test="login-form" @submit.prevent="submit">
        <div class="sc-field">
          <label for="ad-email">{{ t('showcase.admin.login.email') }}</label>
          <input id="ad-email" v-model="email" data-test="email" type="email" autocomplete="username" autocapitalize="off" spellcheck="false" required>
        </div>
        <div class="sc-field">
          <label for="ad-password">{{ t('showcase.admin.login.password') }}</label>
          <input id="ad-password" v-model="password" data-test="password" type="password" autocomplete="current-password" required>
        </div>
        <div class="sc-field">
          <label for="ad-code">{{ t('showcase.admin.login.code') }}</label>
          <input id="ad-code" v-model="code" data-test="code" type="text" inputmode="text" autocomplete="one-time-code" autocapitalize="off" spellcheck="false" maxlength="64" required aria-describedby="ad-code-hint">
          <p id="ad-code-hint" class="sc-hint">{{ t('showcase.admin.login.codeHint') }}</p>
        </div>
        <p v-if="failure" class="sc-field-error" role="alert" data-test="login-error">{{ t(`showcase.admin.login.${failure}`) }}</p>
        <button type="submit" class="sc-button" data-test="login-submit" :disabled="sending || !email || !password || !code">
          {{ t(sending ? 'showcase.admin.login.submitting' : 'showcase.admin.login.submit') }}
        </button>
      </form>
    </div>
  </main>
</template>
