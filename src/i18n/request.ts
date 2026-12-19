// Decides which language to show for each page request.
// Order: 1) the language the user picked (saved cookie),
//        2) the phone/browser language (Hindi if it prefers Hindi),
//        3) English.
import { cookies, headers } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import { defaultLocale, isLocale, LOCALE_COOKIE, type Locale } from "./config";

async function pickLocale(): Promise<Locale> {
  const saved = (await cookies()).get(LOCALE_COOKIE)?.value;
  if (isLocale(saved)) return saved;

  const accept = (await headers()).get("accept-language") ?? "";
  if (accept.toLowerCase().startsWith("hi")) return "hi";

  return defaultLocale;
}

export default getRequestConfig(async () => {
  const locale = await pickLocale();
  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
