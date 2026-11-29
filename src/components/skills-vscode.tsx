"use client";

import * as React from "react";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { Copy, Check, GitBranch } from "lucide-react";
import { useI18n } from "@/context/language-context";

type TabKey = "json" | "tsx" | "config";

const JSON_CODE = `{
  "developer": {
    "name": "Mohamed Marzouk",
    "role": "Junior Frontend Engineer",
    "focus": ["Real-Time Architecture", "High-Performance Systems", "B2B SaaS"],
    "experienceYears": 1
  },
  "coreTechStack": {
    "languages": ["TypeScript", "JavaScript (ESNext)", "HTML5", "CSS3/SCSS"],
    "frameworks": ["Next.js 16", "React 19", "Vite"],
    "styling": ["Tailwind CSS", "shadcn/ui", "Radix UI", "CSS Modules"],
    "stateManagement": ["Redux Toolkit", "Zustand", "Context API", "SWR / TanStack Query"],
    "realTime": ["WebSockets", "Socket.io", "Server-Sent Events (SSE)"],
    "animations": ["Framer Motion", "CSS Keyframes", "Lottie"]
  },
  "architectureAndPerformance": {
    "optimizations": ["SSR / SSG / ISR", "Edge Middleware", "Micro-Frontends", "Bundle Splitting"],
    "quality": ["Clean Architecture", "Atomic Design", "Design Systems", "Web Accessibility (WCAG)"]
  },
  "status": "OPEN TO WORK"
}`;

const TSX_CODE = `import React from 'react';
import { NextApp, WebSockets, StateStore } from '@enterprise/core';

export interface FrontendEngineer {
  name: string;
  expertise: ('TypeScript' | 'Next.js' | 'Tailwind CSS' | 'Redux Toolkit' | 'WebSockets' | 'Framer Motion' | 'shadcn/ui')[];
  delivery: 'Production-Grade' | 'High-Performance';
}

export const MohamedMarzouk: FrontendEngineer = {
  name: 'Mohamed Marzouk',
  expertise: [
    'TypeScript',
    'Next.js',
    'Tailwind CSS',
    'Redux Toolkit',
    'WebSockets',
    'Framer Motion',
    'shadcn/ui'
  ],
  delivery: 'Production-Grade'
};

export default function RealTimeApp() {
  return (
    <NextApp ssr={true} edgeReady={true}>
      <StateStore engine="Redux Toolkit" />
      <WebSockets stream="real-time-telemetry" />
    </NextApp>
  );
}`;

const CONFIG_CODE = `export const DeveloperConfig = {
  profile: {
    handle: "@MMarzoo",
    title: "Junior Frontend Engineer",
    stack: ["TypeScript", "Next.js", "Tailwind CSS", "Redux Toolkit", "WebSockets", "Framer Motion", "shadcn/ui"],
    methodologies: ["CI/CD", "Design Tokens", "Agile", "Clean Architecture"]
  },
  engineeringPrinciples: {
    strictTypeScript: true,
    rtlLayoutSupport: true,
    reducedMotionRespect: true,
    semanticAccessibility: true
  }
} as const;`;

const MARQUEE_SKILLS = [
  "TypeScript",
  "Next.js 16",
  "React 19",
  "WebSockets",
  "Redux Toolkit",
  "Tailwind CSS",
  "Socket.io",
  "Framer Motion",
  "Strapi CMS",
  "shadcn/ui",
  "Clean Architecture",
] as const;

const JSON_TOKEN_REGEX =
  /("(?:\\.|[^"\\])*"\s*:)|("(?:\\.|[^"\\])*")|(\b(?:true|false|null)\b)|(-?\b\d+(?:\.\d+)?\b)|([{}[\],:])|(\s+)|([^"{}[\],:\s]+)/g;

const CODE_TOKEN_REGEX =
  /('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")|(<\/?\w+|\/?>)|(\b(?:import|export|from|interface|const|default|function|return|as)\b)|(\b(?:string|boolean|number)\b)|(\b(?:true|false)\b)|(\b\d+(?:\.\d+)?\b)|([{}()[\];:,.<>=|!&]+)|(\s+)|([A-Za-z_$][A-Za-z0-9_$]*)|(.)/g;

const codeStreamContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.06,
    },
  },
};

const codeLineVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -8,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.18,
      ease: "easeOut",
    },
  },
};

