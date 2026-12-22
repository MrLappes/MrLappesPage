<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { testerSteps } from '../../config/appLinks.js'

const props = defineProps({ app: { type: String, required: true } })
const { t } = useI18n()
const steps = computed(() => testerSteps(props.app))
</script>

<template>
  <ol v-if="steps.length" class="sc-steps">
    <li v-for="step in steps" :key="step.id">
      <a :href="step.url" target="_blank" rel="noopener noreferrer">{{ t(`showcase.tester.steps.${step.id}.title`) }}</a>
      <span class="sc-steps-hint">{{ t(`showcase.tester.steps.${step.id}.hint`) }}</span>
    </li>
  </ol>
</template>
