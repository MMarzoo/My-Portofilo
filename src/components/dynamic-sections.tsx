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
    <section id={id} aria-busy="true" className="py-14 sm:py-16 lg:py-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`w-full rounded-3xl border border-border/50 bg-card/30 ${minHeightClass}`}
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

export const LazyProjectsBento = dynamic(
  () => import("@/components/projects-bento").then((mod) => mod.ProjectsBento),
  {
    loading: () => (
      <SectionFallback id="projects" minHeightClass="min-h-[760px]" />
    ),
  }
);

export const LazyContactSection = dynamic(
  () =>
    import("@/components/contact-section").then((mod) => mod.ContactSection),
  {
    loading: () => (
      <SectionFallback id="contact" minHeightClass="min-h-[640px]" />
    ),
  }
);
