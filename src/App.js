import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import InfoCards from "./components/Infocards";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection from "./components/ProjectsSection";
import EducationSection from "./components/EducationSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <InfoCards />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection /> 
      <ProjectsSection />  
      <EducationSection />
      <ContactSection />
      <Footer />
    </>
  );
}

export default App;
