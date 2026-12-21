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
  <section class="delete-form" aria-labelledby="delete-form-title">
    <h2 id="delete-form-title">{{ s.title }}</h2>
    <p>{{ s.intro }}</p>
    <form novalidate @submit.prevent="submit">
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
    <p v-if="status === 'invalid'" id="delete-email-error" class="msg msg-error" role="alert">
      {{ s.invalid }}
    </p>
    <p v-else-if="status === 'error'" class="msg msg-error" role="alert">{{ s.error }}</p>
    <p v-else-if="status === 'success'" class="msg msg-success" role="status">{{ s.success }}</p>
  </section>
</template>

<style scoped>
.delete-form {
  margin: 0 0 2rem;
  padding: 1.25rem;
  border: 1px solid rgba(227, 132, 199, 0.5);
  border-radius: 0.75rem;
  background: rgba(227, 132, 199, 0.08);
}
.delete-form h2 {
  margin: 0 0 0.5rem;
  font-size: 1.25rem;
  font-weight: 600;
}
.delete-form p {
  margin: 0 0 1rem;
}
form {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: flex-end;
}
label {
  flex: 1 0 100%;
  font-weight: 500;
}
input {
  flex: 1 1 16rem;
  min-width: 0;
  padding: 0.6rem 0.75rem;
  border: 1px solid #6b7280;
  border-radius: 0.5rem;
  background: #fff;
  color: #111827;
}
input:focus-visible,
button:focus-visible {
  outline: 3px solid #9e6593;
  outline-offset: 2px;
}
button {
  padding: 0.6rem 1.1rem;
  border: 0;
  border-radius: 0.5rem;
  background: #7c4a72;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}
button:hover:not(:disabled) {
  background: #6a3d61;
}
button:disabled {
  opacity: 0.65;
  cursor: progress;
}
.msg {
  margin: 1rem 0 0;
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
}
.msg-success {
  background: #dcfce7;
  color: #14532d;
}
.msg-error {
  background: #fee2e2;
  color: #7f1d1d;
}
:global(.dark) .delete-form {
  background: rgba(227, 132, 199, 0.1);
}
:global(.dark) input {
  background: #111827;
  color: #f3f4f6;
  border-color: #9ca3af;
}
:global(.dark) .msg-success {
  background: #14532d;
  color: #dcfce7;
}
:global(.dark) .msg-error {
  background: #7f1d1d;
  color: #fee2e2;
}
</style>
