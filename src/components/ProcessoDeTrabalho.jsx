import { useState } from "react";
import SectionHeading from "./TituloSecao.jsx";

const steps = [
  [
    "Conversa inicial",
    "Na primeira conversa, vamos falar sobre os objetivos da sua empresa, seu público e as ações de marketing atuais. Assim, entendemos suas necessidades e adaptamos nossos serviços ao que você precisa.",
  ],
  [
    "Pesquisa e planejamento estratégico",
    "Pesquisamos seu mercado, público e concorrentes para criar um plano alinhado aos seus objetivos.",
  ],
  [
    "Implementação",
    "Nossa equipe coloca a estratégia em prática e mantém você informado em cada etapa.",
  ],
  [
    "Acompanhamento e otimização",
    "Acompanhamos os resultados e ajustamos as campanhas continuamente para melhorá-los.",
  ],
  [
    "Relatórios e comunicação",
    "Você recebe atualizações claras sobre o andamento, os resultados e as próximas oportunidades de crescimento.",
  ],
  [
    "Melhoria contínua",
    "Usamos o que aprendemos para aprimorar seu marketing digital ao longo do tempo.",
  ],
];

function WorkingProcessSection() {
  const [openStep, setOpenStep] = useState(0);
  return (
    <section className="section page-width" id="process">
      <SectionHeading
        title="Nosso processo de trabalho"
        description="Etapas para alcançar os objetivos da sua empresa"
      />
      <div className="process-list">
        {steps.map(([title, description], index) => (
          <article
            className={`process-item ${openStep === index ? "is-open" : ""}`}
            key={title}
          >
            <button
              aria-expanded={openStep === index}
              onClick={() => setOpenStep(openStep === index ? -1 : index)}
            >
              <span className="process-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="process-title">{title}</span>
              <span className="process-toggle">
                {openStep === index ? "−" : "+"}
              </span>
            </button>
            {openStep === index && (
              <p className="process-description">{description}</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default WorkingProcessSection;
