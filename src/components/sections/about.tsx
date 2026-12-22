import { arrow, isArabic, localizePath, t } from "@/i18n"
import { useRef } from "react"
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion"

const englishHeadlineLines = [
  "Zenorix is a digital solutions company",
  "helping startups and growing businesses",
  "build a strong digital presence. We develop",
  "high-performing websites, custom software,",
  "and mobile applications, combining creative",
  "design with modern technology to deliver",
  "practical, scalable solutions. Our goal is",
  "simple: help businesses grow through technology.",
]

const arabicHeadlineLines = [
  "Zenorix شركة حلول رقمية تساعد",
  "الشركات الناشئة والأعمال النامية",
  "على بناء حضور رقمي قوي. نطوّر",
  "مواقع عالية الأداء وبرمجيات مخصصة",
  "وتطبيقات جوال، ونجمع بين التصميم",
  "الإبداعي والتقنية الحديثة لنقدم",
  "حلولًا عملية قابلة للتوسع. هدفنا",
  "بسيط: مساعدة الأعمال على النمو بالتقنية.",
]

const aboutHeadlineLines = isArabic ? arabicHeadlineLines : englishHeadlineLines
// the fill sweeps in the reading direction
const hiddenClip = isArabic ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)"

const AboutHeadlineLine = ({
  children,
  index,
  progress,
  reduceMotion,
}: {
  children: string
  index: number
  progress: MotionValue<number>
  reduceMotion: boolean | null
}) => {
  const lineCount = aboutHeadlineLines.length
  const lineReveal = useTransform(
    progress,
    [index / lineCount, (index + 1) / lineCount],
    [hiddenClip, "inset(0 0% 0 0%)"],
  )

  return (
    <span className="zenorix-about__headline-line">
      <span>{children}</span>
      {/* fill text comes from data-text via CSS so the copy isn't duplicated for crawlers */}
      <motion.span
        className="zenorix-about__headline-line-fill"
        data-text={children}
        aria-hidden="true"
        style={{ clipPath: reduceMotion ? "inset(0 0% 0 0%)" : lineReveal }}
      />
    </span>
  )
}

const highlights = [
  { title: "Years of Building", value: "4+", note: "Years crafting digital products" },
  { title: "Websites Delivered", value: "50+", note: "Websites launched for growing brands" },
  { title: "Software Delivered", value: "20+", note: "Custom software built and shipped" },
  { title: "Satisfied Clients", value: "70+", note: "Clients satisfied and repeating" },
]

const About = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: headlineRef,
    offset: ["start 85%", "end 55%"],
  })
  const reveal = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.18 },
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
      }

  return (
    <section ref={sectionRef} className="zenorix-about" id="about" aria-labelledby="about-title">
      <div className="zenorix-about__inner">
        <div className="zenorix-about__content">
          <motion.div className="zenorix-about__intro" {...reveal}>
            <h2 className="zenorix-about__label"><i className="ri-arrow-right-up-line" aria-hidden="true" />{t("About us")}</h2>
            <div ref={headlineRef} className="zenorix-about__headline">
              <p id="about-title" className="zenorix-about__headline-text">
                {aboutHeadlineLines.map((line, index) => (
                  <AboutHeadlineLine
                    key={line}
                    index={index}
                    progress={scrollYProgress}
                    reduceMotion={reduceMotion}
                  >
                    {line}
                  </AboutHeadlineLine>
                ))}
              </p>
            </div>
            <a className="zenorix-about__cta" href={localizePath("/about")} aria-label={t("Learn more about Zenorix")}>
              <span>{t("Learn About Us")}</span>
              <span aria-hidden="true">{arrow}</span>
            </a>
          </motion.div>

          <div className="zenorix-about__stats" aria-label={t("Zenorix highlights")}>
            {highlights.map((highlight, index) => (
              <motion.article
                className="zenorix-about__stat"
                key={highlight.title}
                initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.08 }}
              >
                <div className="zenorix-about__stat-box">
                  <p className="zenorix-about__stat-title">{t(highlight.title)}</p>
                  <p className="zenorix-about__stat-value"><bdi dir="ltr">{highlight.value}</bdi></p>
                </div>
                <p className="zenorix-about__stat-note">{t(highlight.note)}</p>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="zenorix-about__media">
          <div className="zenorix-about__glowing-mark" role="img" aria-label={t("Zenorix Z logo")}>
            <img className="zenorix-about__neon-emblem" src="/images/about/purple-z-clean.png" alt="" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
