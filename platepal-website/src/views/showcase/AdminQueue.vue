<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ApiError } from '../../showcase/api.js'
import { call, logout } from '../../showcase/adminSession.js'
import { UNDO_MS } from '../../showcase/adminReasons.js'
import AdminPost from '../../components/showcase/AdminPost.vue'
import AdminNotices from '../../components/showcase/AdminNotices.vue'
import AdminLog from '../../components/showcase/AdminLog.vue'
import '../../assets/showcase.css'

// The moderator's queue. The lanes come from the server. A decision waits 10 seconds
// with an Undo before it is sent, and carries the post's content_hash so a post edited
// since it was loaded is refused (409) and the list reloads.
const { t, te } = useI18n()
const router = useRouter()

const tab = ref('review') // a lane id, or notices | log
const lanes = ref([])
const posts = ref([])
const state = ref('loading') // loading | ok | error
const detail = ref(null) // a post opened from the log
const detailState = ref('') // '' | loading | error
const logKey = ref(0)
const error = ref('') // '' | stale | decided | generic
const pending = ref(null) // { postId, title, action, body, left, sending }

let loadRun = 0
let timer = null
let ticker = null

const isLane = computed(() => !['notices', 'log'].includes(tab.value))

async function loadLane() {
  const run = ++loadRun
  state.value = 'loading'
  try {
    const result = await call('GET', `/admin/queue?lane=${encodeURIComponent(tab.value)}`)
    if (run !== loadRun) return
    lanes.value = Array.isArray(result.lanes) ? result.lanes : []
    posts.value = Array.isArray(result.posts) ? result.posts : []
    state.value = 'ok'
  } catch (failure) {
    if (run === loadRun) state.value = failure instanceof ApiError && failure.status === 401 ? 'loading' : 'error'
  }
}

async function loadDetail(id) {
  detailState.value = 'loading'
  try {
    detail.value = await call('GET', `/admin/posts/${encodeURIComponent(id)}`)
    detailState.value = ''
  } catch {
    detail.value = null
    detailState.value = 'error'
  }
}

function select(next) {
  tab.value = next
  detail.value = null
  detailState.value = ''
  if (isLane.value) loadLane()
}

onMounted(loadLane)

function laneLabel(id) {
  return te(`showcase.admin.lanes.${id}`) ? t(`showcase.admin.lanes.${id}`) : id
}

// ---- decisions with a 10 second undo ----
function clearTimers() {
  clearTimeout(timer)
  clearInterval(ticker)
  timer = ticker = null
}

function start(decision) {
  if (pending.value) return
  error.value = ''
  pending.value = { ...decision, left: Math.round(UNDO_MS / 1000), sending: false }
  ticker = setInterval(() => {
    if (pending.value && !pending.value.sending && pending.value.left > 1) pending.value.left -= 1
  }, 1000)
  timer = setTimeout(send, UNDO_MS)
}

function undo() {
  clearTimers()
  pending.value = null
}

async function send() {
  const current = pending.value
  if (!current || current.sending) return
  clearTimers()
  current.sending = true
  try {
    await call('POST', `/admin/posts/${encodeURIComponent(current.postId)}/decision`, current.body)
  } catch (failure) {
    if (failure instanceof ApiError && failure.code === 'platepal_stale_content') error.value = 'stale'
    else if (failure instanceof ApiError && failure.code === 'platepal_already_decided') error.value = 'decided'
    else error.value = 'generic'
  }
  pending.value = null
  await refresh()
}

async function refresh() {
  if (detail.value) {
    await loadDetail(detail.value.id)
    logKey.value++
  } else if (isLane.value) {
    await loadLane()
  }
}

async function leave() {
  clearTimers()
  pending.value = null
  await logout()
  await router.push('/recipes/admin/login')
}

// A decision that was not sent yet is dropped when the page goes away.
onBeforeUnmount(clearTimers)
</script>

<template>
  <main class="sc">
    <div class="sc-wrap sc-admin">
      <header class="sc-admin-head">
        <h1>{{ t('showcase.admin.title') }}</h1>
        <router-link to="/recipes" class="sc-button sc-button-quiet" data-test="view-feed">{{ t('showcase.admin.viewFeed') }}</router-link>
        <button type="button" class="sc-button sc-button-quiet" data-test="logout" @click="leave">{{ t('showcase.admin.logout') }}</button>
      </header>

      <nav class="sc-admin-tabs" :aria-label="t('showcase.admin.title')">
        <button v-for="lane in lanes" :key="lane.id" type="button" :aria-pressed="tab === lane.id" :data-test="`tab-${lane.id}`" @click="select(lane.id)">
          {{ laneLabel(lane.id) }} {{ lane.count }}
        </button>
        <button type="button" :aria-pressed="tab === 'notices'" data-test="tab-notices" @click="select('notices')">{{ t('showcase.admin.tabs.notices') }}</button>
        <button type="button" :aria-pressed="tab === 'log'" data-test="tab-log" @click="select('log')">{{ t('showcase.admin.tabs.log') }}</button>
      </nav>

      <p v-if="error" class="sc-field-error" role="alert" data-test="decision-error">{{ t(`showcase.admin.errors.${error}`) }}</p>

      <template v-if="isLane">
        <p v-if="state === 'loading' && !posts.length" class="sc-hint">{{ t('showcase.admin.loading') }}</p>
        <p v-else-if="state === 'error'" class="sc-field-error" role="alert" data-test="load-error">
          {{ t('showcase.admin.loadError') }} <button type="button" class="sc-link-button" @click="loadLane">{{ t('showcase.admin.retry') }}</button>
        </p>
        <p v-else-if="!posts.length" class="sc-hint" data-test="empty">{{ t('showcase.admin.empty') }}</p>
        <AdminPost v-for="post in posts" :key="`${post.id}:${post.content_hash}`" :post="post" :busy="Boolean(pending)" @decide="start" />
      </template>

      <AdminNotices v-else-if="tab === 'notices'" />

      <template v-else>
        <p v-if="detailState === 'error'" class="sc-field-error" role="alert">{{ t('showcase.admin.loadError') }}</p>
        <div v-if="detail" data-test="detail">
          <button type="button" class="sc-link-button" data-test="close-detail" @click="detail = null">{{ t('showcase.admin.log.close') }}</button>
          <AdminPost :key="`${detail.id}:${detail.content_hash}`" :post="detail" :busy="Boolean(pending)" @decide="start" />
        </div>
        <AdminLog :key="logKey" @open="loadDetail" />
      </template>

      <div v-if="pending" class="sc-card sc-admin-undo" role="status" data-test="pending">
        <p v-if="!pending.sending">{{ t('showcase.admin.undo.text', { action: t(`showcase.admin.post.${pending.action}`), title: pending.title, seconds: pending.left }) }}</p>
        <p v-else>{{ t('showcase.admin.undo.sending') }}</p>
        <button v-if="!pending.sending" type="button" class="sc-button" data-test="undo" @click="undo">{{ t('showcase.admin.undo.undo') }}</button>
      </div>
    </div>
  </main>
</template>
