import KeyboardScroll from "@/components/KeyboardScroll";
import AboutSection from "@/components/AboutSection";
import VecnasFandom from "@/components/VecnasFandom";
import MarketplaceSection from "@/components/MarketplaceSection";
import PreOrderSection from "@/components/PreOrderSection";
import ProjectShowcase from "@/components/ProjectShowcase";

export default function Home() {
  return (
    <main className="relative bg-black min-h-screen">
      <KeyboardScroll />
      <AboutSection />
      <VecnasFandom />
      <MarketplaceSection />
      <PreOrderSection />
      <ProjectShowcase />
    </main>
  );
}
