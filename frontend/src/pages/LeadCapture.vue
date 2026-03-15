<template>
  <section class="space-y-8 px-4 py-8 md:py-12">
    <header class="space-y-2 ui-fade-up">
      <p class="ui-kicker">{{ t("customerLeadPage.kicker") }}</p>
      <h1 class="ui-page-title ui-display">{{ t("customerLeadPage.helpTitle") }}</h1>
      <p class="max-w-xl text-slate-400">
        {{ t("customerLeadPage.helpText") }}
      </p>
    </header>

    <div class="grid gap-6 lg:grid-cols-[1.2fr,1fr]">
      <!-- FORM -->
      <form @submit.prevent="submit" class="ui-glass p-5 md:p-7 space-y-5">
        <div class="grid gap-4 sm:grid-cols-2">
          <label class="space-y-1.5 text-sm text-slate-200">
            {{ t("customerLeadPage.restaurantName") }}
            <input
              v-model.trim="form.name"
              class="ui-input mt-1"
              :class="errors.name ? 'border-red-400' : ''"
              :placeholder="t('customerLeadPage.restaurantNamePlaceholder')"
              required
              autocomplete="name"
              @input="clearError('name')"
            />
            <p v-if="errors.name" class="text-xs text-red-300">{{ errors.name }}</p>
          </label>

          <label class="space-y-1.5 text-sm text-slate-200">
            Email address
            <input
              v-model.trim="form.email"
              type="email"
              class="ui-input mt-1"
              :class="errors.email ? 'border-red-400' : ''"
              placeholder="you@restaurant.com"
              autocomplete="email"
              inputmode="email"
              @input="clearError('email')"
            />
            <p v-if="errors.email" class="text-xs text-red-300">{{ errors.email }}</p>
          </label>

          <label class="space-y-1.5 text-sm text-slate-200">
            {{ t("customerLeadPage.whatsapp") }}
            <input
              v-model.trim="form.phone"
              class="ui-input mt-1"
              :class="errors.phone ? 'border-red-400' : ''"
              placeholder="+212 6..."
              autocomplete="tel"
              inputmode="tel"
              @input="clearError('phone')"
            />
            <p v-if="errors.phone" class="text-xs text-red-300">{{ errors.phone }}</p>
          </label>

          <label class="space-y-1.5 text-sm text-slate-200">
            Which plan are you interested in?
            <select
              v-model="form.plan_code"
              class="ui-input mt-1"
              :class="errors.plan_code ? 'border-red-400' : ''"
              @change="clearError('plan_code')"
            >
              <option value="basic">Basic — $100/year (available now)</option>
              <option value="growth">Growth — coming soon (join waitlist)</option>
              <option value="pro">Pro — coming soon (join waitlist)</option>
            </select>
            <p v-if="errors.plan_code" class="text-xs text-red-300">{{ errors.plan_code }}</p>
          </label>
        </div>

        <label class="space-y-1.5 text-sm text-slate-200 block">
          {{ t("customerLeadPage.message") }}
          <textarea
            v-model.trim="form.notes"
            rows="3"
            class="ui-textarea mt-1"
            :class="errors.notes ? 'border-red-400' : ''"
            :placeholder="t('customerLeadPage.messagePlaceholder')"
            @input="clearError('notes')"
          ></textarea>
          <p v-if="errors.notes" class="text-xs text-red-300">{{ errors.notes }}</p>
        </label>

        <!-- honeypot -->
        <input v-model="form.hp" type="text" class="hidden" autocomplete="off" tabindex="-1" aria-hidden="true" />

        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p class="text-xs text-slate-500">{{ t("customerLeadPage.leadSuccessCta") }}</p>
          <span v-if="lead.success" class="text-sm text-emerald-400">✓ {{ t("customerLeadPage.sent") }}!</span>
          <span v-else-if="lead.error" class="text-sm text-red-400">{{ lead.error }}</span>
        </div>

        <button type="submit" :disabled="lead.submitting" class="ui-btn-primary ui-touch-target w-full disabled:opacity-60">
          {{ lead.submitting ? t("customerLeadPage.sending") : lead.success ? '✓ ' + t("customerLeadPage.sent") : t("customerLeadPage.contactMe") }}
        </button>

        <p class="text-center text-xs text-slate-500">No payment required now. We confirm everything by phone first.</p>
      </form>

      <!-- SIDEBAR -->
      <aside class="space-y-4">
        <article class="ui-panel p-5 space-y-4">
          <p class="font-semibold text-white">{{ t("customerLeadPage.whatNext") }}</p>
          <ol class="space-y-3">
            <li v-for="(step, i) in steps" :key="i" class="flex items-start gap-3 text-sm">
              <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-400/20 text-xs font-bold text-[var(--color-secondary)]">{{ i + 1 }}</span>
              <span class="text-slate-300 leading-snug">
                <span class="block font-semibold mb-0.5 text-white">{{ step.title }}</span>
                {{ step.desc }}
              </span>
            </li>
          </ol>
        </article>

        <article class="ui-panel p-5 space-y-3">
          <p class="font-semibold text-white">Plan overview</p>
          <div class="space-y-2 text-sm">
            <div class="rounded-xl border border-[var(--color-secondary)]/40 bg-[var(--color-secondary)]/8 p-3">
              <p class="font-semibold text-[var(--color-secondary)]">Basic — $100/year</p>
              <p class="mt-0.5 text-slate-300">QR menu, WhatsApp ordering, and full owner dashboard. Available now.</p>
            </div>
            <div class="rounded-xl border border-slate-700/60 bg-slate-950/40 p-3">
              <p class="font-semibold text-slate-300">Growth — coming soon</p>
              <p class="mt-0.5 text-slate-400">In-platform order management and kitchen operations.</p>
            </div>
            <div class="rounded-xl border border-slate-700/60 bg-slate-950/40 p-3">
              <p class="font-semibold text-slate-300">Pro — coming soon</p>
              <p class="mt-0.5 text-slate-400">Analytics, advanced integrations, and premium capabilities.</p>
            </div>
          </div>
        </article>

        <article class="ui-panel p-5">
          <p class="text-sm font-semibold text-white">{{ t("customerLeadPage.quickContact") }}</p>
          <p class="mt-1 text-sm text-slate-400">{{ t("customerLeadPage.contactText") }}</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <a href="https://wa.me/212618201196" target="_blank" rel="noopener noreferrer" class="ui-btn-outline text-xs px-3 py-2">
              💬 {{ t("customerLeadPage.whatsappNow") }}
            </a>
            <a href="mailto:contact@kepoli.com" class="ui-btn-outline text-xs px-3 py-2">
              ✉️ {{ t("contactPage.title") }}
            </a>
          </div>
        </article>
      </aside>
    </div>
  </section>
