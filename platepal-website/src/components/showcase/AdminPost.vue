<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { blob } from '../../showcase/adminSession.js'
import { FACTS_MAX, REASONS, prefill } from '../../showcase/adminReasons.js'

// One post for the moderator. Everything from the user is shown as text, never as
// markup. Approve, Reject and Restore stay locked until the photo has loaded (or
// there is none) and the ingredient list has been scrolled into view (spec 5.6).
const props = defineProps({
  post: { type: Object, required: true },
  busy: { type: Boolean, default: false },
})
const emit = defineEmits(['decide'])
const { t } = useI18n()

const payload = computed(() => props.post.payload || {})
const ingredients = computed(() => (Array.isArray(payload.value.ingredients) ? payload.value.ingredients : []))
const status = computed(() => props.post.status)

// ---- photo, fetched with the bearer and shown from an object URL ----
const photo = ref('none') // none | loading | shown | loaded | error
const photoUrl = ref('')
let photoRun = 0

function revoke() {
  if (photoUrl.value) URL.revokeObjectURL(photoUrl.value)
  photoUrl.value = ''
}

async function loadPhoto() {
  const run = ++photoRun
  revoke()
  if (!props.post.image) {
    photo.value = 'none'
    return
  }
  photo.value = 'loading'
  try {
    const bytes = await blob(`/admin/posts/${encodeURIComponent(props.post.id)}/image/full`)
    if (run !== photoRun) return
    photoUrl.value = URL.createObjectURL(bytes)
    photo.value = 'shown'
  } catch {
    if (run === photoRun) photo.value = 'error'
  }
}

// ---- the ingredient list was scrolled into view once ----
const list = ref(null)
const listSeen = ref(false)
let observer = null

function watchList() {
  observer?.disconnect()
  observer = null
  listSeen.value = false
  if (ingredients.value.length === 0 || typeof IntersectionObserver === 'undefined') {
    listSeen.value = true // nothing to scroll to, or a browser without the API
    return
  }
  observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      listSeen.value = true
      observer?.disconnect()
    }
  })
  if (list.value) observer.observe(list.value)
}

const seen = computed(() => (photo.value === 'loaded' || photo.value === 'none') && listSeen.value)
const locked = computed(() => !seen.value || props.busy)

onMounted(() => {
  loadPhoto()
  watchList()
})
watch(() => [props.post.id, props.post.content_hash], () => {
  loadPhoto()
  watchList()
})
onBeforeUnmount(() => {
  photoRun++
  revoke()
  observer?.disconnect()
})

// ---- reject and remove form ----
const mode = ref('') // '' | reject | remove
const form = ref({ reason: '', scope: 'showcase', facts: '' })

function open(action) {
  const start = action === 'reject' ? prefill(props.post) : { reason: '', facts: '' }
  form.value = { reason: start.reason, scope: 'showcase', facts: start.facts }
  mode.value = action
}

const formValid = computed(() => {
  const { reason, facts } = form.value
  if (!REASONS.includes(reason)) return false
  if (reason === 'other' && !facts.trim()) return false
  return facts.length <= FACTS_MAX
})

function decide(action, body) {
  emit('decide', {
    postId: props.post.id,
    title: payload.value.title || '',
    action,
    body: { action, scope: 'showcase', ...body, content_hash: props.post.content_hash },
  })
  mode.value = ''
}

function sendForm() {
  if (!formValid.value || props.busy) return
  const { reason, scope, facts } = form.value
  const body = { scope, reason_code: reason }
  if (facts.trim()) body.facts = facts.trim()
  decide(mode.value, body)
}

const scanLabel = computed(() => t(`showcase.admin.post.scanLabels.${props.post.scan}`, props.post.scan || ''))
</script>

