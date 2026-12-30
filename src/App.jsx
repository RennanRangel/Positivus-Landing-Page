import Navbar from "./components/navbar.jsx";
import HeroSection from "./components/Apresentacao.jsx";
import BrandsSection from "./components/Marcas.jsx";
import ServicesSection from "./components/Servicos.jsx";
import CtaSection from "./components/ChamadaParaAcao.jsx";
import CaseStudiesSection from "./components/EstudosDeCaso.jsx";
import WorkingProcessSection from "./components/ProcessoDeTrabalho.jsx";
import TeamSection from "./components/Equipe.jsx";
import TestimonialsSection from "./components/Depoimentos.jsx";
import ContactSection from "./components/Contato.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <BrandsSection />
        <ServicesSection />
        <CtaSection />
        <CaseStudiesSection />
        <WorkingProcessSection />
        <TeamSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
