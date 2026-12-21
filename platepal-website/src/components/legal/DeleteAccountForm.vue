<script setup>
import { ref, computed } from 'vue';
import { useLegalLang, legalStrings } from '../../composables/useLegalLang.js';

const ENDPOINT = 'https://tracker.plate-pal.de/v1/auth/delete-request';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const { legalLang } = useLegalLang();
const s = computed(() => legalStrings[legalLang.value].form);

const email = ref('');
const sending = ref(false);
const status = ref('idle'); // idle | invalid | success | error

async function submit() {
  if (sending.value) return;
  const value = email.value.trim();
  if (value.length > 254 || !EMAIL_PATTERN.test(value)) {
    status.value = 'invalid';
    return;
  }
  sending.value = true;
  status.value = 'idle';
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      mode: 'cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: value }),
      signal: controller.signal
    });
    clearTimeout(timer);
    // The server answers every well-formed request identically, so any
    // non-network outcome below 500 shows the same neutral message.
    status.value = response.status >= 500 || response.status === 429 ? 'error' : 'success';
  } catch {
    status.value = 'error';
  } finally {
    sending.value = false;
  }
}
</script>

<template>
  <div class="tl-form">
    <h3 id="delete-form-title">{{ s.title }}</h3>
    <p class="tl-form-intro">{{ s.intro }}</p>
    <form novalidate aria-labelledby="delete-form-title" @submit.prevent="submit">
      <label for="delete-email">{{ s.email }}</label>
      <input
        id="delete-email"
        v-model="email"
        type="email"
        name="email"
        autocomplete="email"
        inputmode="email"
        maxlength="254"
        required
        :aria-invalid="status === 'invalid'"
        :aria-describedby="status === 'invalid' ? 'delete-email-error' : undefined"
      />
      <button type="submit" :disabled="sending">
        {{ sending ? s.sending : s.submit }}
      </button>
    </form>
    <p v-if="status === 'invalid'" id="delete-email-error" class="tl-msg is-error" role="alert">
      {{ s.invalid }}
    </p>
    <p v-else-if="status === 'error'" class="tl-msg is-error" role="alert">{{ s.error }}</p>
    <p v-else-if="status === 'success'" class="tl-msg is-success" role="status">{{ s.success }}</p>
  </div>
</template>
