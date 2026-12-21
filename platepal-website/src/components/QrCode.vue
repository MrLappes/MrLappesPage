<script setup>
import { onMounted, ref, watch } from 'vue';
import QRCode from 'qrcode';

const props = defineProps({
  value: { type: String, required: true },
  label: { type: String, required: true }
});

const canvas = ref(null);

async function renderCode() {
  if (!canvas.value) return;
  await QRCode.toCanvas(canvas.value, props.value, {
    width: 176,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: { dark: '#17221f', light: '#ffffff' }
  });
}

onMounted(renderCode);
watch(() => props.value, renderCode);
</script>

<template>
  <canvas ref="canvas" role="img" :aria-label="label" class="block h-44 w-44 rounded bg-white p-2" />
</template>