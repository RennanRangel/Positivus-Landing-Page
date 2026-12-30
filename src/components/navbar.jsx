import { useState } from "react";
import logo from "../assets/Logo (1).png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar page-width">
      <a href="#about" className="navbar-logo" aria-label="Positivus, início">
        <img src={logo} alt="Positivus" />
      </a>
      <button
        className="menu-toggle"
        aria-label="Abrir ou fechar o menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav className={`navbar-menu ${menuOpen ? "menu-open" : ""}`}>
        <a href="#about" onClick={closeMenu}>
          Sobre nós
        </a>
        <a href="#services" onClick={closeMenu}>
          Serviços
        </a>
        <a href="#cases" onClick={closeMenu}>
          Cases
        </a>
        <a href="#pricing" onClick={closeMenu}>
          Planos
        </a>
        <a href="#blog" onClick={closeMenu}>
          Blog
        </a>
        <a href="#contact" className="navbar-cta" onClick={closeMenu}>
          Solicite um orçamento
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
