import { browser } from '$app/environment';
import { init, locale, register } from 'svelte-i18n';

const STORAGE_KEY = 'horse_master_locale';

register('hr', () => import('$lib/locales/hr.json'));
register('en', () => import('$lib/locales/en.json'));

/** Language the visitor picked earlier. Apply it after hydration: the server always renders Croatian. */
export function getSavedLocale(): 'hr' | 'en' {
	try {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved === 'en' || saved === 'hr') {
			return saved;
		}
	} catch {
		// ignore storage errors in restricted contexts
	}
	return 'hr';
}

init({
	fallbackLocale: 'hr',
	initialLocale: 'hr'
});

export function setAppLocale(lang: 'hr' | 'en'): void {
	locale.set(lang);
	if (!browser) return;
	try {
		localStorage.setItem(STORAGE_KEY, lang);
	} catch {
		// ignore storage errors in restricted contexts
	}
}
