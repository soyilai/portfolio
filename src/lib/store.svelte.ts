import { writable } from 'svelte/store';
import { browser } from '$app/environment';

function createThemeStore() {
  const stored = browser ? localStorage.getItem('theme') : null;
  const prefersDark = browser ? window.matchMedia('(prefers-color-scheme: dark)').matches : false;
  const initial = stored ?? (prefersDark ? 'dark' : 'light');

  const { subscribe, set, update } = writable<string>(initial);

  return {
    subscribe,
    set: (value: string) => {
      set(value);
      if (browser) {
        localStorage.setItem('theme', value);
        document.documentElement.classList.toggle('dark', value === 'dark');
      }
    },
    toggle: () => {
      update((v) => {
        const next = v === 'dark' ? 'light' : 'dark';
        if (browser) {
          localStorage.setItem('theme', next);
          document.documentElement.classList.toggle('dark', next === 'dark');
        }
        return next;
      });
    },
  };
}

export const theme = createThemeStore();