</template>

<script setup>
import { onMounted, reactive, watch, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useLeadStore } from '../stores/lead';
import { useI18n } from '../composables/useI18n';

const lead = useLeadStore();
const route = useRoute();
const { t } = useI18n();

const form = reactive({
  name: '',
  email: '',
  phone: '',
  plan_code: 'basic',
  notes: '',
  hp: '',
});

const errors = reactive({
  name: '',
  email: '',
  phone: '',
  plan_code: '',
  notes: '',
});

const steps = computed(() => [
  { title: t("customerLeadPage.nextStep1"), desc: t("customerLeadPage.nextStep1Text") },
  { title: t("customerLeadPage.nextStep2"), desc: t("customerLeadPage.nextStep2Text") },
  { title: t("customerLeadPage.nextStep3"), desc: t("customerLeadPage.nextStep3Text") },
]);

const applyPlanFromQuery = () => {
  const requested = String(route.query.plan || '').toLowerCase();
  if (requested === 'starter') { form.plan_code = 'basic'; return; }
  if (['basic', 'growth', 'pro'].includes(requested)) form.plan_code = requested;
};

const clearError = (field) => { if (errors[field]) errors[field] = ''; };

const validate = () => {
  Object.keys(errors).forEach((k) => { errors[k] = ''; });
  let valid = true;
  if (!form.name || form.name.length < 2) { errors.name = t("customerLeadPage.nameError"); valid = false; }
  if (!form.email && !form.phone) {
    errors.email = t("customerLeadPage.contactRequired");
    errors.phone = t("customerLeadPage.contactRequired");
    valid = false;
  }
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { errors.email = t("customerLeadPage.invalidEmail"); valid = false; }
  if (!['basic', 'growth', 'pro'].includes(form.plan_code)) { errors.plan_code = 'Please select a plan.'; valid = false; }
  return valid;
};

const submit = async () => {
  if (!validate()) return;
  await lead.submitLead({ ...form, source: 'landing' });
};

onMounted(applyPlanFromQuery);
watch(() => route.query.plan, applyPlanFromQuery);
</script>
