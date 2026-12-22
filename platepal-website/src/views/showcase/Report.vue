<script setup>
import { computed, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ApiError, sendReport } from '../../showcase/api.js'
import { isPostId } from '../../showcase/links.js'
import '../../assets/showcase.css'

// DSA Art. 16 notice form. The limits and required fields mirror the backend
// (notices.py report_create); the server stays the authority.
const REASONS = [
  'prank_or_nonsense', 'not_food', 'spam_or_ads', 'people_in_photo', 'not_own_photo', 'misleading_nutrition',
  'dangerous_advice', 'hate_or_harassment', 'sexual_content', 'illegal_content', 'personal_data', 'duplicate', 'other',
]
const LIMITS = { explanation: 2000, legal: 500, name: 100, email: 254 }
// Same pattern as EMAIL_RE in ai_backend/server.py.
const EMAIL = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/
const CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u2028\u2029]/
const LINE_BREAK = /[\r\n\u2028\u2029]/
const SITE_HOSTS = ['plate-pal.de', 'www.plate-pal.de']

// A bare id, or a link to the post on our own site: /recipes/p/<id> or /go/track/<id>.
function idFromLink(text) {
  let url
  try {
    url = new URL(text)
  } catch {
    return ''
  }
  if (!['http:', 'https:'].includes(url.protocol) || !SITE_HOSTS.includes(url.hostname) || url.username || url.password) return ''
  const parts = url.pathname.replace(/\/$/, '').split('/')
  if (parts.length !== 4 || parts[0] !== '' || !['recipes/p', 'go/track'].includes(`${parts[1]}/${parts[2]}`)) return ''
  return isPostId(parts[3]) ? parts[3] : ''
}
const CONTACT = 'info@plate-pal.de'

const { t, locale } = useI18n()
const route = useRoute()

// The Report link of a post page passes ?post=<id>; anything else is ignored.
const queryPost = [route.query.post].flat()[0]
const form = reactive({
  post: isPostId(queryPost) ? queryPost : '',
  category: '',
  legal: '',
  explanation: '',
  csam: false,
  name: '',
  email: '',
  goodFaith: false,
})
const submitted = ref(false)
const sending = ref(false)
const outcome = ref('') // '' | rate | notfound | invalid | error
const received = ref(null) // { id, withEmail }

const postId = computed(() => {
  const text = form.post.trim()
  if (isPostId(text)) return text
  return idFromLink(text)
})
const needsLegal = computed(() => form.category === 'illegal_content' && !form.csam)
const showLegal = computed(() => form.category === 'illegal_content')

function onCsam() {
  if (form.csam) form.category = 'illegal_content'
}

function singleLine(text) {
  return !CONTROL.test(text) && !LINE_BREAK.test(text)
}

const errors = computed(() => {
  const e = {}
  const explanation = form.explanation.trim()
  const legal = form.legal.trim()
  const name = form.name.trim()
  const email = form.email.trim()
  if (!postId.value) e.post = 'post'
  if (!REASONS.includes(form.category)) e.category = 'category'
  if (!explanation || explanation.length > LIMITS.explanation || CONTROL.test(explanation)) e.explanation = 'explanation'
  if (showLegal.value ? (needsLegal.value && !legal) || legal.length > LIMITS.legal || !singleLine(legal) : false) e.legal = 'legal'
  if (form.csam ? name.length > LIMITS.name || !singleLine(name) : !name || name.length > LIMITS.name || !singleLine(name)) e.name = 'name'
  const emailOk = email.length <= LIMITS.email && EMAIL.test(email) && singleLine(email)
  if (form.csam ? email && !emailOk : !emailOk) e.email = 'email'
  if (!form.goodFaith) e['good-faith'] = 'goodFaith'
  return e
})

function body() {
  const out = {
    target_type: 'post',
    target_id: postId.value,
    category: form.category,
    explanation: form.explanation.trim(),
    good_faith: true,
    lang: locale.value === 'de' ? 'de' : 'en',
  }
  if (showLegal.value && form.legal.trim()) out.legal_reason = form.legal.trim()
  if (form.name.trim()) out.name = form.name.trim()
  if (form.email.trim()) out.email = form.email.trim()
  if (form.csam) out.csam = true
  return out
}

async function submit() {
  if (sending.value) return
  submitted.value = true
  outcome.value = ''
  if (Object.keys(errors.value).length) return
  sending.value = true
  try {
    const payload = body()
    const answer = await sendReport(payload)
    received.value = { id: answer?.id, withEmail: Boolean(payload.email) }
  } catch (error) {
    if (error instanceof ApiError && error.status === 429) outcome.value = 'rate'
    else if (error instanceof ApiError && error.status === 404) outcome.value = 'notfound'
    else if (error instanceof ApiError && error.status === 400) outcome.value = 'invalid'
    else outcome.value = 'error'
  } finally {
    sending.value = false
  }
}

const shown = (field) => (submitted.value && errors.value[field] ? t(`showcase.report.errors.${errors.value[field]}`) : '')
</script>