function tokenizeJsonLine(line: string, lineIndex: number): React.ReactNode {
  JSON_TOKEN_REGEX.lastIndex = 0;
  const elements: React.ReactNode[] = [];
  let match: RegExpExecArray | null;
  let tokenIdx = 0;

  while ((match = JSON_TOKEN_REGEX.exec(line)) !== null) {
    const [
      ,
      jsonKey,
      jsonString,
      jsonBool,
      jsonNum,
      jsonPunct,
      whitespace,
      other,
    ] = match;
    const key = `json-${lineIndex}-${tokenIdx++}`;

    if (jsonKey) {
      const colonIndex = jsonKey.lastIndexOf(":");
      const keyText = jsonKey.slice(0, colonIndex);
      const colonText = jsonKey.slice(colonIndex);
      elements.push(
        <span key={`${key}-k`} className="text-[#F0525B]">
          {keyText}
        </span>
      );
      elements.push(
        <span key={`${key}-c`} className="text-[#78716C]">
          {colonText}
        </span>
      );
    } else if (jsonString) {
      elements.push(
        <span key={key} className="text-[#E7C675]">
          {jsonString}
        </span>
      );
    } else if (jsonBool || jsonNum) {
      elements.push(
        <span key={key} className="text-[#FDA4AF] font-semibold">
          {jsonBool ?? jsonNum}
        </span>
      );
    } else if (jsonPunct) {
      elements.push(
        <span key={key} className="text-[#78716C]">
          {jsonPunct}
        </span>
      );
    } else if (whitespace) {
      elements.push(<span key={key}>{whitespace}</span>);
    } else if (other) {
      elements.push(
        <span key={key} className="text-[#F2EFE9]">
          {other}
        </span>
      );
    }
  }

  return elements.length > 0 ? (
    elements
  ) : (
    <span key={`empty-${lineIndex}`}>&#160;</span>
  );
}

function tokenizeCodeLine(line: string, lineIndex: number): React.ReactNode {
  CODE_TOKEN_REGEX.lastIndex = 0;
  const elements: React.ReactNode[] = [];
  let match: RegExpExecArray | null;
  let tokenIdx = 0;

  while ((match = CODE_TOKEN_REGEX.exec(line)) !== null) {
    const [
      full,
      str,
      jsxTag,
      keyword,
      typeName,
      boolVal,
      numVal,
      punct,
      whitespace,
      ident,
      other,
    ] = match;
    const key = `code-${lineIndex}-${tokenIdx++}`;

    if (str) {
      elements.push(
        <span key={key} className="text-[#E7C675]">
          {str}
        </span>
      );
    } else if (jsxTag) {
      elements.push(
        <span key={key} className="text-[#F0525B]">
          {jsxTag}
        </span>
      );
    } else if (keyword) {
      elements.push(
        <span key={key} className="text-[#FDA4AF] font-semibold">
          {keyword}
        </span>
      );
    } else if (typeName || boolVal || numVal) {
      elements.push(
        <span key={key} className="text-[#D6D0C4] font-semibold">
          {full}
        </span>
      );
    } else if (punct) {
      elements.push(
        <span key={key} className="text-[#78716C]">
          {punct}
        </span>
      );
    } else if (whitespace) {
      elements.push(<span key={key}>{whitespace}</span>);
    } else if (ident) {
      elements.push(
        <span key={key} className="text-[#F2EFE9]">
          {ident}
        </span>
      );
    } else if (other) {
      elements.push(
        <span key={key} className="text-[#D6D0C4]">
          {other}
        </span>
      );
    }
  }

  return elements.length > 0 ? (
    elements
  ) : (
    <span key={`empty-${lineIndex}`}>&#160;</span>
  );
}

