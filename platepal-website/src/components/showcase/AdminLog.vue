<script setup>
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { call } from '../../showcase/adminSession.js'

// The decision log, newest first. "Open" loads a post's detail so a rejected or
// removed one can be restored.
const emit = defineEmits(['open'])
const { t } = useI18n()
const events = ref([])
const cursor = ref(null)
const state = ref('loading') // loading | ok | error

async function load(more = false) {
  state.value = 'loading'
  try {
    const query = more && cursor.value ? `?cursor=${encodeURIComponent(cursor.value)}` : ''
    const page = await call('GET', `/admin/log${query}`)
    events.value = more ? [...events.value, ...(page.events || [])] : page.events || []
    cursor.value = page.next_cursor || null
    state.value = 'ok'
  } catch {
    state.value = 'error'
  }
}
onMounted(() => load())
defineExpose({ load })
</script>

<template>
  <section data-test="log">
    <p v-if="state === 'error'" class="sc-field-error" role="alert">
      {{ t('showcase.admin.loadError') }} <button type="button" class="sc-link-button" @click="load()">{{ t('showcase.admin.retry') }}</button>
    </p>
    <p v-else-if="state === 'loading' && !events.length" class="sc-hint">{{ t('showcase.admin.loading') }}</p>
    <p v-else-if="!events.length" class="sc-hint">{{ t('showcase.admin.log.empty') }}</p>
    <ul class="sc-admin-log">
      <li v-for="event in events" :key="event.id" class="sc-mono" data-test="event">
        {{ event.created_at }} · {{ event.actor }} · {{ event.action }}<template v-if="event.reason_code"> · {{ event.reason_code }}</template><template v-if="event.scope"> · {{ event.scope }}</template><template v-if="event.note"> · {{ event.note }}</template>
        <template v-if="event.post_id"> · {{ event.post_id }}
          <button type="button" class="sc-link-button" data-test="open" @click="emit('open', event.post_id)">{{ t('showcase.admin.log.open') }}</button>
        </template>
      </li>
    </ul>
    <button v-if="cursor" type="button" class="sc-button sc-button-quiet" data-test="more" :disabled="state === 'loading'" @click="load(true)">{{ t('showcase.admin.log.more') }}</button>
  </section>
</template>
