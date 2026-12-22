import { t } from "@/i18n"
import SlideUp from "@utils/animations/slideUp"

const Booking = () => {
    return (
        <section id="contact" className="call-to-action-area">
            <div id="book" />
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <SlideUp className="call-to-action-part text-center">
                            <h2>{t("Let’s Build Something Great Together")}</h2>
                            <p>{t("Have a project in mind or need assistance? Reach out to us, and our team will get back to you shortly.")}</p>
                            <div className="hero-btns">
                                <a href="tel:+916282878105" className="theme-btn">{t("Book a free call")}</a>

                            </div>
                            {/* <a href="#">
                                <img src="/images/logos/logo.png" width="393" height="119" alt="Logo" title="Logo" loading="lazy" />
                            </a> */}
                        </SlideUp>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default Booking