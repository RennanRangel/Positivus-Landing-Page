import SectionHeading from "./TituloSecao.jsx";
import serviceSeo from "../assets/Illustration (1).png";
import servicePpc from "../assets/Illustration (2).png";
import serviceSocial from "../assets/Illustration (3).png";
import serviceEmail from "../assets/tokyo-sending-messages-from-one-place-to-another 1.png";
import serviceContent from "../assets/Illustration (4).png";
import serviceAnalytics from "../assets/Illustration (5).png";
import arrow from "../assets/Arrow 1.png";
import arrowBlack from "../assets/Arrow 1 (1).png";

const services = [
  {
    title: "Otimização para\nbuscadores",
    image: serviceSeo,
    theme: "light lime",
  },
  {
    title: "Anúncios por\nclique",
    image: servicePpc,
    theme: "lime dark",
  },
  {
    title: "Marketing nas\nredes sociais",
    image: serviceSocial,
    theme: "dark white",
  },
  { title: "E-mail\nmarketing", image: serviceEmail, theme: "light lime" },
  { title: "Criação de\nconteúdo", image: serviceContent, theme: "lime dark" },
  {
    title: "Análise e\nmonitoramento",
    image: serviceAnalytics,
    theme: "dark lime",
  },
];

function ServicesSection() {
  return (
    <section className="section page-width" id="services">
      <SectionHeading
        title="Serviços"
        description="Na nossa agência de marketing digital, oferecemos serviços para ajudar empresas a crescer e ter sucesso na internet. Conheça algumas das nossas soluções:"
      />
      <div className="service-grid">
        {services.map((service) => (
          <article
            className={`service-card ${service.theme}`}
            key={service.title}
          >
            <h3>
              {service.title.split("\n").map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h3>
            <img className="service-illustration" src={service.image} alt="" />
            <a className="learn-link" href="#contact">
              <span className="arrow-circle">
                <img
                  src={service.theme.startsWith("dark") ? arrowBlack : arrow}
                  alt=""
                />
              </span>
              <span>Saiba mais</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ServicesSection;
