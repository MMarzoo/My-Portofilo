"use client";

import dynamic from "next/dynamic";

function SectionFallback({
  id,
  minHeightClass,
}: {
  id: string;
  minHeightClass: string;
}) {
  return (
    <section id={id} aria-busy="true" className="py-16 sm:py-20 lg:py-24 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`w-full border border-border/50 bg-card/40 ${minHeightClass}`}
        />
      </div>
    </section>
  );
}

export const LazySkillsVsCode = dynamic(
  () => import("@/components/skills-vscode").then((mod) => mod.SkillsVsCode),
  {
    loading: () => (
      <SectionFallback id="skills" minHeightClass="min-h-[620px]" />
    ),
  }
);

export const LazyProjectsEditorial = dynamic(
  () =>
    import("@/components/projects-editorial").then(
      (mod) => mod.ProjectsEditorial
    ),
  {
    loading: () => (
      <SectionFallback id="projects" minHeightClass="min-h-[460px]" />
    ),
  }
);

export const LazyContactSection = dynamic(
  () =>
    import("@/components/contact-section").then((mod) => mod.ContactSection),
  {
    loading: () => (
      <SectionFallback id="contact" minHeightClass="min-h-[580px]" />
    ),
  }
);
