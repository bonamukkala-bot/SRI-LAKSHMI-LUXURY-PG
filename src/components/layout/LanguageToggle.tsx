"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { languageNames, localPath } from "@/data/language";
import { useLanguage } from "../useLanguage";

const key = "sri-lakshmi-language";

export function LanguageToggle({ menu = false }: { menu?: boolean }) {
  const path = usePathname();
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (menu || path !== "/") return;
    try {
      if (localStorage.getItem(key) === "te") location.replace("/te/" + location.search + location.hash);
    } catch { /* The URL still works without storage. */ }
  }, [path, menu]);

  return (
    <nav aria-label={t("Language")} className="flex shrink-0 items-center justify-center text-sm font-semibold text-brand">
      {(["en", "te"] as const).map(code => (
        <a key={code} lang={code} hrefLang={code} href={localPath(path, code)}
          aria-current={code === lang ? "true" : undefined}
          className="inline-flex items-center justify-center px-1 aria-current:underline underline-offset-4 last:before:mr-2 last:before:h-4 last:before:border-l"
          onClick={event => {
            event.currentTarget.href = localPath(path, code) + location.search + location.hash;
            try { localStorage.setItem(key, code); } catch { /* Optional preference. */ }
          }}>
          {languageNames[code]}
        </a>
      ))}
    </nav>
  );
}
