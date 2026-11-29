"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import {
  Copy,
  Check,
  FileCode,
  FileJson,
  Code2,
  FolderTree,
  GitBranch,
  CheckCircle,
  Bell,
  Sparkles,
} from "lucide-react";
import { useI18n } from "@/context/language-context";
import { Badge } from "@/components/ui/badge";

const codeStreamContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.15,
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
      duration: 0.22,
      ease: "easeOut",
    },
  },
};

type TabKey = "json" | "tsx" | "config";

export function SkillsVsCode() {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = React.useState<TabKey>("json");
  const [copied, setCopied] = React.useState(false);

  const jsonCode = `{
  "developer": {
    "name": "Mohamed Marzouk",
    "role": "Junior Frontend Engineer",
    "focus": ["Real-Time Architecture", "High-Performance Systems", "B2B SaaS"],
    "experienceYears": 5
  },
  "coreTechStack": {
    "languages": ["TypeScript", "JavaScript (ESNext)", "HTML5", "CSS3/SCSS"],
    "frameworks": ["Next.js 14+", "React 19", "Vite"],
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

  const tsxCode = `import React from 'react';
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

  const configCode = `export const DeveloperConfig = {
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

  const getCurrentCode = () => {
    switch (activeTab) {
      case "json":
        return jsonCode;
      case "tsx":
        return tsxCode;
      case "config":
        return configCode;
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(getCurrentCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Safe JSON line tokenizer returning React JSX elements
  const tokenizeJsonLine = (line: string, lineIndex: number): React.ReactNode => {
    const tokenRegex =
      /("(?:\\.|[^"\\])*"\s*:)|("(?:\\.|[^"\\])*")|(\b(?:true|false|null)\b)|(-?\b\d+(?:\.\d+)?\b)|([{}[\],:])|(\s+)|([^"{}[\],:\s]+)/g;

    const elements: React.ReactNode[] = [];
    let match: RegExpExecArray | null;
    let tokenIdx = 0;

    while ((match = tokenRegex.exec(line)) !== null) {
      const [full, jsonKey, jsonString, jsonBool, jsonNum, jsonPunct, whitespace, other] =
        match;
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

    if (elements.length === 0) {
      return <span key={`empty-${lineIndex}`}>&#160;</span>;
    }

    return elements;
  };

  // Safe TSX / TS line tokenizer returning React JSX elements
  const tokenizeCodeLine = (line: string, lineIndex: number): React.ReactNode => {
    const tokenRegex =
      /('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")|(<\/?\w+|\/?>)|(\b(?:import|export|from|interface|const|default|function|return|as)\b)|(\b(?:string|boolean|number)\b)|(\b(?:true|false)\b)|(\b\d+(?:\.\d+)?\b)|([{}()[\];:,.<>=|!&]+)|(\s+)|([A-Za-z_$][A-Za-z0-9_$]*)|(.)/g;

    const elements: React.ReactNode[] = [];
    let match: RegExpExecArray | null;
    let tokenIdx = 0;

    while ((match = tokenRegex.exec(line)) !== null) {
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

    if (elements.length === 0) {
      return <span key={`empty-${lineIndex}`}>&#160;</span>;
    }

    return elements;
  };

  const renderJsonHighlighting = (code: string) => {
    const lines = code.split("\n");
    return lines.map((line, idx) => (
      <motion.div
        key={`json-line-${idx}`}
        variants={codeLineVariants}
        className="table-row group/line hover:bg-zinc-800/30 transition-colors"
      >
        <span className="table-cell select-none text-end pe-4 text-zinc-500 font-mono text-xs opacity-60">
          {idx + 1}
        </span>
        <span className="table-cell font-mono text-xs sm:text-sm text-zinc-300 dark:text-zinc-200 whitespace-pre">
          {tokenizeJsonLine(line, idx)}
          {idx === lines.length - 1 && (
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block w-2 h-3.5 ms-1 bg-sky-400 align-middle rounded-xs"
              aria-hidden="true"
            />
          )}
        </span>
      </motion.div>
    ));
  };

  const renderCodeHighlighting = (code: string) => {
    const lines = code.split("\n");
    return lines.map((line, idx) => (
      <motion.div
        key={`code-line-${idx}`}
        variants={codeLineVariants}
        className="table-row group/line hover:bg-zinc-800/30 transition-colors"
      >
        <span className="table-cell select-none text-end pe-4 text-zinc-500 font-mono text-xs opacity-60">
          {idx + 1}
        </span>
        <span className="table-cell font-mono text-xs sm:text-sm text-zinc-300 dark:text-zinc-200 whitespace-pre">
          {tokenizeCodeLine(line, idx)}
          {idx === lines.length - 1 && (
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block w-2 h-3.5 ms-1 bg-sky-400 align-middle rounded-xs"
              aria-hidden="true"
            />
          )}
        </span>
      </motion.div>
    ));
  };

  return (
    <section id="skills" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4"
          >
            <Sparkles className="size-3.5" />
            <span>{t("skills.badge")}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4"
          >
            {t("skills.title")}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-muted-foreground"
          >
            {t("skills.subtitle")}
          </motion.p>
        </div>

        {/* Tech Stack Pills Carousel/Grid for Quick Overview */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10 max-w-4xl mx-auto">
          {[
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
          ].map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              className="px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium border border-border/70 bg-card/50 backdrop-blur-sm hover:border-primary/50 hover:bg-primary/5 transition-all cursor-default shadow-xs"
            >
              {skill}
            </motion.div>
          ))}
        </div>

        {/* macOS VS Code Window */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-zinc-700/80 dark:border-zinc-800 bg-[#18181b] shadow-2xl overflow-hidden max-w-5xl mx-auto"
        >
          {/* VS Code Title Bar */}
          <div className="bg-[#121215] border-b border-zinc-800 px-4 py-3 flex items-center justify-between select-none">
            {/* macOS Window Controls (Red, Yellow, Green) */}
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-[#ff5f56] border border-[#e0443e] inline-block shadow-xs" />
              <span className="size-3 rounded-full bg-[#ffbd2e] border border-[#dea123] inline-block shadow-xs" />
              <span className="size-3 rounded-full bg-[#27c93f] border border-[#1aab29] inline-block shadow-xs" />
            </div>

            {/* Window Title */}
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-zinc-400">
              <Code2 className="size-3.5 text-sky-400" />
              <span>mohamed-marzouk — visual-studio-code</span>
            </div>

            {/* Copy Button */}
            <button
              onClick={copyToClipboard}
              className="flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white px-2.5 py-1 rounded-md bg-zinc-800/80 hover:bg-zinc-700 transition-colors border border-zinc-700/60"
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
          <div className="bg-[#1e1e24] border-b border-zinc-800 flex items-center overflow-x-auto text-xs font-mono">
            <button
              onClick={() => setActiveTab("json")}
              className={`flex items-center gap-2 px-4 py-2.5 border-r border-zinc-800 transition-colors shrink-0 ${
                activeTab === "json"
                  ? "bg-[#18181b] text-sky-400 border-t-2 border-t-sky-400"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
              }`}
            >
              <FileJson className="size-4 text-amber-400" />
              <span>tech-stack.json</span>
            </button>

            <button
              onClick={() => setActiveTab("tsx")}
              className={`flex items-center gap-2 px-4 py-2.5 border-r border-zinc-800 transition-colors shrink-0 ${
                activeTab === "tsx"
                  ? "bg-[#18181b] text-sky-400 border-t-2 border-t-sky-400"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
              }`}
            >
              <FileCode className="size-4 text-sky-400" />
              <span>architecture.tsx</span>
            </button>

            <button
              onClick={() => setActiveTab("config")}
              className={`flex items-center gap-2 px-4 py-2.5 border-r border-zinc-800 transition-colors shrink-0 ${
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

          {/* Editor Body with Live Typewriter Sequence */}
          <div className="p-4 sm:p-6 overflow-x-auto bg-[#18181b] text-zinc-100 font-mono text-xs sm:text-sm leading-relaxed max-h-[460px] overflow-y-auto">
            <motion.div
              key={activeTab}
              variants={codeStreamContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="table w-full"
            >
              {activeTab === "json"
                ? renderJsonHighlighting(jsonCode)
                : renderCodeHighlighting(getCurrentCode())}
            </motion.div>
          </div>

          {/* VS Code Status Bar */}
          <div className="bg-[#0f0f12] border-t border-zinc-800 px-4 py-1.5 flex items-center justify-between text-[11px] font-mono text-zinc-400 select-none">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-sky-400">
                <GitBranch className="size-3.5" />
                <span>main*</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-emerald-400">
                <CheckCircle className="size-3" />
                <span>0 errors, 0 warnings</span>
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="hidden sm:inline">UTF-8</span>
              <span>{activeTab === "json" ? "JSON" : "TypeScript React"}</span>
              <span className="text-emerald-400">Prettier ✓</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
