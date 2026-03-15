<template>
  <section class="space-y-12 px-4 py-8 md:space-y-16 md:py-12">

    <!-- Success banner -->
    <div v-if="leadSuccess" class="ui-panel flex items-center justify-between border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-emerald-100">
      <span>{{ t("home.leadSuccess") }}</span>
      <button class="text-sm underline" @click="dismiss">{{ t("home.dismiss") }}</button>
    </div>

    <!-- HERO -->
    <div class="ui-glass relative overflow-hidden">
      <div class="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"></div>
      <div class="pointer-events-none absolute -left-10 bottom-0 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl"></div>

      <div class="relative p-5 sm:p-8 md:p-12">
        <div class="mb-4 flex flex-wrap items-center gap-2">
          <span class="ui-chip w-fit">
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
            {{ t("home.heroBadge") }}
            <span class="text-emerald-300">{{ t("home.heroLive") }}</span>
          </span>
        </div>

        <div class="grid gap-10 lg:grid-cols-[1.1fr,1fr] lg:items-center">
          <div class="space-y-6">
            <h1 class="ui-display max-w-xl text-4xl text-white md:text-5xl lg:text-6xl">
              {{ t("home.heroTitle").split('—')[0] }} —
              <span class="text-[var(--color-secondary)]">{{ t("home.heroTitle").split('—')[1] }}</span>
            </h1>
            <p class="max-w-lg text-lg text-slate-300 leading-relaxed">
              {{ t("home.heroSubtitle") }}
            </p>

            <div class="flex flex-wrap gap-3 pt-1">
              <RouterLink to="/get-started" class="ui-btn-primary ui-touch-target text-base px-6">
                {{ t("home.getMyMenu") }}
              </RouterLink>
              <a href="https://nolasco.menu.kepoli.com" target="_blank" rel="noopener noreferrer" class="ui-btn-outline ui-touch-target text-base px-6">
                {{ t("home.viewLiveDemo") }} →
              </a>
            </div>

            <div class="grid grid-cols-3 gap-3 pt-2">
              <article class="rounded-2xl border border-slate-700/60 bg-slate-950/45 p-3 text-center">
                <p class="text-xs uppercase tracking-[0.18em] text-slate-500">{{ t("home.stats.launchTime") }}</p>
                <p class="mt-1 text-xl font-semibold text-white">{{ t("home.stats.launchTimeValue") }}</p>
              </article>
              <article class="rounded-2xl border border-slate-700/60 bg-slate-950/45 p-3 text-center">
                <p class="text-xs uppercase tracking-[0.18em] text-slate-500">{{ t("home.stats.interfaces") }}</p>
                <p class="mt-1 text-xl font-semibold text-white">{{ t("home.stats.interfacesValue") }}</p>
              </article>
              <article class="rounded-2xl border border-slate-700/60 bg-slate-950/45 p-3 text-center">
                <p class="text-xs uppercase tracking-[0.18em] text-slate-500">{{ t("home.stats.tierReady") }}</p>
                <p class="mt-1 text-xl font-semibold text-white">{{ t("home.stats.tierReadyValue") }}</p>
              </article>
            </div>
          </div>

          <div class="grid gap-3 self-start">
            <article class="ui-panel bg-slate-950/65 p-4 ui-surface-lift">
              <div class="flex items-center gap-3">
                <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400/15 text-lg">📲</div>
                <div>
                  <p class="text-sm font-semibold text-white">{{ t("home.interfaces.customerTitle") }}</p>
                  <p class="mt-0.5 text-xs text-slate-400">{{ t("home.interfaces.customerText") }}</p>
                </div>
              </div>
            </article>
            <article class="ui-panel bg-slate-950/65 p-4 ui-surface-lift">
              <div class="flex items-center gap-3">
                <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-green-400/15 text-lg">💬</div>
                <div>
                  <p class="text-sm font-semibold text-white">{{ t("home.interfaces.landingTitle") }}</p>
                  <p class="mt-0.5 text-xs text-slate-400">{{ t("home.interfaces.landingText") }}</p>
                </div>
              </div>
            </article>
            <article class="ui-panel bg-slate-950/65 p-4 ui-surface-lift">
              <div class="flex items-center gap-3">
                <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-400/15 text-lg">⚡</div>
                <div>
                  <p class="text-sm font-semibold text-white">{{ t("home.interfaces.ownerTitle") }}</p>
                  <p class="mt-0.5 text-xs text-slate-400">{{ t("home.interfaces.ownerText") }}</p>
                </div>
              </div>
            </article>
            <article class="ui-panel bg-slate-950/65 p-4 ui-surface-lift">
              <div class="flex items-center gap-3">
                <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-400/15 text-lg">🏪</div>
                <div>
                  <p class="text-sm font-semibold text-white">{{ t("home.phases.phase1Title") }}</p>
                  <p class="mt-0.5 text-xs text-slate-400">{{ t("home.phases.phase1Text") }}</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>

    <!-- PAIN / BENEFIT CARDS -->
    <section class="space-y-4">
      <div class="grid gap-4 sm:grid-cols-3">
        <article class="ui-panel p-5 space-y-3 ui-surface-lift">
          <div class="text-3xl">🖨️</div>
          <div>
            <p class="font-semibold text-white">{{ t("home.painCards.printing.title") }}</p>
            <p class="mt-1 text-sm text-slate-400">{{ t("home.painCards.printing.text") }}</p>
          </div>
        </article>
        <article class="ui-panel p-5 space-y-3 ui-surface-lift">
          <div class="text-3xl">💸</div>
          <div>
            <p class="font-semibold text-white">{{ t("home.painCards.commissions.title") }}</p>
            <p class="mt-1 text-sm text-slate-400">{{ t("home.painCards.commissions.text") }}</p>
          </div>
        </article>
        <article class="ui-panel p-5 space-y-3 ui-surface-lift">
          <div class="text-3xl">🌐</div>
          <div>
            <p class="font-semibold text-white">{{ t("home.painCards.onlinePresence.title") }}</p>
            <p class="mt-1 text-sm text-slate-400">{{ t("home.painCards.onlinePresence.text") }}</p>
          </div>
        </article>
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section class="ui-glass p-6 md:p-10 space-y-6">
      <div class="text-center space-y-1">
        <p class="ui-kicker">{{ t("home.howItWorks.title") }}</p>
        <h2 class="ui-display text-2xl font-semibold text-white md:text-3xl">{{ t("home.howItWorks.subtitle") }}</h2>
      </div>

      <div class="grid gap-4 sm:grid-cols-3">
        <article class="relative ui-panel bg-slate-950/50 p-5 space-y-2 text-center">
          <div class="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/20 text-[var(--color-secondary)] font-bold text-lg">1</div>
          <p class="font-semibold text-white">{{ t("home.howItWorks.step1.title") }}</p>
          <p class="text-sm text-slate-400">{{ t("home.howItWorks.step1.text") }}</p>
        </article>
        <article class="relative ui-panel bg-slate-950/50 p-5 space-y-2 text-center">
          <div class="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/20 text-[var(--color-secondary)] font-bold text-lg">2</div>
          <p class="font-semibold text-white">{{ t("home.howItWorks.step2.title") }}</p>
          <p class="text-sm text-slate-400">{{ t("home.howItWorks.step2.text") }}</p>
        </article>
        <article class="relative ui-panel bg-slate-950/50 p-5 space-y-2 text-center">
          <div class="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/20 text-[var(--color-secondary)] font-bold text-lg">3</div>
          <p class="font-semibold text-white">{{ t("home.howItWorks.step3.title") }}</p>
          <p class="text-sm text-slate-400">{{ t("home.howItWorks.step3.text") }}</p>
        </article>
      </div>

      <div class="text-center pt-2">
        <RouterLink to="/get-started" class="ui-btn-primary ui-touch-target px-8">
          {{ t("home.submitLead") }}
        </RouterLink>
      </div>
    </section>

    <!-- PLANS -->
    <section id="plans" class="space-y-5">
      <div class="space-y-1">
        <p class="ui-kicker">{{ t("home.plansTitle") }}</p>
        <h2 class="ui-display text-2xl font-semibold text-white md:text-3xl">{{ t("home.readyEyebrow") }}</h2>
        <p class="text-slate-400 text-sm">{{ t("home.readyText") }}</p>
      </div>

      <div class="grid gap-4 md:grid-cols-3">
        <article
          v-for="plan in plans"
          :key="plan.code"
          class="rounded-2xl border p-5 shadow-lg shadow-black/20 transition-all duration-300"
          :class="plan.recommended ? 'border-[var(--color-secondary)] bg-[var(--color-secondary)]/10' : 'border-slate-700/60 bg-slate-900/55'"
        >
          <div class="flex items-start justify-between">
            <div>
              <p class="ui-kicker">Plan</p>
              <p class="mt-1 text-xl font-semibold text-white">{{ plan.name }}</p>
            </div>
            <span
              class="rounded-full px-2 py-1 text-[11px] font-semibold"
              :class="plan.available ? 'bg-emerald-400/90 text-emerald-950' : 'bg-slate-700 text-slate-200'"
            >
              {{ plan.available ? 'Available now' : 'Coming soon' }}
            </span>
          </div>
          <p class="mt-2 text-sm text-slate-300">{{ plan.description }}</p>
          <p v-if="plan.price" class="mt-3 text-2xl font-bold text-white">
            {{ plan.price }} <span class="text-sm font-normal text-slate-400">{{ plan.period }}</span>
          </p>
          <ul class="mt-4 space-y-2 text-sm text-slate-300">
            <li v-for="line in plan.features" :key="line" class="flex items-start gap-2">
              <span class="mt-0.5 text-emerald-400 shrink-0">✓</span>
              {{ line }}
            </li>
          </ul>
          <RouterLink
            :to="{ name: 'lead', query: { plan: plan.code } }"
            class="mt-5 inline-flex w-full items-center justify-center rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ui-touch-target"
            :class="plan.recommended ? 'border-[var(--color-secondary)] bg-[var(--color-secondary)] text-slate-950' : 'border-slate-700 text-slate-100 hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)]'"
          >
            {{ plan.cta }}
          </RouterLink>
        </article>
      </div>
    </section>

    <!-- FAQ ACCORDION -->
    <section class="space-y-4">
      <div class="space-y-1">
        <h2 class="ui-display text-2xl font-semibold text-white md:text-3xl">{{ t("home.faqs.title") }}</h2>
      </div>

      <div class="space-y-2">
        <article
          v-for="(faq, i) in faqs"
          :key="i"
          class="ui-panel overflow-hidden"
        >
          <button
            class="flex w-full items-center justify-between p-4 text-left md:p-5 ui-touch-target"
            @click="toggleFaq(i)"
          >
            <span class="font-semibold text-white pr-4">{{ faq.q }}</span>
            <span
              class="shrink-0 text-[var(--color-secondary)] transition-transform duration-200"
              :class="openFaq === i ? 'rotate-45' : ''"
            >✕</span>
          </button>
          <div
            v-show="openFaq === i"
            class="px-4 pb-4 text-sm text-slate-300 leading-relaxed md:px-5 md:pb-5"
          >
            {{ faq.a }}
          </div>
        </article>
      </div>
    </section>

    <!-- BLOG PREVIEW -->
    <section class="space-y-4">
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <div class="space-y-1">
          <h2 class="ui-display text-2xl font-semibold text-white md:text-3xl">{{ t("home.blogPreview.title") }}</h2>
        </div>
        <RouterLink to="/blog" class="ui-btn-outline text-sm px-4 py-2 whitespace-nowrap">{{ t("landingLayout.blog") }} →</RouterLink>
      </div>

      <div class="grid gap-4 sm:grid-cols-3">
        <RouterLink
          v-for="post in blogPosts"
          :key="post.slug"
          :to="`/blog/${post.slug}`"
          class="ui-panel p-5 space-y-3 ui-surface-lift block"
        >
          <div class="text-2xl">{{ post.emoji }}</div>
          <div>
            <p class="ui-kicker">{{ post.category }}</p>
            <p class="mt-1 font-semibold text-white leading-snug">{{ post.title }}</p>
            <p class="mt-2 text-sm text-slate-400 line-clamp-3">{{ post.excerpt }}</p>
          </div>
          <p class="text-xs text-[var(--color-secondary)]">{{ t("home.blogPreview.readMore") }} →</p>
        </RouterLink>
      </div>
    </section>

    <!-- FINAL CTA -->
    <section class="ui-glass p-6 md:p-10">
      <div class="grid gap-6 md:grid-cols-[1.2fr,1fr] md:items-center">
        <div class="space-y-3">
          <p class="ui-kicker">{{ t("home.readyEyebrow") }}</p>
          <h3 class="ui-display text-3xl font-semibold text-white md:text-4xl">
            {{ t("home.readyTitle") }}
          </h3>
          <p class="text-slate-300">
            {{ t("home.readyText") }}
          </p>
        </div>
        <div class="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
          <RouterLink to="/get-started" class="ui-btn-primary ui-touch-target text-center">
            {{ t("home.submitLead") }}
          </RouterLink>
          <RouterLink to="/contact" class="ui-btn-outline ui-touch-target text-center">
            {{ t("home.talkSupport") }}
          </RouterLink>
        </div>
      </div>
    </section>

  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from '../composables/useI18n';

