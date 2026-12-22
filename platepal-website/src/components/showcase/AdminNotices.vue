<script setup>
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { call } from '../../showcase/adminSession.js'
import { FACTS_MAX, REASONS } from '../../showcase/adminReasons.js'

// Open notices (DSA Art. 16): the snapshot the reporter saw, as text, and the two
// outcomes the backend knows, dismissed and actioned (the post is removed).
const { t } = useI18n()
const notices = ref([])
const state = ref('loading') // loading | ok | error
const message = ref('')
const open = ref(null) // id of the notice whose action form is open
const form = ref({ reason: '', scope: 'showcase', facts: '' })
const sending = ref(false)

async function load() {
  state.value = 'loading'
  try {
    notices.value = (await call('GET', '/admin/notices')).notices || []
    state.value = 'ok'
  } catch {
    state.value = 'error'
  }
}
onMounted(load)

function openAction(notice) {
  form.value = { reason: REASONS.includes(notice.category) ? notice.category : '', scope: 'showcase', facts: '' }
  open.value = notice.id
}

function valid() {
  const { reason, facts } = form.value
  return REASONS.includes(reason) && !(reason === 'other' && !facts.trim()) && facts.length <= FACTS_MAX
}

async function send(notice, outcome) {
  if (sending.value) return
  const body = { outcome }
  if (outcome === 'actioned') {
    if (!valid()) return
    body.scope = form.value.scope
    body.reason_code = form.value.reason
    if (form.value.facts.trim()) body.facts = form.value.facts.trim()
  }
  sending.value = true
  message.value = ''
  try {
    await call('POST', `/admin/notices/${encodeURIComponent(notice.id)}/decision`, body)
    open.value = null
  } catch (error) {
    message.value = error?.status === 409 ? 'decided' : 'failed'
  } finally {
    sending.value = false
  }
  if (message.value !== 'failed') await load()
}
</script>

<template>
  <section data-test="notices">
    <p v-if="state === 'loading'" class="sc-hint">{{ t('showcase.admin.loading') }}</p>
    <p v-else-if="state === 'error'" class="sc-field-error" role="alert">
      {{ t('showcase.admin.loadError') }} <button type="button" class="sc-link-button" @click="load">{{ t('showcase.admin.retry') }}</button>
    </p>
    <template v-else>
      <p v-if="message" class="sc-field-error" role="alert" data-test="notice-error">{{ t(message === 'decided' ? 'showcase.admin.errors.decided' : 'showcase.admin.errors.generic') }}</p>
      <p v-if="!notices.length" class="sc-hint" data-test="notices-empty">{{ t('showcase.admin.notices.empty') }}</p>
      <article v-for="notice in notices" :key="notice.id" class="sc-card sc-admin-post sc-admin-body" data-test="notice">
        <h2 class="sc-admin-title">{{ t(`showcase.report.reasons.${notice.category}`, notice.category) }}<span v-if="notice.csam" class="sc-admin-flag"> · {{ t('showcase.admin.notices.csam') }}</span></h2>
        <p class="sc-mono sc-hint">#{{ notice.id }} · {{ notice.target_type }} {{ notice.target_id }} · {{ notice.created_at }}</p>
        <p v-if="notice.explanation" class="sc-admin-caption" data-test="explanation">{{ notice.explanation }}</p>
        <p v-if="notice.legal_reason" class="sc-mono">{{ t('showcase.admin.notices.legalReason') }}: {{ notice.legal_reason }}</p>
        <p class="sc-mono">{{ t('showcase.admin.notices.reporter') }}: {{ notice.reporter?.name || '-' }} · {{ notice.reporter?.email || '-' }}</p>
        <div v-if="notice.snapshot" class="sc-admin-snapshot" data-test="snapshot">
          <h3>{{ t('showcase.admin.notices.snapshot') }}</h3>
          <p data-test="snapshot-title">{{ notice.snapshot.title || notice.snapshot.name }}</p>
          <p v-if="notice.snapshot.caption" class="sc-admin-caption">{{ notice.snapshot.caption }}</p>
          <ul v-if="notice.snapshot.ingredients" class="sc-admin-ingredients">
            <li v-for="(row, index) in notice.snapshot.ingredients" :key="index" class="sc-mono">{{ row.amount }} {{ row.unit }} {{ row.name }}</li>
          </ul>
          <p v-if="notice.snapshot.author" class="sc-mono sc-hint">@{{ notice.snapshot.author.public_id }} “{{ notice.snapshot.author.name }}”</p>
        </div>
        <div class="sc-admin-actions">
          <button type="button" class="sc-button sc-button-quiet" data-test="dismiss" :disabled="sending" @click="send(notice, 'dismissed')">{{ t('showcase.admin.notices.dismiss') }}</button>
          <button v-if="notice.target_type === 'post'" type="button" class="sc-button" data-test="action" :disabled="sending" @click="openAction(notice)">{{ t('showcase.admin.notices.action') }}</button>
        </div>
        <form v-if="open === notice.id" class="sc-form sc-admin-form" novalidate data-test="notice-form" @submit.prevent="send(notice, 'actioned')">
          <div class="sc-field">
            <label :for="`nr-${notice.id}`">{{ t('showcase.admin.post.reason') }}</label>
            <select :id="`nr-${notice.id}`" v-model="form.reason" data-test="notice-reason">
              <option value="" disabled>{{ t('showcase.admin.post.reasonChoose') }}</option>
              <option v-for="code in REASONS" :key="code" :value="code">{{ t(`showcase.report.reasons.${code}`) }}</option>
            </select>
          </div>
          <fieldset class="sc-field">
            <legend>{{ t('showcase.admin.post.scope') }}</legend>
            <label><input v-model="form.scope" type="radio" value="showcase"> {{ t('showcase.admin.post.scopeShowcase') }}</label>
            <label><input v-model="form.scope" type="radio" value="everywhere"> {{ t('showcase.admin.post.scopeEverywhere') }}</label>
          </fieldset>
          <div class="sc-field">
            <label :for="`nf-${notice.id}`">{{ t('showcase.admin.post.facts') }}</label>
            <textarea :id="`nf-${notice.id}`" v-model="form.facts" rows="3" :maxlength="FACTS_MAX" data-test="notice-facts" />
          </div>
          <button type="submit" class="sc-button" data-test="notice-send" :disabled="sending || !valid()">{{ t('showcase.admin.post.send') }}</button>
        </form>
      </article>
    </template>
  </section>
</template>
