function Footer() {
  return (
    <footer className="footer page-width" id="footer">
      <div className="footer-top">
        <a className="footer-logo" href="#about">
          <span>✦</span> Positivus
        </a>
        <nav>
          <a href="#about">Sobre nós</a>
          <a href="#services">Serviços</a>
          <a href="#cases">Cases</a>
          <a href="#pricing">Planos</a>
          <a href="#blog">Blog</a>
        </nav>
        <div className="social-links">
          <a href="#team" aria-label="LinkedIn">
            in
          </a>
          <a href="#team" aria-label="Facebook">
            f
          </a>
          <a href="#team" aria-label="Twitter">
            ♥
          </a>
        </div>
      </div>
      <div className="footer-content">
        <div className="footer-contact">
          <h2>Fale conosco:</h2>
          <p>E-mail: info@positivus.com</p>
          <p>Telefone: (11) 5555-8901</p>
          <p>
            Endereço: Rua Principal, 1234
            <br />
            São Paulo, SP — 01000-000
          </p>
        </div>
        <form
          className="subscribe-form"
          onSubmit={(event) => event.preventDefault()}
        >
          <input
            type="email"
            aria-label="E-mail para receber novidades"
            placeholder="Seu e-mail"
          />
          <button type="submit">Receber novidades</button>
        </form>
      </div>
      <div className="footer-bottom">
        <span>© 2023 Positivus. Todos os direitos reservados.</span>
        <a href="#footer">Política de privacidade</a>
      </div>
    </footer>
  );
}

export default Footer;
