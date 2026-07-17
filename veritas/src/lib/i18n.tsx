"use client";

import { createContext, useContext, useState, useMemo, ReactNode } from "react";
import { Language } from "./types";

const dict = {
  en: {
    appName: "Veritas",
    tagline: "News, verified and unbiased — in your language.",
    feed: "Feed",
    settings: "Settings",
    signIn: "Sign in",
    signUp: "Create account",
    feedback: "Feedback",
    breaking: "Breaking",
    veracity: "Veracity",
    bias: "Bias",
    publisher: "Publisher",
    compare: "Compare coverage",
    readOriginal: "Read original at publisher",
    filters: "Filters",
    category: "Category",
    allCategories: "All categories",
    searchPlaceholder: "Search summaries…",
    subscribeDigest: "Get the daily digest",
    email: "Email",
    whatsapp: "WhatsApp number",
    language: "Language",
    save: "Save",
    feedbackPrompt: "Tell us what's working and what isn't.",
    feedbackName: "Name (optional)",
    feedbackMessage: "Your feedback",
    submit: "Submit",
    thankYou: "Thanks — your feedback was received.",
    noArticles: "No articles yet. Once ingestion runs, verified summaries appear here.",
    credibility: "Publisher credibility",
    loginPrompt: "Sign in to manage your digest preferences.",
    password: "Password",
    continueGuest: "Continue as guest",
  },
  te: {
    appName: "వెరిటాస్",
    tagline: "వార్తలు, ధృవీకరించబడినవి మరియు నిష్పక్షపాతమైనవి — మీ భాషలో.",
    feed: "ఫీడ్",
    settings: "సెట్టింగ్‌లు",
    signIn: "సైన్ ఇన్",
    signUp: "ఖాతా సృష్టించండి",
    feedback: "అభిప్రాయం",
    breaking: "బ్రేకింగ్",
    veracity: "నిజాయితీ",
    bias: "పక్షపాతం",
    publisher: "ప్రచురణకర్త",
    compare: "కవరేజీని పోల్చండి",
    readOriginal: "ప్రచురణకర్త వద్ద అసలు చదవండి",
    filters: "ఫిల్టర్‌లు",
    category: "వర్గం",
    allCategories: "అన్ని వర్గాలు",
    searchPlaceholder: "సారాంశాలను శోధించండి…",
    subscribeDigest: "రోజువారీ డైజెస్ట్ పొందండి",
    email: "ఇమెయిల్",
    whatsapp: "వాట్సాప్ నంబర్",
    language: "భాష",
    save: "సేవ్ చేయండి",
    feedbackPrompt: "ఏది పనిచేస్తుందో, ఏది పనిచేయడం లేదో మాకు చెప్పండి.",
    feedbackName: "పేరు (ఐచ్ఛికం)",
    feedbackMessage: "మీ అభిప్రాయం",
    submit: "సమర్పించండి",
    thankYou: "ధన్యవాదాలు — మీ అభిప్రాయం అందింది.",
    noArticles: "ఇంకా వార్తలు లేవు. ఇన్జెషన్ నడిచిన తర్వాత, ధృవీకరించిన సారాంశాలు ఇక్కడ కనిపిస్తాయి.",
    credibility: "ప్రచురణకర్త విశ్వసనీయత",
    loginPrompt: "మీ డైజెస్ట్ ప్రాధాన్యతలను నిర్వహించడానికి సైన్ ఇన్ చేయండి.",
    password: "పాస్‌వర్డ్",
    continueGuest: "అతిథిగా కొనసాగించండి",
  },
} as const;

type DictKey = keyof typeof dict.en;

interface I18nContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: DictKey) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("en");
  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      setLang,
      t: (key: DictKey) => dict[lang][key] ?? dict.en[key],
    }),
    [lang],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
