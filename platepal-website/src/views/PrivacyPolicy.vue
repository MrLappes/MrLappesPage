<script setup>
import { onMounted } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const CONTACT_EMAIL = 'mike.busam@plate-pal.de';
const APP_POLICIES_BASE = 'https://plate-pal-dfecc.web.app';
const appLinks = [
  { key: 'privacy.apps.platepal', url: `${APP_POLICIES_BASE}/privacy` },
  { key: 'privacy.apps.tracker', url: `${APP_POLICIES_BASE}/tracker/privacy` },
  { key: 'privacy.apps.deleteAccount', url: `${APP_POLICIES_BASE}/delete-account` }
];
const websiteSections = ['hosting', 'storage', 'tools', 'email'];

// Animation for content
onMounted(() => {
  const elements = document.querySelectorAll('.animate-fade-in');
  elements.forEach((element, index) => {
    element.style.animationDelay = `${index * 0.1}s`;
  });
});
</script>

<template>
  <!-- Remove the solid background so the AnimatedBackground from App.vue shows through -->
  <div class="min-h-screen bg-transparent">
    <!-- Policy content with animations -->
    <div class="max-w-4xl mx-auto px-4 py-12">
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8 relative z-10 backdrop-blur-sm bg-opacity-90 dark:bg-opacity-90">
        <h1 class="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#e384c7] to-[#9e6593] animate-fade-in">
          {{ t('privacy.title') }}
        </h1>

        <p class="text-gray-600 dark:text-gray-300 mb-8 animate-fade-in">
          {{ t('privacy.intro') }}
        </p>

        <section class="mb-8 animate-fade-in">
          <h2 class="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
            {{ t('privacy.controller.title') }}
          </h2>
          <address class="not-italic text-gray-600 dark:text-gray-300">
            Mike Busam<br />
            Pater-Frey-Ring 75<br />
            86698 Oberndorf am Lech<br />
            {{ t('privacy.controller.country') }}<br />
            {{ t('privacy.controller.email') }}:
            <a :href="`mailto:${CONTACT_EMAIL}`" class="text-[#e384c7] hover:underline">{{ CONTACT_EMAIL }}</a>
          </address>
        </section>

        <section class="mb-8 animate-fade-in">
          <h2 class="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
            {{ t('privacy.apps.title') }}
          </h2>
          <p class="text-gray-600 dark:text-gray-300 mb-2">
            {{ t('privacy.apps.intro') }}
          </p>
          <ul class="list-disc pl-6 text-gray-600 dark:text-gray-300">
            <li v-for="link in appLinks" :key="link.key" class="mb-1">
              <a :href="link.url" target="_blank" rel="noopener noreferrer" class="text-[#e384c7] hover:underline">
                {{ t(link.key) }}
              </a>
            </li>
          </ul>
        </section>

        <section class="mb-8 animate-fade-in">
          <h2 class="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
            {{ t('privacy.website.title') }}
          </h2>
          <template v-for="section in websiteSections" :key="section">
            <h3 class="text-xl font-medium mb-2 text-gray-800 dark:text-gray-100">
              {{ t(`privacy.website.${section}.title`) }}
            </h3>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
              {{ t(`privacy.website.${section}.content`) }}
            </p>
          </template>
        </section>

        <section class="mb-8 animate-fade-in">
          <h2 class="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
            {{ t('privacy.rights.title') }}
          </h2>
          <i18n-t keypath="privacy.rights.content" tag="p" class="text-gray-600 dark:text-gray-300 mb-4">
            <template #email>
              <a :href="`mailto:${CONTACT_EMAIL}`" class="text-[#e384c7] hover:underline">{{ CONTACT_EMAIL }}</a>
            </template>
          </i18n-t>
          <i18n-t keypath="privacy.rights.complaint" tag="p" class="text-gray-600 dark:text-gray-300">
            <template #authority>
              <a href="https://www.lda.bayern.de" target="_blank" rel="noopener noreferrer" class="text-[#e384c7] hover:underline">{{ t('privacy.rights.authority') }}</a>
            </template>
          </i18n-t>
        </section>

        <p class="text-gray-500 dark:text-gray-400 italic mt-12 animate-fade-in">
          {{ t('privacy.effective') }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.6s ease-in-out forwards;
  opacity: 0;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
