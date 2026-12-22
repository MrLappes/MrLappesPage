<script setup>
import { onMounted, ref, watch } from 'vue';
import QRCode from 'qrcode';

const props = defineProps({
  value: { type: String, required: true },
  label: { type: String, required: true }
});

const canvas = ref(null);
// A value that does not fit a code (QR codes hold a few kilobytes) shows as a plain link.
const failed = ref(false);

async function renderCode() {
  failed.value = false;
  if (!canvas.value) return;
  try {
    await QRCode.toCanvas(canvas.value, props.value, {
      width: 176,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: { dark: '#17221f', light: '#ffffff' }
    });
  } catch {
    failed.value = true;
  }
}

onMounted(renderCode);
watch(() => props.value, async () => {
  // The canvas is not in the DOM while the fallback shows; wait for it to come back.
  failed.value = false;
  await new Promise((resolve) => queueMicrotask(resolve));
  await renderCode();
});
</script>

<template>
  <a v-if="failed" :href="value" class="block max-w-44 break-all text-sm underline" :aria-label="label">{{ value.replace(/^https?:\/\//, '') }}</a>
  <canvas v-else ref="canvas" role="img" :aria-label="label" class="block h-44 w-44 rounded bg-white p-2" />
</template>
