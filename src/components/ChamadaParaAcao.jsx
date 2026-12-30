import ctaIllustration from "../assets/Illustration (6).png";

function CtaSection() {
  return (
    <section className="cta-panel page-width">
      <div>
        <h2>Vamos fazer acontecer</h2>
        <p>
          Entre em contato para saber como nossos serviços de marketing digital
          podem ajudar sua empresa a crescer e ter sucesso na internet.
        </p>
        <a href="#contact" className="button button-dark">
          Peça uma proposta gratuita
        </a>
      </div>
      <img src={ctaIllustration} alt="Mascote da Positivus e estrelas" />
    </section>
  );
}

export default CtaSection;
