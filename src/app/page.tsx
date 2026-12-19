// Welcome page. All words come from messages/en.json and messages/hi.json.
// The "Get started" button is a placeholder; phone login comes in Step 5.
import { getTranslations } from "next-intl/server";
import LanguageSwitch from "@/components/LanguageSwitch";

// Drawn fresh for each visit, because the words depend on the chosen language.
export const instant = false;

export default async function Home() {
  const t = await getTranslations("Home");

  return (
    <>
      {/* Language switch at the top right */}
      <header className="flex justify-end px-4 pt-4">
        <LanguageSwitch />
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
        <div className="w-full max-w-sm">
          {/* App name (a placeholder until the final name is chosen) */}
          <h1 className="text-4xl font-bold text-brand">{t("appName")}</h1>

          <p className="mt-4 text-lg leading-relaxed text-stone-700">{t("tagline")}</p>

          {/* Big, easy-to-tap button. It does nothing yet. */}
          <button
            type="button"
            disabled
            className="mt-10 h-14 w-full rounded-2xl bg-brand text-lg font-semibold text-white opacity-60"
          >
            {t("getStarted")}
          </button>

          <p className="mt-6 text-sm text-stone-500">{t("testLabel")}</p>
        </div>
      </main>
    </>
  );
}
