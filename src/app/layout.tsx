import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/context/language-context";
import { MotionProvider } from "@/components/motion-provider";

const spaceGrotesk = localFont({
  src: [
    {
      path: "./fonts/space-grotesk-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/space-grotesk-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/space-grotesk-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: true,
});

const geistSans = localFont({
  src: "./fonts/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
  preload: true,
});

const geistMono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const ibmPlexArabic = localFont({
  src: [
    {
      path: "./fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mohamedmarzouk.dev";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F4EF" },
    { media: "(prefers-color-scheme: dark)", color: "#141413" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mohamed Marzouk | Frontend Engineer",
  description:
    "Frontend Engineer crafting Real-Time, Scalable, and High-Performance Web Applications with React, Next.js, and WebSockets.",
  keywords: [
    "Mohamed Marzouk",
    "Frontend Engineer",
    "Junior Frontend Developer",
    "Next.js",
    "React",
    "TypeScript",
    "WebSockets",
    "Tailwind CSS",
    "Redux Toolkit",
    "B2B SaaS",
  ],
  authors: [{ name: "Mohamed Marzouk", url: "https://github.com/MMarzoo" }],
  creator: "Mohamed Marzouk",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_EG"],
    url: "/",
    title: "Mohamed Marzouk | Frontend Engineer",
    description:
      "Crafting Real-Time, Scalable, and High-Performance Web Applications with React, Next.js, and WebSockets.",
    siteName: "Mohamed Marzouk Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Marzouk | Frontend Engineer",
    description:
      "Crafting Real-Time, Scalable, and High-Performance Web Applications with React, Next.js, and WebSockets.",
    creator: "@MMarzoo",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${geistSans.variable} ${geistMono.variable} ${ibmPlexArabic.variable}`}
    >
      <body className="antialiased min-h-screen bg-background text-foreground flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <MotionProvider>{children}</MotionProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
