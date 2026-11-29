import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/context/language-context";
import { MotionProvider } from "@/components/motion-provider";

const frauncesDisplay = localFont({
  src: [
    {
      path: "./fonts/Fraunces-Variable.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/Fraunces-ItalicVariable.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-fraunces",
  display: "swap",
});

const geistSans = localFont({
  src: "./fonts/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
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
  title: "Mohamed Marzouk | Frontend Engineer — Editorial Portfolio",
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
      className={`${frauncesDisplay.variable} ${geistSans.variable} ${geistMono.variable}`}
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
