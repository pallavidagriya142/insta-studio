// Two big buttons: "English" and "हिंदी". The current language is highlighted.
// It is a plain form, so it works even if the page's scripts haven't loaded yet.
import { getLocale, getTranslations } from "next-intl/server";
import { setLanguage } from "@/i18n/actions";
import type { Locale } from "@/i18n/config";

// Each language is always written in its own script, whatever language is active.
const options: { locale: Locale; label: string }[] = [
  { locale: "en", label: "English" },
  { locale: "hi", label: "हिंदी" },
];

export default async function LanguageSwitch() {
  const current = await getLocale();
  const t = await getTranslations("LanguageSwitch");

  return (
    <form action={setLanguage} aria-label={t("label")} className="flex gap-2">
      {options.map(({ locale, label }) => {
        const active = locale === current;
        return (
          <button
            key={locale}
            type="submit"
            name="locale"
            value={locale}
            lang={locale}
            aria-pressed={active}
            className={
              "h-11 min-w-20 rounded-full px-4 text-base font-semibold border-2 " +
              (active
                ? "bg-brand border-brand text-white"
                : "bg-white border-stone-300 text-stone-700")
            }
          >
            {label}
          </button>
        );
      })}
    </form>
  );
}
