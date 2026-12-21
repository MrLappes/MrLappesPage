<script setup>
import { onMounted, onUnmounted } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
let robots;

// The SPA fallback answers unknown paths with 200, so tell crawlers not to index them.
onMounted(() => {
  robots = document.createElement('meta');
  robots.name = 'robots';
  robots.content = 'noindex';
  document.head.appendChild(robots);
});
onUnmounted(() => robots?.remove());
</script>

<template>
  <div class="min-h-screen bg-transparent">
    <div class="mx-auto max-w-2xl px-4 py-24 text-center">
      <section class="relative z-10 rounded-lg bg-white/90 p-8 shadow-lg backdrop-blur-sm dark:bg-gray-800/90">
        <p class="mb-2 text-5xl font-bold text-[#e384c7]">404</p>
        <h1 class="mb-4 text-2xl font-bold text-gray-900 dark:text-white">{{ t('notFound.title') }}</h1>
        <p class="mb-6 text-gray-600 dark:text-gray-300">{{ t('notFound.text') }}</p>
        <router-link to="/" class="inline-block rounded-md bg-[#b7194b] px-4 py-2 font-semibold text-white hover:bg-[#98163f]">
          {{ t('notFound.home') }}
        </router-link>
      </section>
    </div>
  </div>
</template>
