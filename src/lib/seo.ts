// Single source of truth for per-page SEO. Used at runtime (useSeo) and at
// build time (vite.config.ts writes a static HTML file + sitemap per route).
import { servicePages } from "../components/pages/servicePageData"
import { faqCategories } from "../utils/fackData/faqData"
import { blogPosts } from "../utils/fackData/blogData"
import { servicePagesAr } from "../i18n/servicePageData.ar"
import { faqCategoriesAr } from "../i18n/faqData.ar"
import { blogPostsAr } from "../i18n/blogData.ar"
import { localizePath, t, type Lang } from "../i18n"

export const SITE_URL = "https://www.zenorix.in"
export const SITE_NAME = "Zenorix"
export const DEFAULT_IMAGE = `${SITE_URL}/images/og-zenorix.jpg`
const ORG_ID = `${SITE_URL}/#organization`

export type RouteSeo = {
  lang: Lang
  // path without the language prefix, shared by both versions of a page
  basePath: string
  path: string
  title: string
  description: string
  h1: string
  intro: string
  image?: string
  changefreq: "weekly" | "monthly"
  priority: number
  jsonLd: Record<string, unknown>[]
}

const keralaCities = [
  "Kozhikode", "Kochi", "Thiruvananthapuram", "Thrissur", "Kannur",
  "Malappuram", "Kollam", "Palakkad", "Kottayam", "Alappuzha", "Kasaragod", "Wayanad",
]

