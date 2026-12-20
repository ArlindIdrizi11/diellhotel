import type { Lang } from "./content";

export const origin = "https://diellhotel.com";
export const paths: Record<Lang, string> = { en: "/", sq: "/sq", it: "/it" };
export const locales = Object.keys(paths) as Lang[];
export const pageUrl = (lang: Lang) => origin + paths[lang];
export const alternates = {
  ...Object.fromEntries(locales.map((lang) => [lang, pageUrl(lang)])),
  "x-default": pageUrl("en"),
};