const route = useRoute();
const router = useRouter();
const { t } = useI18n();
const leadSuccess = ref(route.query.lead === 'success');
const openFaq = ref(null);

const toggleFaq = (i) => {
  openFaq.value = openFaq.value === i ? null : i;
};

const dismiss = () => {
  leadSuccess.value = false;
  const q = { ...route.query };
  delete q.lead;
  router.replace({ query: q });
};

const plans = computed(() => [
  {
    code: 'basic',
    name: t("home.plans.basic.name"),
    price: t("home.plans.basic.price"),
    period: t("home.plans.basic.period"),
    description: t("home.plans.basic.description"),
    features: [
      t("home.plans.basic.feature1"),
      t("home.plans.basic.feature2"),
      t("home.plans.basic.feature3"),
    ],
    available: true,
    recommended: true,
    cta: t("home.plans.basic.cta")
  },
  {
    code: 'growth',
    name: t("home.plans.growth.name"),
    price: null,
    description: t("home.plans.growth.description"),
    features: [
      t("home.plans.growth.feature1"),
      t("home.plans.growth.feature2"),
      t("home.plans.growth.feature3"),
    ],
    available: false,
    recommended: false,
    cta: t("home.plans.growth.cta")
  },
  {
    code: 'pro',
    name: t("home.plans.pro.name"),
    price: null,
    description: t("home.plans.pro.description"),
    features: [
      t("home.plans.pro.feature1"),
      t("home.plans.pro.feature2"),
      t("home.plans.pro.feature3"),
    ],
    available: false,
    recommended: false,
    cta: t("home.plans.pro.cta")
  },
]);

