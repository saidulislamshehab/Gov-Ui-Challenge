"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import {
  formatDate,
  formatNumber,
  getPortalMeta,
  localizeDigits,
  translateContent,
  translateMessage,
  type Locale,
  type MessageKey,
  type MessageValues,
} from "@/lib/i18n";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey, values?: MessageValues) => string;
  content: (value: string) => string;
  number: (value: number) => string;
  digits: (value: string) => string;
  date: (value: string) => string;
  portalMeta: ReturnType<typeof getPortalMeta>;
}

const STORAGE_KEY = "gov-ui-language";
const LANGUAGE_CHANGE_EVENT = "gov-ui-language-change";

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getStoredLocale(): Locale {
  const storedLocale = window.localStorage.getItem(STORAGE_KEY);
  return storedLocale === "bn" ? "bn" : "en";
}

function subscribeToLocaleChanges(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(LANGUAGE_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, onChange);
  };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const locale = useSyncExternalStore<Locale>(
    subscribeToLocaleChanges,
    getStoredLocale,
    () => "en",
  );

  useEffect(() => {
    document.documentElement.lang = locale === "bn" ? "bn" : "en";
    document.documentElement.dataset.locale = locale;
  }, [locale, pathname]);

  const setLocale = useCallback((nextLocale: Locale) => {
    window.localStorage.setItem(STORAGE_KEY, nextLocale);
    window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      t: (key, values) => translateMessage(locale, key, values),
      content: (value) => translateContent(locale, value),
      number: (value) => formatNumber(locale, value),
      digits: (value) => localizeDigits(locale, value),
      date: (value) => formatDate(locale, value),
      portalMeta: getPortalMeta(locale),
    }),
    [locale, setLocale],
  );
  const pageTitle =
    locale === "bn"
      ? pathname === "/pages/photo-galleries"
        ? "ছবি গ্যালারি | বাংলাদেশ জাতীয় তথ্য বাতায়ন"
        : "হোম | বাংলাদেশ জাতীয় তথ্য বাতায়ন"
      : pathname === "/pages/photo-galleries"
        ? "Photo Gallery | Bangladesh National Portal"
        : "Home | Bangladesh National Portal";
  const pageDescription =
    locale === "bn"
      ? pathname === "/pages/photo-galleries"
        ? "বাংলাদেশ জাতীয় তথ্য বাতায়নের নির্ভরযোগ্য ছবির অ্যালবাম ও আলোকচিত্র দেখুন।"
        : "সরকারি সেবা, মন্ত্রণালয়, অধিদপ্তর, জরুরি নম্বর ও জনসেবামূলক তথ্যের নির্ভরযোগ্য ঠিকানা।"
      : pathname === "/pages/photo-galleries"
        ? "Photo Gallery — authentic photography albums from the Bangladesh National Portal."
        : "Bangladesh National Portal — official gateway to government services, ministries, directorates, districts, emergency numbers, and public resources.";

  return (
    <>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <LanguageContext.Provider value={value}>
        {children}
      </LanguageContext.Provider>
    </>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
