"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import en from '@/locales/en.json';
import fr from '@/locales/fr.json';

type Language = 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const translations = { en, fr };

// Helper to get nested keys
const getNestedValue = (obj: any, key: string): string => {
  return key.split('.').reduce((acc, part) => acc && acc[part], obj);
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('en');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const storedLanguage = localStorage.getItem('langzona-lang') as Language;
    const browserLanguage = navigator.language.split('-')[0] as Language;
    
    if (storedLanguage && ['en', 'fr'].includes(storedLanguage)) {
      setLanguageState(storedLanguage);
    } else if (['en', 'fr'].includes(browserLanguage)) {
      setLanguageState(browserLanguage);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (isMounted) {
      localStorage.setItem('langzona-lang', lang);
    }
  };

  const t = useCallback((key: string): string => {
    if (!isMounted) return ''; // Avoid returning keys during SSR/initial hydration mismatch
    const translation = getNestedValue(translations[language], key);
    return translation || key;
  }, [language, isMounted]);

  const value = { language, setLanguage, t };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
