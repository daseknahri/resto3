import { defineStore } from 'pinia';

export const useLocaleStore = defineStore('locale', {
    state: () => ({
        current: localStorage.getItem('resto_locale') || 'en',
    }),
    actions: {
        setLocale(newLocale) {
            this.current = newLocale;
            localStorage.setItem('resto_locale', newLocale);
            document.documentElement.lang = newLocale;
            document.documentElement.dir = newLocale === 'ar' ? 'rtl' : 'ltr';
        },
    },
});
