import { useState, useEffect } from 'react';

function readStoredTheme(): string | null {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null;
  }
}

function writeStoredTheme(value: 'dark' | 'light'): void {
  try {
    localStorage.setItem('theme', value);
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function useTheme() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const stored = readStoredTheme();
    if (stored) return stored === 'dark';
    return typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false;
  });

  useEffect(() => {
    const root = document.documentElement;
    const themeColor = isDark ? '#0A0A0C' : '#FAF9F6';

    if (isDark) {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
      writeStoredTheme('dark');
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
      writeStoredTheme('light');
    }

    const metaThemeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', themeColor);
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return { isDark, toggleTheme };
}
