import { BackgroundGrid } from "@/components/background-grid";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { MetricsSection } from "@/components/metrics-section";
import {
  LazySkillsVsCode,
  LazyProjectsEditorial,
  LazyContactSection,
} from "@/components/dynamic-sections";
import { Footer } from "@/components/footer";
import { WhatsAppFab } from "@/components/whatsapp-fab";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground selection:bg-primary/15 selection:text-primary">
      <BackgroundGrid />
      <Navbar />
      <main className="flex-1 min-w-0">
        <HeroSection />
        <MetricsSection />
        <LazySkillsVsCode />
        <LazyProjectsEditorial />
        <LazyContactSection />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
