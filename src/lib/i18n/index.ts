import { writable, derived } from 'svelte/store';
import fr from './fr.json';
import en from './en.json';

export type Lang = 'fr' | 'en';

const translations: Record<Lang, typeof fr> = { fr, en };

function getInitialLang(): Lang {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('lang');
    if (saved === 'fr' || saved === 'en') return saved;
  }
  return 'fr';
}

export const lang = writable<Lang>(getInitialLang());

lang.subscribe((value) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('lang', value);
    document.documentElement.lang = value;
  }
});

export const t = derived(lang, ($lang) => translations[$lang]);

export function toggleLang() {
  lang.update((l) => (l === 'fr' ? 'en' : 'fr'));
}
