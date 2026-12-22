<script setup>
import { useI18n } from 'vue-i18n'
import QrCode from '../QrCode.vue'
import TesterSteps from './TesterSteps.vue'
import { isTesting } from '../../config/appLinks.js'

// Shown where the app cannot be opened directly: a QR code for the phone and the way to get the app.
defineProps({
  app: { type: String, required: true },
  qrValue: { type: String, required: true },
  primaryUrl: { type: String, required: true },
  primaryLabel: { type: String, required: true },
})
defineEmits(['close'])
const { t } = useI18n()
</script>

<template>
  <section class="sc-panel sc-card" data-test="panel" :aria-label="t(app === 'tracker' ? 'showcase.tester.appTracker' : 'showcase.tester.appPlatePal')">
    <p>{{ t('showcase.actions.scan') }}</p>
    <QrCode :value="qrValue" :label="t('showcase.actions.qrLabel')" />
    <p>
      <a class="sc-button" :href="primaryUrl" data-test="primary" target="_blank" rel="noopener noreferrer">{{ primaryLabel }}</a>
    </p>
    <template v-if="isTesting(app)">
      <p class="sc-tester-note">{{ t('showcase.actions.getApp') }}</p>
      <TesterSteps :app="app" />
    </template>
    <button type="button" class="sc-link-button" @click="$emit('close')">{{ t('showcase.actions.close') }}</button>
  </section>
</template>
