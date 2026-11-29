"use client";

import * as React from "react";
import { m, useReducedMotion, type Variants } from "framer-motion";
import {
  Copy,
  Check,
  FileCode,
  FileJson,
  Code2,
  GitBranch,
  CheckCircle,
  Sparkles,
} from "lucide-react";
import { useI18n } from "@/context/language-context";

type TabKey = "json" | "tsx" | "config";

const JSON_CODE = `{
  "developer": {
    "name": "Mohamed Marzouk",
    "role": "Junior Frontend Engineer",
    "focus": ["Real-Time Architecture", "High-Performance Systems", "B2B SaaS"],
    "experienceYears": 5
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
  "status": "Available for Work"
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
      <WebSockets stream="binary-telemetry" latency="<30ms" />
    </NextApp>
  );
}`;

const CONFIG_CODE = `export const DeveloperConfig = {
  profile: {
    handle: "@MMarzoo",
    title: "Junior Frontend Engineer",
    stack: ["TypeScript", "Next.js", "Tailwind CSS", "Redux Toolkit", "WebSockets", "Framer Motion", "shadcn/ui"],
    methodologies: ["CI/CD", "Design Tokens", "Agile", "Test-Driven Development"]
  },
  performanceStandards: {
    lighthouseScore: 98,
    firstContentfulPaint: "<0.8s",
    largestContentfulPaint: "<1.2s",
    cumulativeLayoutShift: 0.01
  }
} as const;`;

const SKILL_PILLS = [
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "Redux Toolkit",
  "WebSockets",
  "Framer Motion",
  "shadcn/ui",
  "React 19",
  "Node.js",
  "Socket.io",
  "Strapi CMS",
] as const;