function getTabCode(tab: TabKey): string {
  switch (tab) {
    case "json":
      return JSON_CODE;
    case "tsx":
      return TSX_CODE;
    case "config":
      return CONFIG_CODE;
  }
}

export function SkillsVsCode() {
  const { t } = useI18n();
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = React.useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = React.useState<TabKey>("json");
  const [copied, setCopied] = React.useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const chapterNumY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  const currentCode = getTabCode(activeTab);

  const highlightedLines = React.useMemo(() => {
    const lines = currentCode.split("\n");
    const isJson = activeTab === "json";

    return lines.map((line, idx) => {
      const isLast = idx === lines.length - 1;
      const tokens = isJson
        ? tokenizeJsonLine(line, idx)
        : tokenizeCodeLine(line, idx);

      return (
        <m.div
          key={`${activeTab}-line-${idx}`}
          variants={shouldReduceMotion ? undefined : codeLineVariants}
          className="table-row hover:bg-[#1C1B19] transition-colors"
        >
          <span className="table-cell select-none text-right pr-4 text-[#78716C] font-mono text-[11px] sm:text-xs w-8">
            {idx + 1}
          </span>
          <span className="table-cell font-mono text-xs sm:text-[13px] text-[#F2EFE9] whitespace-pre">
            {tokens}
            {isLast && (
              <m.span
                aria-hidden="true"
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: [1, 1, 0, 0] }
                }
                transition={
                  shouldReduceMotion
                    ? undefined
                    : {
                        duration: 0.9,
                        repeat: Infinity,
                        times: [0, 0.48, 0.5, 1],
                        ease: "linear",
                      }
                }
                className="inline-block w-[7px] h-3.5 ml-1.5 bg-[#F0525B] align-middle"
              />
            )}
          </span>
        </m.div>
      );
    });
  }, [activeTab, currentCode, shouldReduceMotion]);

  const lineCount = React.useMemo(
    () => currentCode.split("\n").length,
    [currentCode]
  );

  const copyToClipboard = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-16 sm:py-20 lg:py-24 border-b border-border relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Chapter Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12 text-start">
          <div className="lg:col-span-6 min-w-0">
            <div className="flex items-baseline gap-4 mb-3">
              <m.span
                dir="ltr"
                style={shouldReduceMotion ? undefined : { y: chapterNumY }}
                className="font-display text-6xl sm:text-7xl font-bold leading-none tracking-[-0.04em] tabular-nums text-primary select-none"
              >
                02
              </m.span>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {t("skills.chapter")}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] rtl:tracking-normal leading-[1.08] rtl:leading-[1.32] text-foreground">
              {t("skills.title")}
            </h2>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed rtl:leading-[1.75] max-w-xl">
              {t("skills.subtitle")}
            </p>
          </div>
        </div>

        {/* Infinite Skills Marquee (static wrap under reduced-motion) */}
        <div
          dir="ltr"
          className="mb-10 border-y border-border py-3.5 overflow-hidden select-none"
        >
          {shouldReduceMotion ? (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-mono uppercase tracking-[0.12em] text-foreground">
              {MARQUEE_SKILLS.map((skill) => (
                <span key={skill} className="inline-flex items-center gap-3">
                  <span className="text-primary">■</span>
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          ) : (
            <m.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              className="flex items-center w-max will-change-transform"
            >
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex items-center gap-7 pr-7"
                >
                  {MARQUEE_SKILLS.map((skill, idx) => (
                    <span
                      key={`${dup}-${skill}`}
                      className="inline-flex items-center gap-7 whitespace-nowrap"
                    >
                      <span
                        className={
                          idx % 2 === 0
                            ? "font-display font-semibold tracking-[-0.015em] text-base sm:text-lg text-foreground"
                            : "font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-muted-foreground"
                        }
                      >
                        {skill}
                      </span>
                      <span
                        aria-hidden="true"
                        className="size-1.5 bg-primary inline-block"
                      />
                    </span>
                  ))}
                </div>
              ))}
            </m.div>
          )}
        </div>

        {/* Editorial Charcoal Code Monograph Window (LTR code block) */}
        <m.div
          dir="ltr"
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, clipPath: "inset(8% 0 0 0)" }
          }
          whileInView={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="border border-border bg-[#141413] text-[#F2EFE9] overflow-hidden max-w-6xl mx-auto min-w-0 text-left"
        >
          {/* Header Rule */}
          <div className="bg-[#1C1B19] border-b border-[#2C2A27] px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2 select-none">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A8A29E] truncate">
              <span className="size-2 bg-[#F0525B] inline-block shrink-0" />
              <span>ARCHITECTURE MONOGRAPH // VSCODE</span>
            </div>

            <button
              type="button"
              onClick={copyToClipboard}
              className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F2EFE9] hover:text-[#F0525B] px-2.5 py-1 border border-[#2C2A27] bg-[#141413] transition-colors shrink-0 cursor-pointer"
              title="Copy code to clipboard"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-[#F0525B]" />
                  <span className="text-[#F0525B]">{t("skills.copied")}</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" />
                  <span>{t("skills.copy")}</span>
                </>
              )}
            </button>
          </div>

          {/* File Tabs */}
          <div
            role="tablist"
            aria-label="Developer profile files"
            className="bg-[#181715] border-b border-[#2C2A27] flex items-center overflow-x-auto font-mono text-xs"
          >
            {(
              [
                { id: "json", label: "tech-stack.json" },
                { id: "tsx", label: "architecture.tsx" },
                { id: "config", label: "developer.config.ts" },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 border-r border-[#2C2A27] transition-colors shrink-0 cursor-pointer ${
                    active
                      ? "bg-[#141413] text-[#F0525B] border-t-2 border-t-[#F0525B]"
                      : "text-[#A8A29E] hover:text-[#F2EFE9]"
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Breadcrumb */}
          <div className="bg-[#141413] px-4 py-1.5 border-b border-[#2C2A27]/70 text-[11px] font-mono text-[#78716C] flex items-center gap-1.5">
            <span>src</span>
            <span>/</span>
            <span>modules</span>
            <span>/</span>
            <span className="text-[#F2EFE9]">
              {activeTab === "json"
                ? "tech-stack.json"
                : activeTab === "tsx"
                  ? "architecture.tsx"
                  : "developer.config.ts"}
            </span>
          </div>

          {/* Editor Body */}
          <div className="p-4 sm:p-6 overflow-x-auto bg-[#141413] font-mono text-xs sm:text-sm leading-relaxed max-h-[420px] overflow-y-auto min-w-0">
            <m.div
              key={activeTab}
              variants={
                shouldReduceMotion ? undefined : codeStreamContainerVariants
              }
              initial={shouldReduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="table w-full"
            >
              {highlightedLines}
            </m.div>
          </div>

          {/* Status Bar */}
          <div className="bg-[#1C1B19] border-t border-[#2C2A27] px-3 sm:px-4 py-1.5 flex items-center justify-between gap-2 text-[11px] font-mono text-[#A8A29E] select-none">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-[#F0525B]">
                <GitBranch className="size-3.5" />
                <span>main*</span>
              </span>
              <span className="hidden sm:inline text-[#A8A29E]">
                0 errors, 0 warnings
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="hidden md:inline text-[#78716C]">
                Ln {lineCount}, Col 1
              </span>
              <span className="hidden sm:inline">UTF-8</span>
              <span>{activeTab === "json" ? "JSON" : "TypeScript React"}</span>
              <span className="text-[#F0525B]">Prettier</span>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
