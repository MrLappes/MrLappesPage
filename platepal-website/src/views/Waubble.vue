<script setup>
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const view = ref('compact');
const copied = ref(false);
const checksum = 'c7d20e10d32591fb289037ea5f14d231de9f1694e983b4c3cb33a41705825cd5';

const previewSrc = computed(() =>
  view.value === 'compact'
    ? '/waubble-assets/waubble-compact.webp'
    : '/waubble-assets/waubble-extended.webp'
);

const features = ['dog', 'layers', 'wobble', 'controls'];
const installSteps = ['step1', 'step2', 'step3'];

const copyChecksum = async () => {
  try {
    await navigator.clipboard.writeText(checksum);
    copied.value = true;
    setTimeout(() => { copied.value = false; }, 1800);
  } catch (e) {
    // Clipboard unavailable — select the text instead.
    const el = document.getElementById('waubble-checksum');
    if (el) {
      const range = document.createRange();
      range.selectNodeContents(el);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
  }
};
</script>

<template>
  <div class="waubble-page mx-auto max-w-5xl overflow-hidden px-4 py-6 text-[#3d2118] sm:px-8 sm:py-8 md:px-10 md:py-12">
    <!-- Hero -->
    <section class="relative">
      <div class="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#ffb07a]/40 blur-3xl"></div>
      <div class="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#fff7e3]/60 blur-3xl"></div>

      <div class="relative grid items-center gap-8 md:grid-cols-[260px_1fr] md:gap-10">
        <div class="mx-auto min-w-0 w-full max-w-[260px]">
          <div class="waubble-card rotate-[-1.5deg] rounded-[30px] p-3 transition-transform duration-500 hover:rotate-0">
            <img
              src="/waubble-assets/waubble-dog.webp"
              alt="Luna, my husky"
              width="378"
              height="400"
              class="aspect-[378/400] w-full rounded-[22px] object-cover shadow-inner"
            />
          </div>
          <p class="font-cexsons mt-3 text-center text-sm tracking-widest text-[#7a4b35]">
            {{ t('waubble.dogCaption') }}
          </p>
        </div>

        <div class="min-w-0 text-center md:text-left">
          <p class="font-cexsons mb-2 inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-white/70 bg-[#fff5df]/70 px-3 py-1.5 text-[10px] leading-tight tracking-[0.1em] text-[#8a4b2e] shadow-sm sm:px-4 sm:text-xs sm:tracking-[0.16em]">
            <span class="inline-block h-2 w-2 shrink-0 rounded-full bg-[#e27143]"></span>
            {{ t('waubble.eyebrow') }}
          </p>
          <h1 class="font-cexsons waubble-wordmark text-[clamp(3rem,14vw,7.2rem)] leading-[0.95] tracking-wide text-[#3b1f15]">
            Waubble
          </h1>
          <p class="font-cexsons mt-3 text-xl leading-snug text-[#4d2a1b] sm:text-2xl">
            {{ t('waubble.subtitle') }}
          </p>
          <p class="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#5b3828] sm:text-base md:mx-0">
            {{ t('waubble.description') }}
          </p>
          <p class="font-cexsons mt-3 text-xs tracking-[0.12em] text-[#7a4b35] sm:text-sm">
            {{ t('waubble.lunaNote') }}
          </p>
          <p class="font-cexsons mt-1 text-xs tracking-[0.12em] text-[#7a4b35] sm:text-sm">
            {{ t('waubble.inspiredBy') }}
          </p>

          <div class="mt-6 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
            <a
              href="/downloads/Waubble.vst3"
              download="Waubble.vst3"
              class="waubble-btn-primary font-cexsons inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-[0.72rem] tracking-[0.06em] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:w-auto sm:px-7 sm:py-3.5 sm:text-base sm:tracking-[0.08em]"
            >
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 19.5h16" />
              </svg>
              <span class="whitespace-nowrap">{{ t('waubble.download') }}</span>
            </a>
            <a
              href="#waubble-preview"
              class="font-cexsons inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#7b4128]/25 bg-[#fff5df]/60 px-4 py-3 text-[0.72rem] tracking-[0.06em] text-[#5b2d1b] transition-all duration-300 hover:border-[#e27143]/60 hover:bg-[#fff5df] sm:w-auto sm:px-7 sm:py-3.5 sm:text-base sm:tracking-[0.08em]"
            >
              <span class="whitespace-nowrap">{{ t('waubble.previewButton') }}</span>
            </a>
          </div>

          <div class="mt-5 flex flex-wrap justify-center gap-2 text-xs font-medium text-[#6b3d2a] md:justify-start">
            <span class="rounded-full border border-[#7b4128]/15 bg-[#fff5df]/70 px-3 py-1.5">VST3</span>
            <span class="rounded-full border border-[#7b4128]/15 bg-[#fff5df]/70 px-3 py-1.5">Windows x64</span>
            <span class="rounded-full border border-[#7b4128]/15 bg-[#fff5df]/70 px-3 py-1.5">3.7.0</span>
            <span class="rounded-full border border-[#7b4128]/15 bg-[#fff5df]/70 px-3 py-1.5">2.8 MB</span>
            <span class="rounded-full border border-[#e27143]/25 bg-[#e27143]/10 px-3 py-1.5 text-[#b34a22]">{{ t('waubble.freeBadge') }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Preview -->
    <section id="waubble-preview" class="mt-14 scroll-mt-24">
      <div class="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 class="font-cexsons text-3xl tracking-wide text-[#3b1f15] sm:text-4xl">{{ t('waubble.previewTitle') }}</h2>
          <p class="mt-1 text-sm text-[#5b3828] sm:text-base">{{ t('waubble.previewSubtitle') }}</p>
        </div>
        <div class="inline-flex self-start rounded-full border border-[#7b4128]/15 bg-[#fff5df]/70 p-1 shadow-sm sm:self-auto">
          <button
            type="button"
            @click="view = 'compact'"
            class="font-cexsons rounded-full px-4 py-1.5 text-sm tracking-wider transition-colors duration-200"
            :class="view === 'compact' ? 'bg-[#e27143] text-white shadow' : 'text-[#6b3d2a] hover:bg-white/60'"
          >
            {{ t('waubble.compact') }}
          </button>
          <button
            type="button"
            @click="view = 'extended'"
            class="font-cexsons rounded-full px-4 py-1.5 text-sm tracking-wider transition-colors duration-200"
            :class="view === 'extended' ? 'bg-[#e27143] text-white shadow' : 'text-[#6b3d2a] hover:bg-white/60'"
          >
            {{ t('waubble.extended') }}
          </button>
        </div>
      </div>

      <div class="waubble-card rounded-[24px] p-2 sm:rounded-[28px] sm:p-4">
        <img
          :src="previewSrc"
          :alt="view === 'compact' ? t('waubble.altCompact') : t('waubble.altExtended')"
          width="1358"
          height="1210"
          class="w-full rounded-[20px] shadow-md"
          loading="eager"
        />
      </div>
    </section>

    <!-- Audio + download -->
    <section class="mt-12 grid gap-6 lg:grid-cols-2">
      <div class="waubble-card flex flex-col justify-between rounded-[24px] p-5 sm:rounded-[28px] sm:p-7">
        <div>
          <h2 class="font-cexsons text-2xl tracking-wide text-[#3b1f15] sm:text-3xl">{{ t('waubble.audioTitle') }}</h2>
          <p class="mt-2 text-sm leading-relaxed text-[#5b3828] sm:text-base">{{ t('waubble.audioSubtitle') }}</p>
        </div>

        <div class="mt-6 overflow-hidden rounded-2xl bg-[#3b2016] p-4 shadow-inner">
          <svg viewBox="0 0 600 110" class="mb-3 h-20 w-full" preserveAspectRatio="none" aria-hidden="true">
            <polyline
              points="8,55 60,55 80,42 110,55 160,55 185,32 215,55 270,55 292,65 320,55 380,55 405,24 436,55 495,55 518,48 545,55 592,55"
              fill="none"
              stroke="#ffe8c7"
              stroke-width="2"
              opacity="0.28"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M8 85 C 40 85, 52 34, 84 34 S 122 92, 158 80 S 205 22, 246 36 S 292 96, 334 76 S 382 18, 424 36 S 472 94, 514 72 S 558 38, 592 54"
              fill="none"
              stroke="#ff8b53"
              stroke-width="4"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <audio
            controls
            preload="metadata"
            class="w-full"
            :aria-label="t('waubble.audioTitle')"
            src="/waubble-assets/waubble-demo.mp3"
          ></audio>
        </div>
        <p class="font-cexsons mt-3 text-xs tracking-widest text-[#7a4b35]">
          {{ t('waubble.audioFootnote') }}
        </p>
      </div>

      <div class="waubble-card flex flex-col rounded-[24px] p-5 sm:rounded-[28px] sm:p-7">
        <h2 class="font-cexsons text-2xl tracking-wide text-[#3b1f15] sm:text-3xl">{{ t('waubble.downloadTitle') }}</h2>
        <p class="mt-2 text-sm leading-relaxed text-[#5b3828] sm:text-base">{{ t('waubble.downloadText') }}</p>

        <dl class="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
          <div>
            <dt class="font-cexsons text-[0.68rem] tracking-widest text-[#8a5a43]">{{ t('waubble.specVersion') }}</dt>
            <dd class="font-semibold text-[#3b1f15]">3.7.0</dd>
          </div>
          <div>
            <dt class="font-cexsons text-[0.68rem] tracking-widest text-[#8a5a43]">{{ t('waubble.specFormat') }}</dt>
            <dd class="font-semibold text-[#3b1f15]">VST3 · 64-bit</dd>
          </div>
          <div>
            <dt class="font-cexsons text-[0.68rem] tracking-widest text-[#8a5a43]">{{ t('waubble.specPlatform') }}</dt>
            <dd class="font-semibold text-[#3b1f15]">Windows x86_64</dd>
          </div>
          <div>
            <dt class="font-cexsons text-[0.68rem] tracking-widest text-[#8a5a43]">{{ t('waubble.specSize') }}</dt>
            <dd class="font-semibold text-[#3b1f15]">2,808,320 bytes</dd>
          </div>
        </dl>

        <div class="mt-5">
          <p class="font-cexsons mb-1.5 text-[0.68rem] tracking-widest text-[#8a5a43]">{{ t('waubble.checksumLabel') }}</p>
          <div class="flex flex-col gap-2 rounded-xl border border-[#7b4128]/15 bg-[#fffaf0]/80 p-3 sm:flex-row sm:items-start">
            <code id="waubble-checksum" class="waubble-mono min-w-0 flex-1 break-all text-[11px] leading-relaxed text-[#4d2a1b]">{{ checksum }}</code>
            <button
              type="button"
              @click="copyChecksum"
              class="font-cexsons shrink-0 self-start rounded-lg border border-[#7b4128]/20 bg-white/70 px-2.5 py-1 text-[11px] tracking-wider text-[#5b2d1b] transition-colors hover:bg-white"
            >
              {{ copied ? t('waubble.copied') : t('waubble.copyChecksum') }}
            </button>
          </div>
        </div>

        <a
          href="/downloads/Waubble.vst3"
          download="Waubble.vst3"
          class="waubble-btn-primary font-cexsons mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-[0.72rem] tracking-[0.06em] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:w-auto sm:px-6 sm:text-base sm:tracking-[0.08em]"
        >
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 19.5h16" />
          </svg>
          <span class="whitespace-nowrap">{{ t('waubble.download') }}</span>
        </a>
        <p class="mt-3 text-xs leading-relaxed text-[#7a4b35]">{{ t('waubble.downloadNote') }}</p>
        <p class="mt-2 text-xs leading-relaxed text-[#7a4b35]">{{ t('waubble.mobileNote') }}</p>
      </div>
    </section>

    <!-- Features -->
    <section class="mt-12">
      <h2 class="font-cexsons mb-5 text-3xl tracking-wide text-[#3b1f15] sm:text-4xl">{{ t('waubble.featuresTitle') }}</h2>
      <div class="grid gap-4 sm:grid-cols-2">
        <article
          v-for="(feature, index) in features"
          :key="feature"
          class="waubble-card rounded-[24px] p-5 sm:p-6"
        >
          <div class="mb-3 flex items-center gap-3">
            <span class="knob-icon" aria-hidden="true"></span>
            <h3 class="font-cexsons text-lg tracking-wide text-[#3b1f15]">{{ t(`waubble.features.${feature}.title`) }}</h3>
            <span class="waubble-mono ml-auto text-[11px] text-[#a36f54]">0{{ index + 1 }}</span>
          </div>
          <p class="text-sm leading-relaxed text-[#5b3828]">{{ t(`waubble.features.${feature}.text`) }}</p>
        </article>
      </div>
    </section>

    <!-- Install -->
    <section class="mt-12">
      <div class="waubble-card rounded-[24px] p-5 sm:rounded-[28px] sm:p-7">
        <h2 class="font-cexsons text-2xl tracking-wide text-[#3b1f15] sm:text-3xl">{{ t('waubble.installTitle') }}</h2>
        <ol class="mt-4 space-y-3">
          <li v-for="(step, index) in installSteps" :key="step" class="flex items-start gap-3">
            <span class="font-cexsons flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e27143] text-sm text-white shadow">
              {{ index + 1 }}
            </span>
            <p class="waubble-wrap pt-0.5 text-sm leading-relaxed text-[#4d2a1b] sm:text-base">{{ t(`waubble.installSteps.${step}`) }}</p>
          </li>
        </ol>
        <p class="mt-4 rounded-xl bg-[#fffaf0]/70 px-4 py-3 text-xs leading-relaxed text-[#7a4b35] sm:text-sm">
          {{ t('waubble.installNote') }}
        </p>
      </div>
    </section>

    <p class="mt-8 text-center text-xs leading-relaxed text-[#7a4b35] sm:text-sm">
      {{ t('waubble.footerNote') }}
    </p>
    <p class="mt-2 text-center text-[11px] leading-relaxed text-[#7a4b35]">
      {{ t('waubble.trademark') }}
    </p>
  </div>
</template>

<style scoped>
.waubble-page {
  background:
    radial-gradient(circle at 10% 6%, rgba(255, 249, 233, 0.8), transparent 34%),
    radial-gradient(circle at 90% 18%, rgba(255, 176, 122, 0.55), transparent 42%),
    linear-gradient(140deg, #f6bd8a 0%, #fbd6ab 48%, #fde8c9 100%);
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 2rem;
  box-shadow: 0 28px 64px -28px rgba(97, 48, 24, 0.55);
}

.waubble-card {
  background: linear-gradient(180deg, rgba(255, 249, 232, 0.94), rgba(255, 237, 207, 0.9));
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow:
    0 18px 42px -26px rgba(91, 43, 21, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
}

.waubble-wordmark {
  text-shadow: 0 3px 0 rgba(255, 255, 255, 0.55);
}

.waubble-btn-primary {
  background: linear-gradient(180deg, #ee8354 0%, #e27143 55%, #d35e33 100%);
  color: #fff8ef;
  border: 1px solid rgba(255, 255, 255, 0.35);
  text-shadow: 0 1px 0 rgba(120, 45, 18, 0.25);
}

.waubble-btn-primary:hover {
  background: linear-gradient(180deg, #f08b5c 0%, #e57a4c 55%, #d6653a 100%);
}

.waubble-mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace;
}

.waubble-wrap {
  overflow-wrap: anywhere;
  word-break: break-word;
}

.knob-icon {
  position: relative;
  display: inline-block;
  width: 1.65rem;
  height: 1.65rem;
  flex-shrink: 0;
  border-radius: 9999px;
  background: conic-gradient(from 210deg, #e27143 0deg 115deg, #f4d6bd 115deg 360deg);
  box-shadow: 0 2px 5px rgba(91, 43, 21, 0.25);
}

.knob-icon::after {
  content: '';
  position: absolute;
  inset: 0.28rem;
  border-radius: 9999px;
  background: #3b2016;
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.25);
}

.knob-icon::before {
  content: '';
  position: absolute;
  z-index: 1;
  left: 50%;
  top: 0.42rem;
  width: 2px;
  height: 0.36rem;
  border-radius: 9999px;
  background: #fff4e4;
  transform: translateX(-50%) rotate(18deg);
  transform-origin: 50% 0.4rem;
}
</style>