const organization = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: SITE_NAME,
  alternateName: "Zenorix Group",
  description:
    "Website development, e-commerce, custom software and mobile app development company in Kozhikode (Calicut), Kerala.",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/logo1.png`,
  image: DEFAULT_IMAGE,
  telephone: "+91-6282878105",
  email: "zenorix.digitals@gmail.com",
  foundingDate: "2022",
  address: {
    "@type": "PostalAddress",
    streetAddress: "First Floor, Space11, Koodathai",
    addressLocality: "Kozhikode",
    addressRegion: "Kerala",
    postalCode: "673573",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "State", name: "Kerala" },
    { "@type": "Country", name: "India" },
    ...keralaCities.map((name) => ({ "@type": "City", name })),
  ],
  knowsAbout: [
    "Website development", "E-commerce development", "Custom software development",
    "Mobile app development", "UI/UX design", "Branding", "Search engine optimization",
  ],
  contactPoint: [
    { "@type": "ContactPoint", telephone: "+91-6282878105", contactType: "sales", areaServed: "IN", availableLanguage: ["English", "Malayalam"] },
    { "@type": "ContactPoint", telephone: "+91-7012977575", contactType: "customer service", areaServed: "IN", availableLanguage: ["English", "Malayalam"] },
  ],
  sameAs: [
    "https://www.instagram.com/zenorix.in",
    "https://www.facebook.com/profile.php?id=61578273194668",
    "https://www.linkedin.com/company/zenorixgroup/",
    "https://x.com/zenorix_group",
  ],
}

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  publisher: { "@id": ORG_ID },
  inLanguage: ["en-IN", "ar"],
}

const breadcrumbs = (lang: Lang, items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: t("Home", lang), path: localizePath("/", lang) }, ...items].map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
})

const faqPage = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
})

const buildRoutes = (lang: Lang): RouteSeo[] => {
  const ar = lang === "ar"
  const pages: Omit<RouteSeo, "lang" | "basePath">[] = [
  {
    path: "/",
    h1: t("Digital Solutions. Built for Growth.", lang),
    intro:
      t("Zenorix is a digital solutions company in Kozhikode (Calicut), Kerala, helping startups and growing businesses with website development, e-commerce, custom software and mobile app development.", lang),
    title: t("Zenorix | Website & App Development Company in Kerala", lang),
    description:
      t("Zenorix is a website, e-commerce, custom software and mobile app development company in Kozhikode (Calicut), Kerala, building fast, SEO-ready digital products.", lang),
    changefreq: "weekly",
    priority: 1,
    jsonLd: [
      organization,
      website,
      faqPage((ar ? faqCategoriesAr : faqCategories).flatMap((c) => c.items.map((i) => ({ question: i.question, answer: i.ans })))),
    ],
  },
  {
    path: "/about",
    h1: t("About Us", lang),
    intro:
      t("Zenorix is a Kozhikode-based team of web designers and developers building websites, software and mobile apps for businesses across Kerala since 2022.", lang),
    title: t("About Zenorix | Web & Software Developers in Kozhikode, Kerala", lang),
    description:
      t("Meet Zenorix, a Kozhikode-based team of web designers and developers building websites, software and mobile apps for businesses across Kerala since 2022.", lang),
    changefreq: "monthly",
    priority: 0.7,
    jsonLd: [
      { "@context": "https://schema.org", "@type": "AboutPage", url: `${SITE_URL}${localizePath("/about", lang)}`, about: { "@id": ORG_ID } },
      breadcrumbs(lang, [{ name: t("About", lang), path: localizePath("/about", lang) }]),
    ],
  },
  {
    path: "/contact",
    h1: t("Great ideas start with a conversation.", lang),
    intro:
      t("Tell us what you are building. Call +91 62828 78105 or visit Zenorix at First Floor, Space11, Koodathai, Kozhikode (Calicut), Kerala 673573.", lang),
    title: t("Contact Zenorix | Website Developers in Calicut, Kerala", lang),
    description:
      t("Talk to Zenorix about your website, e-commerce store, software or mobile app. Call +91 62828 78105 or visit us at Koodathai, Kozhikode (Calicut), Kerala.", lang),
    changefreq: "monthly",
    priority: 0.7,
    jsonLd: [
      { "@context": "https://schema.org", "@type": "ContactPage", url: `${SITE_URL}${localizePath("/contact", lang)}`, about: { "@id": ORG_ID } },
      breadcrumbs(lang, [{ name: t("Contact", lang), path: localizePath("/contact", lang) }]),
    ],
  },
  {
    path: "/privacy-policy",
    h1: t("Privacy Policy", lang),
    intro:
      t("How Zenorix collects, uses, shares and protects your personal information, and the rights you have over your data.", lang),
    title: t("Privacy Policy | Zenorix", lang),
    description:
      t("Read how Zenorix collects, uses and protects your personal data, including cookies and analytics, and how to exercise your rights.", lang),
    changefreq: "monthly",
    priority: 0.3,
    jsonLd: [breadcrumbs(lang, [{ name: t("Privacy Policy", lang), path: localizePath("/privacy-policy", lang) }])],
  },
  {
    path: "/blog",
    h1: t("Insights on websites, apps & growth", lang),
    intro:
      t("Practical guides from the Zenorix team on website development, e-commerce, software and mobile apps for businesses in Kerala.", lang),
    title: t("Blog | Website & App Development Guides for Kerala | Zenorix", lang),
    description:
      t("Practical guides on website cost, choosing a developer, e-commerce and mobile apps for businesses in Kerala, from the Zenorix team in Kozhikode.", lang),
    changefreq: "weekly",
    priority: 0.6,
    jsonLd: [breadcrumbs(lang, [{ name: t("Blog", lang), path: localizePath("/blog", lang) }])],
  },
  ...(ar ? blogPostsAr : blogPosts).map((post) => {
    const path = `/blog/${post.slug}`
    return {
      path,
      h1: post.title,
      intro: post.description,
      title: `${post.title} | Zenorix`,
      description: post.description,
      changefreq: "monthly" as const,
      priority: 0.6,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.datePublished,
          dateModified: post.datePublished,
          author: { "@type": "Organization", name: post.author, url: `${SITE_URL}/` },
          publisher: { "@id": ORG_ID },
          mainEntityOfPage: `${SITE_URL}${localizePath(path, lang)}`,
          image: DEFAULT_IMAGE,
          inLanguage: ar ? "ar" : "en-IN",
        },
        breadcrumbs(lang, [{ name: t("Blog", lang), path: localizePath("/blog", lang) }, { name: post.title, path: localizePath(path, lang) }]),
      ],
    }
  }),
  ...(ar ? servicePagesAr : servicePages).map((page) => {
    const path = `/services/${page.slug}`
    return {
      path,
      title: page.metaTitle,
      description: page.metaDescription,
      h1: page.heroTitle,
      intro: page.heroSubtitle,
      changefreq: "monthly" as const,
      priority: 0.9,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: page.heroTitle,
          serviceType: page.heroTitle,
          description: page.metaDescription,
          url: `${SITE_URL}${localizePath(path, lang)}`,
          provider: { "@id": ORG_ID },
          areaServed: [{ "@type": "State", name: "Kerala" }, { "@type": "Country", name: "India" }],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: page.heroTitle,
            itemListElement: page.subServices.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.title, description: s.description },
            })),
          },
        },
        faqPage(page.faqs),
        breadcrumbs(lang, [{ name: page.heroTitle, path: localizePath(path, lang) }]),
      ],
    }
  }),
]

  return pages.map((page) => ({
    ...page,
    lang,
    basePath: page.path,
    path: localizePath(page.path, lang),
  }))
}

export const routes: RouteSeo[] = [...buildRoutes("en"), ...buildRoutes("ar")]

// hrefs are unprefixed: router links add "/ar" through the basename
export const getServiceLinks = (lang: Lang) =>
  (lang === "ar" ? servicePagesAr : servicePages).map((p) => ({ href: `/services/${p.slug}`, label: p.heroTitle }))

export const getRouteSeo = (path: string) => routes.find((r) => r.path === path)
