import heroIllustration from "../assets/Illustration.png";

function HeroSection() {
  return (
    <section className="hero page-width" id="about">
      <div className="hero-copy">
        <h1>Navegando pelo cenário digital rumo ao sucesso</h1>
        <p>
          Nossa agência de marketing digital ajuda empresas a crescer e ter
          sucesso na internet com serviços de SEO, anúncios pagos, redes sociais
          e criação de conteúdo.
        </p>
        <a className="button button-dark" href="#contact">
          Agende uma conversa
        </a>
      </div>
      <div className="hero-art">
        <img
          src={heroIllustration}
          alt="Megafone cercado por símbolos de marketing digital"
        />
      </div>
    </section>
  );
}

export default HeroSection;
