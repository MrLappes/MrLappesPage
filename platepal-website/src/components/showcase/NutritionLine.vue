<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({ post: { type: Object, required: true } })
const { t } = useI18n()

// The recipe nutrition is for the whole recipe; the card shows one serving.
const kcal = computed(() => {
  const total = props.post.nutrition?.calories
  const servings = props.post.servings
  if (!Number.isFinite(total) || !Number.isFinite(servings) || servings <= 0) return null
  return Math.round(total / servings)
})
</script>

<template>
  <p class="sc-mono sc-nutrition" data-test="nutrition">
    {{ kcal === null ? t('showcase.card.noValues') : t('showcase.card.perServing', { kcal }) }}
  </p>
</template>
