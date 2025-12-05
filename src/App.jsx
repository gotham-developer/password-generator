import React, { useEffect, useState } from 'react';
import PasswordGeneratorCard from './components/PasswordGeneratorCard.jsx';

const THEME_PREFERENCE_KEY = 'pg-theme-preference';

function getInitialThemeMode() {
  if (typeof window === 'undefined') return 'system';

  const saved = window.localStorage.getItem(THEME_PREFERENCE_KEY);
  if (saved === 'light' || saved === 'dark' || saved === 'system') {
    return saved;
  }
  return 'system';
}

export default function App() {
  const [themeMode, setThemeMode] = useState(getInitialThemeMode);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const applyTheme = () => {
      let effectiveTheme = themeMode;

      if (themeMode === 'system') {
        const media = window.matchMedia('(prefers-color-scheme: dark)');
        effectiveTheme = media.matches ? 'dark' : 'light';
      }

      document.documentElement.setAttribute('data-theme', effectiveTheme);
    };

    applyTheme();

    if (themeMode === 'system') {
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => applyTheme();
      media.addEventListener('change', handleChange);
      return () => media.removeEventListener('change', handleChange);
    }
  }, [themeMode]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(THEME_PREFERENCE_KEY, themeMode);
  }, [themeMode]);

  return (
    <div className='app-root d-flex align-items-center justify-content-center min-vh-100'>
      <PasswordGeneratorCard themeMode={themeMode} onChangeThemeMode={setThemeMode} />
    </div>
  );
}
