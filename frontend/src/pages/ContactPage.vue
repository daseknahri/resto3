<template>
  <section class="max-w-3xl mx-auto space-y-5 px-4 py-8 md:py-12 text-slate-200">
    <header class="ui-glass p-6 md:p-8 space-y-3 ui-fade-up">
      <p class="ui-kicker">{{ t("contactPage.kicker") }}</p>
      <h1 class="ui-display text-3xl font-semibold text-white md:text-4xl">{{ t("contactPage.title") }}</h1>
      <p class="text-slate-300 leading-relaxed">
        {{ t("contactPage.description") }}
      </p>
    </header>

    <div class="grid gap-3 sm:grid-cols-3">
      <a
        href="https://wa.me/212618201196"
        target="_blank"
        rel="noopener noreferrer"
        class="ui-panel p-5 space-y-2 transition hover:border-[var(--color-secondary)]/70 block ui-surface-lift"
      >
        <div class="text-2xl">💬</div>
        <p class="ui-kicker">{{ t("contactPage.whatsapp") }}</p>
        <p class="mt-1 text-sm font-semibold text-slate-100">+212 6 18 20 11 96</p>
      </a>
      <a
        href="mailto:contact@kepoli.com"
        class="ui-panel p-5 space-y-2 transition hover:border-[var(--color-secondary)]/70 block ui-surface-lift"
      >
        <div class="text-2xl">✉️</div>
        <p class="ui-kicker">Email</p>
        <p class="mt-1 text-sm font-semibold text-slate-100">{{ contactEmail }}</p>
      </a>
      <article class="ui-panel p-5 space-y-2">
        <div class="text-2xl">🕐</div>
        <p class="ui-kicker">{{ t("contactPage.hours") }}</p>
        <p class="mt-1 text-sm font-semibold text-slate-100">{{ t("contactPage.hoursValue") }}</p>
      </article>
    </div>

    <article class="ui-panel p-5 space-y-3">
      <p class="font-semibold text-white">{{ t("contactPage.readyCTA") }}</p>
      <RouterLink to="/get-started" class="ui-btn-primary ui-touch-target inline-flex mt-2">
        {{ t("home.submitLead") }} — $100/year
      </RouterLink>
    </article>
  </section>
</template>

<script setup>
import { useI18n } from '../composables/useI18n';
const { t } = useI18n();
const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'support@kepoli.com';
</script>
