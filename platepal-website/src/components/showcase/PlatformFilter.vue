<script setup>
import { useI18n } from 'vue-i18n'

const model = defineModel({ type: String, default: 'all' })
const { t } = useI18n()
const options = ['all', 'tracker', 'platepal']
</script>

<template>
  <div class="sc-filter" role="group" :aria-label="t('showcase.filter.platform')" data-test="filter-platform">
    <button
      v-for="option in options"
      :key="option"
      type="button"
      :data-value="option"
      :aria-pressed="model === option ? 'true' : 'false'"
      @click="model = option"
    >{{ t(`showcase.filter.${option}`) }}</button>
  </div>
</template>
