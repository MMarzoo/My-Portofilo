"use client";

import * as React from "react";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/magnetic";
import { useI18n } from "@/context/language-context";

interface CaseStudySpec {
  index: string;
  category: string;
  titleKey: string;
  subtitleKey: string;
  descKey: string;
  problemKey: string;
  roleKey: string;
  outcomeKey: string;
  metrics: { figure: string; label: string }[];
  stack: string[];
  repoUrl: string;
  demoUrl: string;
}

const CASE_STUDIES: CaseStudySpec[] = [
  {
    index: "01",
    category: "B2B SaaS / Fleet Telemetry",
    titleKey: "projects.telnova.title",
    subtitleKey: "projects.telnova.subtitle",
    descKey: "projects.telnova.desc",
    problemKey: "projects.telnova.problem",
    roleKey: "projects.telnova.role",
    outcomeKey: "projects.telnova.outcome",
    metrics: [
      { figure: "+35%", label: "API & Sync Speed" },
      { figure: "24ms", label: "WebSocket Latency" },
      { figure: "1,420", label: "Connected Nodes" },
    ],
    stack: ["Next.js", "WebSockets", "Strapi CMS", "Tailwind CSS", "Recharts"],
    repoUrl: "https://github.com/MMarzoo",
    demoUrl: "https://github.com/MMarzoo",
  },
  {
    index: "02",
    category: "Real-Time Marketplace / RBAC",
    titleKey: "projects.eshare.title",
    subtitleKey: "projects.eshare.subtitle",
    descKey: "projects.eshare.desc",
    problemKey: "projects.eshare.problem",
    roleKey: "projects.eshare.role",
    outcomeKey: "projects.eshare.outcome",
    metrics: [
      { figure: "<50ms", label: "Socket.io P2P" },
      { figure: "3-Tier", label: "RBAC Permissions" },
      { figure: "100%", label: "AI Pre-Screening" },
    ],
    stack: ["React", "Socket.io", "RBAC", "Node.js", "AI Moderation"],
    repoUrl: "https://github.com/MMarzoo",
    demoUrl: "https://github.com/MMarzoo",
  },
  {
    index: "03",
    category: "Full-Stack Commerce / Redux Toolkit",
    titleKey: "projects.mern.title",
    subtitleKey: "projects.mern.subtitle",
    descKey: "projects.mern.desc",
    problemKey: "projects.mern.problem",
    roleKey: "projects.mern.role",
    outcomeKey: "projects.mern.outcome",
    metrics: [
      { figure: "-20%", label: "Checkout Drop-offs" },
      { figure: "PayPal", label: "SDK v2 Captured" },
      { figure: "JWT", label: "Verified Sessions" },
    ],
    stack: [
      "MongoDB",
      "Express",
      "React",
      "Node.js",
      "Redux Toolkit",
      "PayPal SDK",
    ],
    repoUrl: "https://github.com/MMarzoo",
    demoUrl: "https://github.com/MMarzoo",
  },
];

export function ProjectsEditorial() {
  const { t } = useI18n();
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = React.useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const chapterNumY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-16 sm:py-20 lg:py-24 border-b border-border relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 sm:mb-16 text-start">
          <div className="lg:col-span-6 min-w-0">
            <div className="flex items-baseline gap-4 mb-3">
              <m.span
                style={shouldReduceMotion ? undefined : { y: chapterNumY }}
                className="font-display text-6xl sm:text-7xl font-bold leading-none text-primary select-none"
              >
                03
              </m.span>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {t("projects.chapter")}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.1] text-foreground">
              {t("projects.title")}
            </h2>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
              {t("projects.subtitle")}
            </p>
          </div>
        </div>

        {/* Full-Width Editorial Case Study Chapters */}
        <div className="border-t border-border">
          {CASE_STUDIES.map((study) => (
            <m.article
              key={study.index}
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 20,
                      clipPath: "inset(0 0 12% 0)",
                    }
              }
              whileInView={{
                opacity: 1,
                y: 0,
                clipPath: "inset(0 0 0% 0)",
              }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="py-12 sm:py-16 border-b border-border grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start text-start"
            >
              {/* Left Sticky Identity Column */}
              <div className="lg:col-span-5 lg:sticky lg:top-24 min-w-0">
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-border mb-5">
                  <span className="font-display text-5xl sm:text-6xl font-bold leading-none text-primary">
                    {study.index}
                  </span>
                  <Badge variant="outline">{study.category}</Badge>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-foreground mb-2">
                  {t(study.titleKey)}
                </h3>

                <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary mb-4">
                  {t(study.subtitleKey)}
                </p>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                  {t(study.descKey)}
                </p>

                {/* Repo & Demo Actions */}
                <div className="flex flex-wrap items-center gap-3">
                  <Magnetic strength={0.18}>
                    <Button
                      asChild
                      size="sm"
                      variant="default"
                      className="font-mono text-xs uppercase tracking-wider gap-2"
                    >
                      <a
                        href={study.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>{t("projects.liveDemo")}</span>
                        <ArrowUpRight className="size-3.5 rtl:-scale-x-100" />
                      </a>
                    </Button>
                  </Magnetic>

                  <Magnetic strength={0.18}>
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="font-mono text-xs uppercase tracking-wider gap-2"
                    >
                      <a
                        href={study.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GithubIcon className="size-3.5" />
                        <span>{t("projects.sourceCode")}</span>
                      </a>
                    </Button>
                  </Magnetic>
                </div>
              </div>

              {/* Right Structured Dossier Column */}
              <div className="lg:col-span-7 min-w-0 space-y-6">
                {/* Problem & Role Two-Part Narrative */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-border">
                  <div className="min-w-0">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary font-semibold mb-2">
                      {t("projects.label.problem")}
                    </h4>
                    <p className="text-sm text-foreground/90 leading-relaxed">
                      {t(study.problemKey)}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary font-semibold mb-2">
                      {t("projects.label.role")}
                    </h4>
                    <p className="text-sm text-foreground/90 leading-relaxed">
                      {t(study.roleKey)}
                    </p>
                  </div>
                </div>

                {/* Stack Strip */}
                <div className="pb-6 border-b border-border">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-3">
                    {t("projects.label.stack")}
                  </h4>
                  <div className="flex flex-wrap items-center gap-2">
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 border border-border bg-card font-mono text-xs text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Measured Outcome & Numerical Callouts */}
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary font-semibold mb-3">
                    {t("projects.label.outcome")}
                  </h4>
                  <p className="text-sm sm:text-base text-foreground leading-relaxed mb-5">
                    {t(study.outcomeKey)}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-border pt-5">
                    {study.metrics.map((mItem) => (
                      <div key={mItem.label} className="min-w-0">
                        <div
                          dir="ltr"
                          className="font-display text-2xl sm:text-3xl font-bold text-primary leading-none mb-1.5"
                        >
                          {mItem.figure}
                        </div>
                        <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                          {mItem.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
}
