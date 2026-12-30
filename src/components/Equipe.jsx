import SectionHeading from "./TituloSecao.jsx";
import portraits from "../assets/Picture.png";
import portraitJane from "../assets/Picture (1).png";
import portraitMichael from "../assets/Picture (2).png";
import portraitEmily from "../assets/Picture (3).png";
import portraitBrian from "../assets/Picture (4).png";
import portraitSarah from "../assets/Picture (5).png";
import linkedin from "../assets/linkedin.png";

const team = [
  [
    "João Silva",
    "Diretor executivo e fundador",
    "Mais de 10 anos de experiência em marketing digital, com foco em SEO, anúncios pagos e estratégia de conteúdo",
    portraits,
  ],
  [
    "Jane Costa",
    "Diretora de operações",
    "Mais de 7 anos de experiência em gestão de projetos e liderança de equipes. Tem fortes habilidades de organização e comunicação",
    portraitJane,
  ],
  [
    "Miguel Santos",
    "Especialista sênior em SEO",
    "Mais de 5 anos de experiência em SEO e criação de conteúdo, pesquisa de palavras-chave e otimização de páginas",
    portraitMichael,
  ],
  [
    "Emília Oliveira",
    "Gerente de anúncios pagos",
    "Mais de 3 anos de experiência em anúncios para mecanismos de busca, gestão de campanhas e análise de resultados",
    portraitEmily,
  ],
  [
    "Bruno Martins",
    "Especialista em redes sociais",
    "Mais de 4 anos de experiência em marketing para redes sociais, criação e programação de conteúdo, análise de métricas e engajamento",
    portraitBrian,
  ],
  [
    "Sara Lima",
    "Criadora de conteúdo",
    "Mais de 2 anos de experiência em redação e edição. Cria conteúdos envolventes e otimizados para mecanismos de busca em diferentes setores",
    portraitSarah,
  ],
];

function TeamSection() {
  return (
    <section className="section page-width" id="team">
      <SectionHeading
        title="Equipe"
        description="Conheça as pessoas experientes por trás das nossas estratégias de marketing digital"
      />
      <div className="team-grid">
        {team.map(([name, role, bio, photo]) => (
          <article className="team-card" key={name}>
            <div className="team-person">
              <img className="portrait" src={photo} alt={name} />
              <div>
                <h3>{name}</h3>
                <p>{role}</p>
              </div>
              <a href="#team" aria-label={`${name} no LinkedIn`}>
                <img src={linkedin} alt="" />
              </a>
            </div>
            <p className="team-bio">{bio}</p>
          </article>
        ))}
      </div>
      <div className="team-action">
        <a className="button button-dark" href="#team">
          Conheça a equipe
        </a>
      </div>
    </section>
  );
}

export default TeamSection;
