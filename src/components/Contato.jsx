import { useState } from "react";
import SectionHeading from "./TituloSecao.jsx";
import contactIllustration from "../assets/Illustration (7).png";

function ContactSection() {
  const [contactType, setContactType] = useState("hi");
  return (
    <section className="section page-width" id="contact">
      <SectionHeading
        title="Fale conosco"
        description="Vamos conversar sobre as necessidades de marketing digital da sua empresa"
      />
      <div className="contact-panel">
        <form onSubmit={(event) => event.preventDefault()}>
          <div className="radio-row">
            <label>
              <input
                type="radio"
                name="contact-type"
                checked={contactType === "hi"}
                onChange={() => setContactType("hi")}
              />{" "}
              Diga olá
            </label>
            <label>
              <input
                type="radio"
                name="contact-type"
                checked={contactType === "quote"}
                onChange={() => setContactType("quote")}
              />{" "}
              Peça um orçamento
            </label>
          </div>
          <label className="field-label">
            Nome
            <input type="text" placeholder="Nome" />
          </label>
          <label className="field-label">
            E-mail*
            <input type="email" placeholder="E-mail" required />
          </label>
          <label className="field-label">
            Mensagem*
            <textarea placeholder="Mensagem" required />
          </label>
          <button className="button button-dark" type="submit">
            Enviar mensagem
          </button>
        </form>
        <img
          className="contact-art"
          src={contactIllustration}
          alt="Ilustração decorativa de uma estrela"
        />
      </div>
    </section>
  );
}

export default ContactSection;
