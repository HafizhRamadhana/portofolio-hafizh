'use client';

import React, { createContext, useContext, useCallback, useSyncExternalStore } from 'react';
import { Language } from '@/data/portfolioData';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'id',
  setLang: () => {},
  toggleLang: () => {},
});

const LANG_EVENT = 'portfolio-lang-change';

function subscribeLang(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LANG_EVENT, callback);
  };
}

function getClientLang(): Language {
  const saved = window.localStorage.getItem('portfolio_lang');
  return saved === 'en' ? 'en' : 'id';
}

function getServerLang(): Language {
  return 'id';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribeLang, getClientLang, getServerLang);

  const handleSetLang = useCallback((newLang: Language) => {
    window.localStorage.setItem('portfolio_lang', newLang);
    window.dispatchEvent(new Event(LANG_EVENT));
  }, []);

  const toggleLang = useCallback(() => {
    const nextLang: Language = lang === 'id' ? 'en' : 'id';
    handleSetLang(nextLang);
  }, [lang, handleSetLang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang: handleSetLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
