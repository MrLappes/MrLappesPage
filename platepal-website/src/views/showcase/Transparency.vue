<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { getTransparency } from '../../showcase/api.js'
import { useLoad } from '../../showcase/useLoad.js'
import LoadState from '../../components/showcase/LoadState.vue'
import '../../assets/showcase.css'

// Monthly counts from the backend; every value is rendered as text.
const { t } = useI18n()
const { data, state, reload } = useLoad(() => 'transparency', () => getTransparency())

const sum = (counts) => Object.values(counts || {}).reduce((a, b) => a + Number(b || 0), 0)
const entries = (counts) => Object.entries(counts || {}).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1])

const stats = computed(() => data.value || {})
const isEmpty = computed(() => {
  const s = stats.value
  return !s.published && !sum(s.decisions) && !sum(s.notices) && !s.own_initiative && !sum(s.complaints) && !sum(s.automated)
})
const reasonLabel = (code) => (t(`showcase.report.reasons.${code}`) === `showcase.report.reasons.${code}` ? code : t(`showcase.report.reasons.${code}`))
</script>

<template>
  <LoadState v-if="state !== 'ok'" :state="state" @retry="reload" />
  <main v-else class="sc">
    <div class="sc-wrap sc-go sc-transparency">
      <h1>{{ t('showcase.transparency.title') }}</h1>
      <p>{{ t('showcase.transparency.lead') }}</p>
      <p class="sc-mono" data-test="period">{{ t('showcase.transparency.period') }}: {{ stats.period }}</p>
      <p v-if="isEmpty" class="sc-card sc-stat" data-test="empty">{{ t('showcase.transparency.empty') }}</p>

      <dl class="sc-stats">
        <div class="sc-stat sc-card"><dt>{{ t('showcase.transparency.published') }}</dt><dd data-test="published">{{ stats.published }}</dd></div>
        <div class="sc-stat sc-card"><dt>{{ t('showcase.transparency.ownInitiative') }}</dt><dd data-test="own-initiative">{{ stats.own_initiative }}</dd></div>
        <div class="sc-stat sc-card"><dt>{{ t('showcase.transparency.recipients') }}</dt><dd data-test="recipients">{{ stats.recipients_monthly_avg }}</dd></div>
      </dl>

      <h2>{{ t('showcase.transparency.decisionsTitle') }}</h2>
      <p v-if="!entries(stats.decisions).length">{{ t('showcase.transparency.decisionsNone') }}</p>
      <ul v-else class="sc-count-list">
        <li v-for="[code, n] in entries(stats.decisions)" :key="code" :data-test="`decision-${code}`">{{ reasonLabel(code) }}: <strong>{{ n }}</strong></li>
      </ul>

      <h2>{{ t('showcase.transparency.noticesTitle') }}</h2>
      <p v-if="!entries(stats.notices).length">{{ t('showcase.transparency.noticesNone') }}</p>
      <ul v-else class="sc-count-list">
        <li v-for="[code, n] in entries(stats.notices)" :key="code" :data-test="`notice-${code}`">{{ reasonLabel(code) }}: <strong>{{ n }}</strong></li>
      </ul>
      <p data-test="median">{{ stats.median_notice_hours === null || stats.median_notice_hours === undefined ? t('showcase.transparency.medianNone') : t('showcase.transparency.median', { n: stats.median_notice_hours }) }}</p>

      <h2>{{ t('showcase.transparency.complaintsTitle') }}</h2>
      <ul class="sc-count-list">
        <li v-for="key in ['open', 'upheld', 'reversed']" :key="key" :data-test="`complaint-${key}`">{{ t(`showcase.transparency.complaints.${key}`) }}: <strong>{{ stats.complaints?.[key] ?? 0 }}</strong></li>
      </ul>

      <h2>{{ t('showcase.transparency.automatedTitle') }}</h2>
      <p>{{ t('showcase.transparency.automatedText') }}</p>
      <ul class="sc-count-list">
        <li data-test="automated-screened">{{ t('showcase.transparency.automated.screened') }}: <strong>{{ stats.automated?.screened ?? 0 }}</strong></li>
        <li data-test="automated-held">{{ t('showcase.transparency.automated.heldThenApproved') }}: <strong>{{ stats.automated?.held_then_approved ?? 0 }}</strong></li>
        <li data-test="automated-clear">{{ t('showcase.transparency.automated.clearThenRejected') }}: <strong>{{ stats.automated?.clear_then_rejected ?? 0 }}</strong></li>
      </ul>

      <p>
        <router-link to="/recipes/rules">{{ t('showcase.transparency.rulesLink') }}</router-link>
        ·
        <router-link to="/recipes/report">{{ t('showcase.transparency.reportLink') }}</router-link>
      </p>
    </div>
  </main>
</template>
