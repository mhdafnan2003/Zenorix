import { t } from "@/i18n"
import SectionTitle from "@components/ui/sectionTitle"
import SlideUp from "@utils/animations/slideUp"
import { featuresData } from "@utils/fackData/featuresData"

const Features = () => {
    return (
        <section id="features" className="services-area">
            <div className="container">
                <div className="row">
                    <div className="col-xl-12 col-lg-12">
                        <SectionTitle>
                            <SectionTitle.Name>{t("Why Us?")}</SectionTitle.Name>
                            <SectionTitle.Title>{t("Why Businesses Trust Us ?")}</SectionTitle.Title>
                            <SectionTitle.Description>{t("We deliver smart, reliable, and affordable digital solutions to help your business grow. Here’s why clients love working with us:")}</SectionTitle.Description>
                        </SectionTitle>
                    </div>
                </div>
                <div className="row">
                    {featuresData.map(({ description, icon, id, title }) =>
                        <Card key={id} description={description} icon={icon} id={id} title={title} />
                    )}
                </div>
            </div>
        </section>

    )
}

export default Features

interface PropsType {
    id: number,
    title: string,
    description: string,
    icon: string
}
const Card = ({ id, title, description, icon }: PropsType) => {
    return (
        <div className="col-lg-4 col-md-6">
            <SlideUp delay={id} className="service-item">
                <div className="content"><i className={icon} />
                    <h3>{t(title)}</h3>
                    <p>{t(description)}</p>
                </div>
            </SlideUp>
        </div>
    )
}