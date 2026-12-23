"use client";

import { usePathname } from "next/navigation";
import { languageOf, translator } from "@/data/language";

export function useLanguage() {
  const lang = languageOf(usePathname());
  return { lang, t: translator(lang) };
}
