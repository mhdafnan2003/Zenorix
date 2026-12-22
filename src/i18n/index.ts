// English lives at "/", Arabic under "/ar". The language is fixed for the whole
// page load (the router uses "/ar" as its basename), so switching is a normal link.
import { ar } from "./ar"

export type Lang = "en" | "ar"

// (read through globalThis so the Vite config, which has no DOM, can import this too)
const pathname = (globalThis as { location?: { pathname: string } }).location?.pathname ?? "/"

export const lang: Lang = /^\/ar(\/|$)/.test(pathname) ? "ar" : "en"

export const isArabic = lang === "ar"

// Translates an English string; anything without a translation stays English.
export const t = (text: string, to: Lang = lang): string => (to === "ar" ? (ar[text] ?? text) : text)

// "/about" -> "/ar/about" for Arabic. For plain <a> links; router links get it from the basename.
export const localizePath = (path: string, to: Lang = lang): string => {
  if (to === "en") return path
  if (path === "/") return "/ar"
  return path.startsWith("/#") ? `/ar${path.slice(1)}` : `/ar${path}`
}

// "Outward" and "back" arrows point the other way in right-to-left text.
export const arrow = isArabic ? "↖" : "↗"

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString(isArabic ? "ar-u-nu-latn" : "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
