import { useState } from "react";
import SectionHeading from "./TituloSecao.jsx";

const testimonials = [
  "Trabalhamos com a Positivus no último ano e vimos um aumento significativo no tráfego do site e na geração de contatos. A equipe é profissional, atenciosa e se importa de verdade com o sucesso da nossa empresa. Recomendamos a Positivus a quem deseja crescer na internet.",
  "A Positivus nos ajudou a encontrar um caminho claro para o nosso marketing. Agora alcançamos as pessoas certas e entendemos o desempenho das campanhas.",
  "A equipe tornou todo o processo simples. O planejamento cuidadoso e a comunicação frequente fizeram a diferença para a nossa empresa.",
  "Nossas campanhas estão mais focadas e tivemos um crescimento constante no engajamento e na geração de contatos qualificados.",
  "A Positivus trabalha junto com a nossa equipe. A experiência e a comunicação clara deixam cada projeto mais fácil.",
];

function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const change = (step) =>
    setActive((active + step + testimonials.length) % testimonials.length);
  return (
    <section className="section page-width" id="testimonials">
      <SectionHeading
        title="Depoimentos"
        description="Veja o que nossos clientes dizem sobre os serviços de marketing digital da Positivus"
      />
      <div className="testimonial-panel">
        <div className="testimonial-card">
          <blockquote>”{testimonials[active]}”</blockquote>
          <div className="testimonial-author">
            <strong>João Silva</strong>
            <span>Diretor de marketing na Empresa XYZ</span>
          </div>
        </div>
        <div className="testimonial-controls">
          <button
            className="testimonial-previous"
            aria-label="Depoimento anterior"
            onClick={() => change(-1)}
          >
            ←
          </button>
          <div>
            {testimonials.map((_, index) => (
              <button
                className={index === active ? "active" : ""}
                aria-label={`Mostrar depoimento ${index + 1}`}
                key={index}
                onClick={() => setActive(index)}
              >
                ★
              </button>
            ))}
          </div>
          <button aria-label="Próximo depoimento" onClick={() => change(1)}>
            →
          </button>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
