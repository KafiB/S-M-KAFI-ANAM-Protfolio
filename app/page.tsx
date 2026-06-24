import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SkillSection from "@/components/SkillSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";
export default function Home() {
  return (
    <main className="bg-[#111111] min-h-screen">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <SkillSection />
      <ProjectsSection/>
      <ContactSection/>
      <FooterSection />
    </main>
  );
}