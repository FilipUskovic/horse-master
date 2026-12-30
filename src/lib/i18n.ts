import { browser } from '$app/environment';
import { init, locale, register } from 'svelte-i18n';

const STORAGE_KEY = 'horse_master_locale';

register('hr', () => import('$lib/locales/hr.json'));
register('en', () => import('$lib/locales/en.json'));

function getInitialLocale(): 'hr' | 'en' {
	if (!browser) return 'hr';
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

const initialLocale = getInitialLocale();

init({
	fallbackLocale: 'hr',
	initialLocale
});

if (browser) {
	document.documentElement.lang = initialLocale;
}

export function setAppLocale(lang: 'hr' | 'en'): void {
	locale.set(lang);
	if (!browser) return;
	document.documentElement.lang = lang;
	try {
		localStorage.setItem(STORAGE_KEY, lang);
	} catch {
		// ignore storage errors in restricted contexts
	}
}
