import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { TRANSLATIONS } from '@/data/translations';
import type { Direction, Language, TranslationDictionary } from '@/types/language';
import { syncDocumentSeo } from '@/utils/seo';

const STORAGE_KEY = 'nova-digital-language';

interface LanguageContextValue {
  language: Language;
  direction: Direction;
  isRtl: boolean;
  t: TranslationDictionary;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  localizedPath: (path: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function detectInitialLanguage(pathname: string): Language {
  if (pathname.startsWith('/ar/') || pathname === '/ar') {
    return 'ar';
  }
  if (pathname.startsWith('/en/') || pathname === '/en') {
    return 'en';
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }
  return 'en';
}

function stripLanguagePrefix(pathname: string): string {
  const stripped = pathname.replace(/^\/(en|ar)(?=\/|$)/, '');
  return stripped === '' ? '/' : stripped;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [language, setLanguageState] = useState<Language>(() =>
    detectInitialLanguage(location.pathname)
  );

  // Keep state synced if the user directly visits /en or /ar URLs.
  useEffect(() => {
    if (location.pathname.startsWith('/ar/') || location.pathname === '/ar') {
      if (language !== 'ar') {
        setLanguageState('ar');
      }
    } else if (location.pathname.startsWith('/en/') || location.pathname === '/en') {
      if (language !== 'en') {
        setLanguageState('en');
      }
    }
  }, [location.pathname, language]);

  const direction: Direction = language === 'ar' ? 'rtl' : 'ltr';
  const isRtl = direction === 'rtl';
  const t = TRANSLATIONS[language];

  // Sync <html lang="" dir="">, SEO metadata, OpenGraph locale, hreflang, and storage.
  useEffect(() => {
    syncDocumentSeo({
      language,
      title: t.meta.title,
      description: t.meta.description,
      pathname: location.pathname,
    });
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors.
    }
  }, [language, t.meta.title, t.meta.description, location.pathname]);

  const setLanguage = useCallback(
    (nextLang: Language) => {
      if (nextLang === language) return;

      // Preserve current scroll position when switching languages on the same page.
      const scrollY = window.scrollY;
      setLanguageState(nextLang);

      // Update URL prefix only when already on a prefixed multilingual route.
      if (
        location.pathname === '/en' ||
        location.pathname.startsWith('/en/') ||
        location.pathname === '/ar' ||
        location.pathname.startsWith('/ar/')
      ) {
        const basePath = stripLanguagePrefix(location.pathname);
        const targetPath = `/${nextLang}${basePath === '/' ? '' : basePath}`;
        navigate(
          { pathname: targetPath, hash: location.hash, search: location.search },
          { replace: true, preventScrollReset: true }
        );
      }

      requestAnimationFrame(() => {
        window.scrollTo({ top: scrollY, behavior: 'auto' });
      });
    },
    [language, location.pathname, location.hash, location.search, navigate]
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  }, [language, setLanguage]);

  const localizedPath = useCallback(
    (path: string) => {
      const normalized = path.startsWith('/') ? path : `/${path}`;
      const isPrefixed =
        location.pathname === '/en' ||
        location.pathname.startsWith('/en/') ||
        location.pathname === '/ar' ||
        location.pathname.startsWith('/ar/');

      if (!isPrefixed) {
        return normalized;
      }
      return `/${language}${normalized === '/' ? '' : normalized}`;
    },
    [language, location.pathname]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      direction,
      isRtl,
      t,
      setLanguage,
      toggleLanguage,
      localizedPath,
    }),
    [language, direction, isRtl, t, setLanguage, toggleLanguage, localizedPath]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