// Hoisted module-scope regexes to avoid per-render compilation overhead
const JSON_TOKEN_REGEX =
  /("(?:\\.|[^"\\])*"\s*:)|("(?:\\.|[^"\\])*")|(\b(?:true|false|null)\b)|(-?\b\d+(?:\.\d+)?\b)|([{}[\],:])|(\s+)|([^"{}[\],:\s]+)/g;

const CODE_TOKEN_REGEX =
  /('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")|(<\/?\w+|\/?>)|(\b(?:import|export|from|interface|const|default|function|return|as)\b)|(\b(?:string|boolean|number)\b)|(\b(?:true|false)\b)|(\b\d+(?:\.\d+)?\b)|([{}()[\];:,.<>=|!&]+)|(\s+)|([A-Za-z_$][A-Za-z0-9_$]*)|(.)/g;

const codeStreamContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.032,
      delayChildren: 0.08,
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
        <span key={`${key}-k`} className="text-sky-400 dark:text-sky-300">
          {keyText}
        </span>
      );
      elements.push(
        <span key={`${key}-c`} className="text-zinc-400">
          {colonText}
        </span>
      );
    } else if (jsonString) {
      elements.push(
        <span key={key} className="text-emerald-400 dark:text-emerald-300">
          {jsonString}
        </span>
      );
    } else if (jsonBool) {
      elements.push(
        <span
          key={key}
          className="text-amber-400 dark:text-amber-300 font-semibold"
        >
          {jsonBool}
        </span>
      );
    } else if (jsonNum) {
      elements.push(
        <span key={key} className="text-amber-400 dark:text-amber-300">
          {jsonNum}
        </span>
      );
    } else if (jsonPunct) {
      elements.push(
        <span key={key} className="text-zinc-400">
          {jsonPunct}
        </span>
      );
    } else if (whitespace) {
      elements.push(<span key={key}>{whitespace}</span>);
    } else if (other) {
      elements.push(
        <span key={key} className="text-zinc-300 dark:text-zinc-200">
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
        <span key={key} className="text-emerald-400 dark:text-emerald-300">
          {str}
        </span>
      );
    } else if (jsxTag) {
      elements.push(
        <span key={key} className="text-sky-400 dark:text-sky-300">
          {jsxTag}
        </span>
      );
    } else if (keyword) {
      elements.push(
        <span
          key={key}
          className="text-purple-400 dark:text-purple-300 font-semibold"
        >
          {keyword}
        </span>
      );
    } else if (typeName) {
      elements.push(
        <span key={key} className="text-amber-400 dark:text-amber-300">
          {typeName}
        </span>
      );
    } else if (boolVal || numVal) {
      elements.push(
        <span key={key} className="text-amber-400 dark:text-amber-300">
          {full}
        </span>
      );
    } else if (punct) {
      elements.push(
        <span key={key} className="text-zinc-400">
          {punct}
        </span>
      );
    } else if (whitespace) {
      elements.push(<span key={key}>{whitespace}</span>);
    } else if (ident) {
      elements.push(
        <span key={key} className="text-zinc-200">
          {ident}
        </span>
      );
    } else if (other) {
      elements.push(
        <span key={key} className="text-zinc-300">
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
  const [activeTab, setActiveTab] = React.useState<TabKey>("json");
  const [copied, setCopied] = React.useState(false);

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
          className="table-row hover:bg-zinc-800/35 transition-colors"
        >
          <span className="table-cell select-none text-right pr-4 text-zinc-500 font-mono text-[11px] sm:text-xs opacity-60 w-8">
            {idx + 1}
          </span>
          <span className="table-cell font-mono text-xs sm:text-[13px] text-zinc-300 dark:text-zinc-200 whitespace-pre">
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
                className="inline-block w-[7px] h-3.5 ml-1 bg-sky-400 align-middle rounded-[2px]"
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
    <section id="skills" className="py-14 sm:py-16 lg:py-22 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <Sparkles className="size-3.5" />
            <span>{t("skills.badge")}</span>
          </m.div>

          <m.h2
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground mb-3"
          >
            {t("skills.title")}
          </m.h2>

          <m.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.14, ease: "easeOut" }}
            className="text-sm sm:text-base text-muted-foreground"
          >
            {t("skills.subtitle")}
          </m.p>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 max-w-4xl mx-auto">
          {SKILL_PILLS.map((skill, index) => (
            <m.div
              key={skill}
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(index * 0.03, 0.3), duration: 0.3 }}
              className="px-3 py-1 rounded-xl text-xs sm:text-[13px] font-medium border border-border/70 bg-card/55 backdrop-blur-sm hover:border-primary/50 hover:bg-primary/5 transition-colors cursor-default shadow-xs"
            >
              {skill}
            </m.div>
          ))}
        </div>

        {/* macOS VS Code Window (always LTR for authentic code layout) */}
        <m.div
          dir="ltr"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="rounded-2xl border border-zinc-700/80 dark:border-zinc-800 bg-[#18181b] shadow-2xl overflow-hidden max-w-5xl mx-auto min-w-0 text-left"
        >
          {/* VS Code Title Bar */}
          <div className="bg-[#121215] border-b border-zinc-800 px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2 select-none">
            <div className="flex items-center gap-2 shrink-0">
              <span className="size-3 rounded-full bg-[#ff5f56] border border-[#e0443e] inline-block shadow-xs" />
              <span className="size-3 rounded-full bg-[#ffbd2e] border border-[#dea123] inline-block shadow-xs" />
              <span className="size-3 rounded-full bg-[#27c93f] border border-[#1aab29] inline-block shadow-xs" />
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-zinc-400 truncate">
              <Code2 className="size-3.5 text-sky-400 shrink-0" />
              <span>mohamed-marzouk — visual-studio-code</span>
            </div>

            <button
              type="button"
              onClick={copyToClipboard}
              className="flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white px-2.5 py-1 rounded-md bg-zinc-800/80 hover:bg-zinc-700 transition-colors border border-zinc-700/60 shrink-0 cursor-pointer"
              title="Copy code to clipboard"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-emerald-400" />
                  <span className="text-emerald-400">{t("skills.copied")}</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" />
                  <span>{t("skills.copy")}</span>
                </>
              )}
            </button>
          </div>

          {/* VS Code Tabs Bar */}
          <div
            role="tablist"
            aria-label="Developer profile files"
            className="bg-[#1e1e24] border-b border-zinc-800 flex items-center overflow-x-auto text-xs font-mono"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "json"}
              onClick={() => setActiveTab("json")}
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-2.5 border-r border-zinc-800 transition-colors shrink-0 cursor-pointer ${
                activeTab === "json"
                  ? "bg-[#18181b] text-sky-400 border-t-2 border-t-sky-400"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
              }`}
            >
              <FileJson className="size-4 text-amber-400" />
              <span>tech-stack.json</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "tsx"}
              onClick={() => setActiveTab("tsx")}
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-2.5 border-r border-zinc-800 transition-colors shrink-0 cursor-pointer ${
                activeTab === "tsx"
                  ? "bg-[#18181b] text-sky-400 border-t-2 border-t-sky-400"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
              }`}
            >
              <FileCode className="size-4 text-sky-400" />
              <span>architecture.tsx</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "config"}
              onClick={() => setActiveTab("config")}
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-2.5 border-r border-zinc-800 transition-colors shrink-0 cursor-pointer ${
                activeTab === "config"
                  ? "bg-[#18181b] text-sky-400 border-t-2 border-t-sky-400"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
              }`}
            >
              <FileCode className="size-4 text-indigo-400" />
              <span>developer.config.ts</span>
            </button>
          </div>

          {/* Breadcrumb line */}
          <div className="bg-[#18181b] px-4 py-1.5 border-b border-zinc-800/60 text-[11px] font-mono text-zinc-500 flex items-center gap-1.5">
            <span>src</span>
            <span>&gt;</span>
            <span>modules</span>
            <span>&gt;</span>
            <span className="text-zinc-300">
              {activeTab === "json"
                ? "tech-stack.json"
                : activeTab === "tsx"
                  ? "architecture.tsx"
                  : "developer.config.ts"}
            </span>
          </div>

          {/* Editor Body with Sequentially Revealed Syntax Highlighting */}
          <div className="p-3.5 sm:p-6 overflow-x-auto bg-[#18181b] text-zinc-100 font-mono text-xs sm:text-sm leading-relaxed max-h-[420px] overflow-y-auto min-w-0">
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

          {/* VS Code Status Bar */}
          <div className="bg-[#0f0f12] border-t border-zinc-800 px-3 sm:px-4 py-1.5 flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-400 select-none">
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="flex items-center gap-1.5 text-sky-400">
                <GitBranch className="size-3.5" />
                <span>main*</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-emerald-400">
                <CheckCircle className="size-3" />
                <span>0 errors, 0 warnings</span>
              </span>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <span className="hidden md:inline text-zinc-500">
                Ln {lineCount}, Col 1
              </span>
              <span className="hidden sm:inline">UTF-8</span>
              <span>{activeTab === "json" ? "JSON" : "TypeScript React"}</span>
              <span className="text-emerald-400">Prettier ✓</span>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
