import SectionHeading from "./TituloSecao.jsx";
import arrow from "../assets/Arrow 1.png";

const cases = [
  "Para um restaurante local, criamos uma campanha de anúncios pagos que aumentou o tráfego do site em 50% e as vendas em 25%.",
  "Para uma empresa de software B2B, desenvolvemos uma estratégia de SEO que levou palavras-chave importantes à primeira página e aumentou o tráfego orgânico em 200%.",
  "Para uma rede varejista nacional, criamos uma campanha nas redes sociais que aumentou o número de seguidores em 25% e as vendas online em 20%.",
];

function CaseStudiesSection() {
  return (
    <section className="section page-width" id="cases">
      <SectionHeading
        title="Estudos de caso"
        description="Veja exemplos reais dos resultados que alcançamos com nossas estratégias de marketing digital."
      />
      <div className="case-panel">
        {cases.map((description) => (
          <article key={description}>
            <p>{description}</p>
            <a href="#contact">
              Saiba mais <img src={arrow} alt="" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CaseStudiesSection;