<template>
  <article class="sc-card sc-admin-post" data-test="post">
    <div class="sc-admin-photo">
      <img v-if="photoUrl" :src="photoUrl" :alt="payload.title" data-test="photo" @load="photo = 'loaded'" @error="photo = 'error'">
      <p v-if="photo === 'loading' || photo === 'shown'" class="sc-hint" data-test="photo-state">{{ t('showcase.admin.post.photoLoading') }}</p>
      <p v-else-if="photo === 'error'" class="sc-field-error" role="alert" data-test="photo-state">{{ t('showcase.admin.post.photoError') }}</p>
      <p v-else-if="photo === 'none'" class="sc-hint" data-test="photo-state">{{ t('showcase.admin.post.photoNone') }}</p>
    </div>

    <div class="sc-admin-body">
      <h2 class="sc-admin-title" data-test="title">{{ payload.title }}</h2>
      <p class="sc-mono sc-hint" data-test="meta">
        {{ payload.lang }} · {{ t('showcase.admin.post.servings', { n: payload.servings }) }} · {{ post.origin }} · {{ post.status }}
        <template v-if="post.submitted_at"> · {{ post.submitted_at }}</template>
      </p>
      <p v-if="post.author" class="sc-mono" data-test="author">
        @{{ post.author.public_id }} “{{ post.author.display_name }}” ·
        {{ t('showcase.admin.post.authorCounts', { approved: post.author.approved, rejected: post.author.rejected }) }}
      </p>

      <p class="sc-mono" data-test="scan">{{ t('showcase.admin.post.scan', { label: scanLabel }) }}<template v-if="post.scan_categories?.length"> ({{ post.scan_categories.join(', ') }})</template></p>
      <p v-if="post.scan_note" class="sc-admin-note" data-test="scan-note">{{ post.scan_note }}</p>

      <p v-if="payload.caption" class="sc-admin-caption" data-test="caption">{{ payload.caption }}</p>

      <div ref="list" data-test="ingredients">
        <h3>{{ t('showcase.admin.post.ingredients', { n: ingredients.length }) }}</h3>
        <ul class="sc-admin-ingredients">
          <li v-for="(row, index) in ingredients" :key="index" class="sc-mono">
            {{ row.amount }} {{ row.unit }} {{ row.name }}
            <span v-if="row.nutrition" class="sc-hint">· {{ t('showcase.admin.post.per100', { kcal: row.nutrition.calories }) }}</span>
          </li>
        </ul>
      </div>

      <p v-if="payload.nutrition" class="sc-mono" data-test="energy">
        {{ t('showcase.admin.post.energy', { kcal: payload.nutrition.calories }) }}
        <template v-if="post.energy_check !== null && post.energy_check !== undefined"> · {{ t('showcase.admin.post.energyCheck', { kcal: post.energy_check }) }}</template>
      </p>
      <p v-else class="sc-mono sc-hint">{{ t('showcase.admin.post.noNutrition') }}</p>

      <p v-if="!seen && ['in_review', 'rejected', 'removed'].includes(status)" class="sc-hint" data-test="locked-hint">{{ t('showcase.admin.post.locked') }}</p>

      <div v-if="status === 'in_review'" class="sc-admin-actions">
        <button type="button" class="sc-button" data-test="approve" :disabled="locked" @click="decide('approve', {})">{{ t('showcase.admin.post.approve') }}</button>
        <button type="button" class="sc-button sc-button-quiet" data-test="reject" :disabled="locked" @click="open('reject')">{{ t('showcase.admin.post.reject') }}</button>
      </div>
      <div v-else-if="status === 'published'" class="sc-admin-actions">
        <button type="button" class="sc-button sc-button-quiet" data-test="remove" :disabled="busy" @click="open('remove')">{{ t('showcase.admin.post.remove') }}</button>
      </div>
      <div v-else-if="status === 'rejected' || status === 'removed'" class="sc-admin-actions">
        <button type="button" class="sc-button" data-test="restore" :disabled="locked" @click="decide('restore', {})">{{ t('showcase.admin.post.restore') }}</button>
      </div>

      <form v-if="mode" class="sc-form sc-admin-form" novalidate data-test="decision-form" @submit.prevent="sendForm">
        <div class="sc-field">
          <label :for="`reason-${post.id}`">{{ t('showcase.admin.post.reason') }}</label>
          <select :id="`reason-${post.id}`" v-model="form.reason" data-test="reason">
            <option value="" disabled>{{ t('showcase.admin.post.reasonChoose') }}</option>
            <option v-for="code in REASONS" :key="code" :value="code">{{ t(`showcase.report.reasons.${code}`) }}</option>
          </select>
        </div>
        <fieldset class="sc-field">
          <legend>{{ t('showcase.admin.post.scope') }}</legend>
          <label><input v-model="form.scope" type="radio" value="showcase" data-test="scope-showcase"> {{ t('showcase.admin.post.scopeShowcase') }}</label>
          <label><input v-model="form.scope" type="radio" value="everywhere" data-test="scope-everywhere"> {{ t('showcase.admin.post.scopeEverywhere') }}</label>
        </fieldset>
        <div class="sc-field">
          <label :for="`facts-${post.id}`">{{ t('showcase.admin.post.facts') }}</label>
          <textarea :id="`facts-${post.id}`" v-model="form.facts" rows="3" :maxlength="FACTS_MAX" data-test="facts" />
          <p class="sc-hint">{{ form.reason === 'other' ? t('showcase.admin.post.factsRequired') : t('showcase.admin.post.factsHint') }}</p>
        </div>
        <div class="sc-admin-actions">
          <button type="submit" class="sc-button" data-test="send" :disabled="!formValid || busy">{{ t('showcase.admin.post.send') }}</button>
          <button type="button" class="sc-button sc-button-quiet" data-test="cancel" @click="mode = ''">{{ t('showcase.admin.post.cancel') }}</button>
        </div>
      </form>

      <section v-if="post.history?.length" class="sc-admin-history" data-test="history">
        <h3>{{ t('showcase.admin.post.history') }}</h3>
        <ul>
          <li v-for="event in post.history" :key="event.id" class="sc-mono sc-hint">
            {{ event.created_at }} · {{ event.actor }} · {{ event.action }}<template v-if="event.reason_code"> · {{ event.reason_code }}</template><template v-if="event.note"> · {{ event.note }}</template>
          </li>
        </ul>
      </section>
    </div>
  </article>
</template>
