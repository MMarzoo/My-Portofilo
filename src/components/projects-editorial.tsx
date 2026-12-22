"use client";

import * as React from "react";
import Image from "next/image";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/magnetic";
import { useI18n } from "@/context/language-context";

interface ProjectCardItem {
  index: string;
  titleKey: string;
  subtitleKey: string;
  descKey: string;
  tagKeys: readonly string[];
  isPrivate?: boolean;
  repoUrl?: string;
  demoUrl?: string;
  imageUrls?: readonly string[];
}

const PROJECTS: readonly ProjectCardItem[] = [
  {
    index: "01",
    titleKey: "projects.telnova.title",
    subtitleKey: "projects.telnova.subtitle",
    descKey: "projects.telnova.desc",
    tagKeys: [
      "projects.telnova.tag1",
      "projects.telnova.tag2",
      "projects.telnova.tag3",
    ],
    isPrivate: true,
  },
  {
    index: "02",
    titleKey: "projects.eshare.title",
    subtitleKey: "projects.eshare.subtitle",
    descKey: "projects.eshare.desc",
    tagKeys: [
      "projects.eshare.tag1",
      "projects.eshare.tag2",
      "projects.eshare.tag3",
    ],
    repoUrl: "https://github.com/MMarzoo/Eshare-Books",
    imageUrls: [
      "/projects/29d79770-8603-4187-91e3-b733bf5c34ea.jpg",
      "/projects/03c4a5fa-c00d-4116-aa0b-c64f4fd86b12.png",
      "/projects/26b63e03-6505-4053-897a-b813ecfa3cd9.png",
    ],
  },
  {
    index: "03",
    titleKey: "projects.mern.title",
    subtitleKey: "projects.mern.subtitle",
    descKey: "projects.mern.desc",
    tagKeys: ["projects.mern.tag1", "projects.mern.tag2", "projects.mern.tag3"],
    repoUrl: "https://github.com/MMarzoo",
    demoUrl: "https://github.com/MMarzoo",
  },
];

const cardGridVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.04,
    },
  },
};

const cardItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function ProjectImage({ srcs }: { srcs: readonly string[] }) {
  const [active, setActive] = React.useState(0);
  const timer = React.useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const stopTimer = React.useCallback(() => {
    if (timer.current !== null) {
      window.clearInterval(timer.current);
      timer.current = null;
    }
  }, []);

  React.useEffect(() => {
    return stopTimer;
  }, [stopTimer]);

  const handleMouseEnter = () => {
    stopTimer();
    setActive(0);
    if (!shouldReduceMotion && srcs.length > 1) {
      timer.current = window.setInterval(() => {
        setActive((prev) => (prev + 1) % srcs.length);
      }, 1200);
    }
  };

  const handleMouseLeave = () => {
    stopTimer();
    setActive(0);
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full aspect-[2/1] overflow-hidden rounded-sm border border-border mt-5"
    >
      {srcs.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={i === active ? `Project screenshot ${i + 1}` : ""}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`object-cover object-top absolute inset-0 transition-opacity duration-500 ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

export function ProjectsEditorial() {
  const { t } = useI18n();
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = React.useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const chapterNumY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-16 sm:py-20 lg:py-24 border-b border-border relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-14 text-start">
          <div className="lg:col-span-6 min-w-0">
            <div className="flex items-baseline gap-4 mb-3">
              <m.span
                dir="ltr"
                style={shouldReduceMotion ? undefined : { y: chapterNumY }}
                className="font-display text-6xl sm:text-7xl font-bold leading-none tracking-[-0.04em] tabular-nums text-primary select-none"
              >
                03
              </m.span>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {t("projects.chapter")}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] rtl:tracking-normal leading-[1.08] rtl:leading-[1.32] text-foreground">
              {t("projects.title")}
            </h2>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed rtl:leading-[1.75] max-w-xl">
              {t("projects.subtitle")}
            </p>
          </div>
        </div>

        {/* Responsive 3-Column / 2-Tablet / 1-Mobile Equal-Height Cards Grid */}
        <m.div
          variants={shouldReduceMotion ? undefined : cardGridVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {PROJECTS.map((project) => (
            <m.article
              key={project.index}
              variants={shouldReduceMotion ? undefined : cardItemVariants}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="group h-full min-w-0 flex flex-col justify-between rounded-sm border border-border bg-card p-6 sm:p-7 text-start hover:border-primary transition-[border-color] duration-200"
            >
              <div>
                {/* Top Row: Display Index + Sliding Arrow Accent */}
                <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-border">
                  <span
                    dir="ltr"
                    className="font-display text-4xl sm:text-5xl font-bold leading-none tracking-[-0.04em] tabular-nums text-primary"
                  >
                    {project.index}
                  </span>

                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 text-primary opacity-0 -translate-x-1.5 rtl:translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 rtl:group-hover:translate-x-0 transition-[transform,opacity] duration-200 rtl:-scale-x-100 motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100"
                  />
                </div>

                {/* Project Name & Concise Subtitle */}
                <h3 className="font-display text-2xl sm:text-[1.65rem] font-semibold tracking-[-0.02em] rtl:tracking-normal leading-tight rtl:leading-[1.38] text-foreground group-hover:text-primary transition-colors mb-1.5">
                  {t(project.titleKey)}
                </h3>

                <p className="font-mono text-[11px] uppercase tracking-[0.11em] text-muted-foreground mb-4 rtl:leading-relaxed">
                  {t(project.subtitleKey)}
                </p>

                {/* Qualitative Summary */}
                <p className="text-sm text-foreground/85 leading-relaxed rtl:leading-[1.75] mb-6">
                  {t(project.descKey)}
                </p>

                {project.imageUrls && project.imageUrls.length > 0 && (
                  <ProjectImage srcs={project.imageUrls} />
                )}
              </div>

              {/* Bottom: Stack Tags & Action Buttons */}
              <div className="pt-5 border-t border-border space-y-5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {project.tagKeys.map((tagKey) => (
                    <Badge
                      key={tagKey}
                      variant="outline"
                      className="rounded-sm bg-background text-[10px]"
                    >
                      {t(tagKey)}
                    </Badge>
                  ))}
                </div>

                {project.isPrivate ? (
                  <div className="flex items-center gap-2 pt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    <Lock className="size-3.5 text-primary shrink-0" />
                    <span>{t("projects.privateProject")}</span>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {project.repoUrl && (
                      <Magnetic strength={0.16}>
                        <Button
                          asChild
                          size="sm"
                          variant="outline"
                          className="rounded-sm font-mono text-[11px] uppercase tracking-wider gap-1.5 bg-background"
                        >
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <GithubIcon className="size-3.5" />
                            <span>{t("projects.sourceCode")}</span>
                          </a>
                        </Button>
                      </Magnetic>
                    )}

                    {project.demoUrl && (
                      <Magnetic strength={0.16}>
                        <Button
                          asChild
                          size="sm"
                          variant="default"
                          className="rounded-sm font-mono text-[11px] uppercase tracking-wider gap-1.5"
                        >
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <span>{t("projects.liveDemo")}</span>
                            <ArrowUpRight className="size-3.5 rtl:-scale-x-100" />
                          </a>
                        </Button>
                      </Magnetic>
                    )}
                  </div>
                )}
              </div>
            </m.article>
          ))}
        </m.div>
      </div>
    </section>
  );
}
