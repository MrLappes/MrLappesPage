<script setup>
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const email = 'mike.busam@plate-pal.de';
</script>

<template>
  <div class="min-h-screen bg-transparent">
    <div class="mx-auto max-w-4xl px-4 py-12">
      <section class="relative z-10 rounded-lg bg-white/90 p-6 shadow-lg backdrop-blur-sm dark:bg-gray-800/90 md:p-8">
        <h1 class="mb-6 text-3xl font-bold text-gray-900 dark:text-white">{{ t('impressum.title') }}</h1>
        <h2 class="mb-3 text-xl font-semibold text-gray-800 dark:text-gray-100">{{ t('impressum.provider') }}</h2>
        <address class="not-italic leading-7 text-gray-600 dark:text-gray-300">
          Mike Busam<br />
          Pater-Frey-Ring 75<br />
          86698 Oberndorf am Lech<br />
          {{ t('impressum.country') }}<br />
          {{ t('impressum.email') }}:
          <a :href="`mailto:${email}`" class="text-[#e384c7] hover:underline">{{ email }}</a>
        </address>

        <h2 class="mb-3 mt-8 text-xl font-semibold text-gray-800 dark:text-gray-100">{{ t('impressum.responsible') }}</h2>
        <p class="leading-7 text-gray-600 dark:text-gray-300">Mike Busam, {{ t('impressum.sameAddress') }}</p>

        <h2 class="mb-3 mt-8 text-xl font-semibold text-gray-800 dark:text-gray-100">{{ t('impressum.disputeTitle') }}</h2>
        <p class="leading-7 text-gray-600 dark:text-gray-300">{{ t('impressum.dispute') }}</p>
      </section>
    </div>
  </div>
</template>