const faqs = computed(() => [
  {
    q: t("home.faqs.q1"),
    a: t("home.faqs.a1"),
  },
  {
    q: t("home.faqs.q2"),
    a: t("home.faqs.a2"),
  },
  {
    q: t("home.faqs.q3"),
    a: t("home.faqs.a3"),
  },
  {
    q: t("home.faqs.q4"),
    a: t("home.faqs.a4"),
  },
  {
    q: t("home.faqs.q5"),
    a: t("home.faqs.a5"),
  },
]);

const blogPosts = computed(() => [
  {
    slug: 'stop-paying-commissions',
    emoji: '💸',
    category: t("home.blogPreview.post1.category"),
    title: t("home.blogPreview.post1.title"),
    excerpt: t("home.blogPreview.post1.excerpt"),
  },
  {
    slug: 'qr-menu-increase-sales',
    emoji: '📲',
    category: t("home.blogPreview.post2.category"),
    title: t("home.blogPreview.post2.title"),
    excerpt: t("home.blogPreview.post2.excerpt"),
  },
  {
    slug: 'whatsapp-ordering-restaurants',
    emoji: '💬',
    category: t("home.blogPreview.post3.category"),
    title: t("home.blogPreview.post3.title"),
    excerpt: t("home.blogPreview.post3.excerpt"),
  },
]);
</script>
