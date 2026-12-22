import { arrow, t } from "@/i18n"
import type { FormEvent } from "react"

const ContactPage = () => {
  const composeWhatsApp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const message = `Project enquiry: ${fields.get("service")}\n\nName: ${fields.get("name")}\n\nProject details:\n${fields.get("message")}`
    window.location.href = `https://wa.me/917012977575?text=${encodeURIComponent(message)}`
  }
  return (
    <main className="zenorix-contact">
      <section className="zenorix-contact__hero">
        <div className="zenorix-svcpage__inner">
          <p className="zenorix-svcpage__pill"><i className="ri-arrow-right-up-line" aria-hidden="true" />{t("Contact Us")}</p>
          <h1>{t("Great ideas start")}<br />{t("with a")} <span>{t("conversation.")}</span></h1>
          <p>{t("Have a project in mind? Tell us what you’re building. We’ll help you find the right way forward.")}</p>
        </div>
      </section>
      <section className="zenorix-contact__content" aria-label={t("Get in touch")}>
        <div className="zenorix-svcpage__inner zenorix-contact__layout">
          <div>
            <p className="zenorix-contact__eyebrow">{t("LET’S CONNECT")}</p>
            <h2>{t("Your next chapter.")}<br />{t("Built together.")}</h2>
            <p className="zenorix-contact__intro">{t("From your first website to your next big product, we’re ready to hear your ideas.")}</p>
            <a className="zenorix-contact__channel" href="tel:+916282878105"><i className="ri-phone-line" aria-hidden="true" /><span><small>{t("Give us a call")}</small><bdi dir="ltr">+91 62828 78105</bdi></span><b aria-hidden="true">{arrow}</b></a>
            <a className="zenorix-contact__channel" href="tel:+917012977575"><i className="ri-phone-line" aria-hidden="true" /><span><small>{t("Make an enquiry")}</small><bdi dir="ltr">+91 70129 77575</bdi></span><b aria-hidden="true">{arrow}</b></a>
            <a className="zenorix-contact__channel" href="mailto:zenorix.digitals@gmail.com"><i className="ri-mail-line" aria-hidden="true" /><span><small>{t("Drop us an email")}</small>zenorix.digitals@gmail.com</span><b aria-hidden="true">{arrow}</b></a>
            <a className="zenorix-contact__channel" href="https://www.google.com/maps/search/?api=1&amp;query=First%20Floor%2C%20Space11%2C%20Koodathai%2C%20Calicut%2C%20Kerala%2C%20673573" target="_blank" rel="noopener noreferrer"><i className="ri-map-pin-line" aria-hidden="true" /><span><small>{t("Our address")}</small>{t("First Floor, Space11, Koodathai, Calicut, Kerala, 673573")}</span><b aria-hidden="true">{arrow}</b></a>
          </div>
          <form className="zenorix-contact__form" onSubmit={composeWhatsApp}>
            <h2 id="contact-dialog-title">{t("Tell us about your project")}</h2>
            <p>{t("A few details are all we need to get started.")}</p>
            <label htmlFor="contact-name">{t("Your name")}</label>
            <input id="contact-name" name="name" autoComplete="name" placeholder={t("Your name")} required maxLength={120} />
            <label htmlFor="contact-service">{t("What can we help with?")}</label>
            <select id="contact-service" name="service" defaultValue="" required>
              <option value="" disabled>{t("Select a service")}</option>
              <option value="Website Development">{t("Website Development")}</option><option value="E-commerce Development">{t("E-commerce Development")}</option><option value="Custom Software Development">{t("Custom Software Development")}</option><option value="Mobile App Development">{t("Mobile App Development")}</option><option value="UI/UX Design & Branding">{t("UI/UX Design & Branding")}</option><option value="General">{t("General")}</option>
            </select>
            <label htmlFor="contact-message">{t("Project details")}</label>
            <textarea id="contact-message" name="message" rows={4} placeholder={t("Tell us about your idea, goals, and timeline…")} required maxLength={5000} />
            <button type="submit"><span className="zenorix-contact__submit-label"><i className="ri-whatsapp-line" aria-hidden="true" />{t("Send enquiry on WhatsApp")}</span> <span aria-hidden="true">{arrow}</span></button>
            <small>{t("Opens WhatsApp with your enquiry ready to send to")} <bdi dir="ltr">+91 70129 77575</bdi>.</small>
          </form>
        </div>
      </section>
    </main>
  )
}
export default ContactPage
