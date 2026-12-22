<script setup>
import { useI18n } from 'vue-i18n';
import '../../assets/tracker-legal.css';

const { t } = useI18n();
</script>

<template>
  <main class="tl">
    <section class="tl-main">
      <h1>{{ t('showcase.comingSoon.title') }}</h1>
      <p>{{ t('showcase.comingSoon.text') }}</p>
    </section>
  </main>
</template>