<template>
  <main class="sc">
    <div class="sc-wrap sc-go sc-report">
      <h1>{{ t('showcase.report.title') }}</h1>

      <section v-if="received" class="sc-card sc-form-done" role="status" data-test="received">
        <h2>{{ t('showcase.report.receivedTitle') }}</h2>
        <p>{{ t(received.withEmail ? 'showcase.report.received' : 'showcase.report.receivedNoEmail', { id: received.id }) }}</p>
        <p>
          <router-link to="/recipes/rules">{{ t('showcase.report.rulesLink') }}</router-link>
          ·
          <router-link to="/recipes/transparency">{{ t('showcase.report.transparencyLink') }}</router-link>
        </p>
      </section>

      <form v-else class="sc-form" novalidate data-test="form" @submit.prevent="submit">
        <p>{{ t('showcase.report.lead') }}</p>

        <div class="sc-field">
          <label for="rp-post">{{ t('showcase.report.post') }}</label>
          <input id="rp-post" v-model="form.post" data-test="post" type="text" maxlength="200" autocomplete="off" spellcheck="false" :aria-invalid="Boolean(shown('post'))" aria-describedby="rp-post-hint">
          <p id="rp-post-hint" class="sc-hint">{{ t('showcase.report.postHint') }}</p>
          <p v-if="shown('post')" class="sc-field-error" role="alert" data-test="error-post">{{ shown('post') }}</p>
        </div>

        <div class="sc-field">
          <label for="rp-category">{{ t('showcase.report.category') }}</label>
          <select id="rp-category" v-model="form.category" data-test="category" :disabled="form.csam" :aria-invalid="Boolean(shown('category'))">
            <option value="" disabled>{{ t('showcase.report.categoryChoose') }}</option>
            <option v-for="code in REASONS" :key="code" :value="code">{{ t(`showcase.report.reasons.${code}`) }}</option>
          </select>
          <p v-if="shown('category')" class="sc-field-error" role="alert" data-test="error-category">{{ shown('category') }}</p>
        </div>

        <div v-if="showLegal" class="sc-field">
          <label for="rp-legal">{{ t('showcase.report.legalReason') }}</label>
          <input id="rp-legal" v-model="form.legal" data-test="legal" type="text" :maxlength="LIMITS.legal" autocomplete="off" :aria-invalid="Boolean(shown('legal'))" aria-describedby="rp-legal-hint">
          <p id="rp-legal-hint" class="sc-hint">{{ t('showcase.report.legalReasonHint') }}</p>
          <p v-if="shown('legal')" class="sc-field-error" role="alert" data-test="error-legal">{{ shown('legal') }}</p>
        </div>

        <div class="sc-field">
          <label for="rp-explanation">{{ t('showcase.report.explanation') }}</label>
          <textarea id="rp-explanation" v-model="form.explanation" data-test="explanation" rows="6" :aria-invalid="Boolean(shown('explanation'))" aria-describedby="rp-explanation-hint" />
          <p id="rp-explanation-hint" class="sc-hint">{{ t('showcase.report.explanationHint') }}</p>
          <p v-if="shown('explanation')" class="sc-field-error" role="alert" data-test="error-explanation">{{ shown('explanation') }}</p>
        </div>

        <div class="sc-field sc-check">
          <input id="rp-csam" v-model="form.csam" data-test="csam" type="checkbox" aria-describedby="rp-csam-hint" @change="onCsam">
          <label for="rp-csam">{{ t('showcase.report.csam') }}</label>
          <p id="rp-csam-hint" class="sc-hint">{{ t('showcase.report.csamHint') }}</p>
        </div>

        <div class="sc-field">
          <label for="rp-name">{{ t('showcase.report.name') }}</label>
          <input id="rp-name" v-model="form.name" data-test="name" type="text" :maxlength="LIMITS.name" autocomplete="name" :aria-invalid="Boolean(shown('name'))">
          <p v-if="shown('name')" class="sc-field-error" role="alert" data-test="error-name">{{ shown('name') }}</p>
        </div>

        <div class="sc-field">
          <label for="rp-email">{{ t('showcase.report.email') }}</label>
          <input id="rp-email" v-model="form.email" data-test="email" type="email" :maxlength="LIMITS.email" autocomplete="email" inputmode="email" :aria-invalid="Boolean(shown('email'))" aria-describedby="rp-email-hint">
          <p id="rp-email-hint" class="sc-hint">{{ t('showcase.report.emailHint') }}</p>
          <p class="sc-hint" data-test="privacy-note">
            {{ t('showcase.report.privacyNote') }}
            <router-link to="/tracker/privacy">{{ t('showcase.report.privacyLink') }}</router-link>
          </p>
          <p v-if="shown('email')" class="sc-field-error" role="alert" data-test="error-email">{{ shown('email') }}</p>
        </div>

        <div class="sc-field sc-check">
          <input id="rp-good" v-model="form.goodFaith" data-test="good-faith" type="checkbox" :aria-invalid="Boolean(shown('good-faith'))">
          <label for="rp-good">{{ t('showcase.report.goodFaith') }}</label>
          <p v-if="shown('good-faith')" class="sc-field-error" role="alert" data-test="error-good-faith">{{ shown('good-faith') }}</p>
        </div>

        <p v-if="outcome === 'rate'" class="sc-field-error" role="alert" data-test="rate-limit">{{ t('showcase.report.rateLimit') }}</p>
        <p v-else-if="outcome === 'notfound'" class="sc-field-error" role="alert" data-test="not-found">{{ t('showcase.report.notFound') }}</p>
        <p v-else-if="outcome === 'invalid'" class="sc-field-error" role="alert" data-test="bad-input">{{ t('showcase.report.badInput') }}</p>
        <p v-else-if="outcome === 'error'" class="sc-field-error" role="alert" data-test="send-error">{{ t('showcase.report.sendError', { mail: CONTACT }) }}</p>

        <button type="submit" class="sc-button" data-test="submit" :disabled="sending">
          {{ t(sending ? 'showcase.report.sending' : 'showcase.report.submit') }}
        </button>
        <p class="sc-hint">
          <router-link to="/recipes/rules">{{ t('showcase.report.rulesLink') }}</router-link>
          ·
          <router-link to="/recipes/transparency">{{ t('showcase.report.transparencyLink') }}</router-link>
        </p>
      </form>
    </div>
  </main>
</template>
