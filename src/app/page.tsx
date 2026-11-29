"use client";

import { BackgroundGrid } from "@/components/background-grid";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { MetricsSection } from "@/components/metrics-section";
import { SkillsVsCode } from "@/components/skills-vscode";
import { ProjectsBento } from "@/components/projects-bento";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { WhatsAppFab } from "@/components/whatsapp-fab";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/20 selection:text-primary">
      <BackgroundGrid />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <MetricsSection />
        <SkillsVsCode />
        <ProjectsBento />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
