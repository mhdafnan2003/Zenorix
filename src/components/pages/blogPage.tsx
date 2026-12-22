import { Link } from "react-router-dom"
import { blogPosts as englishPosts } from "@utils/fackData/blogData"
import { blogPostsAr } from "@/i18n/blogData.ar"
import { arrow, formatDate, isArabic, t } from "@/i18n"

const blogPosts = isArabic ? blogPostsAr : englishPosts

const BlogPage = () => (
  <main className="zenorix-contact">
    <section className="zenorix-contact__hero">
      <div className="zenorix-svcpage__inner">
        <p className="zenorix-svcpage__pill"><i className="ri-arrow-right-up-line" aria-hidden="true" />{t("Blog")}</p>
        <h1>{t("Insights on")} <span>{t("websites, apps & growth")}</span></h1>
        <p>{t("Practical guides from the Zenorix team on website development, e-commerce, software and mobile apps for businesses in Kerala.")}</p>
      </div>
    </section>
    <section className="zenorix-contact__content zenorix-legal" aria-label={t("Blog posts")}>
      <div className="zenorix-svcpage__inner">
        <ul className="zenorix-blog__list">
          {blogPosts.map((post) => (
            <li key={post.slug}>
              <article>
                <p className="zenorix-blog__meta">{post.category} · {formatDate(post.datePublished)} · {post.readingMinutes} {t("min read")}</p>
                <h2><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2>
                <p>{post.description}</p>
                <Link to={`/blog/${post.slug}`} className="zenorix-blog__more">{t("Read article")} {arrow}</Link>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  </main>
)

export default BlogPage
