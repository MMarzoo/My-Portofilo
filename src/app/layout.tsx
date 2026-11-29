import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/context/language-context";

const geistSans = { variable: "--font-geist-sans" };
const geistMono = { variable: "--font-geist-mono" };

export const metadata: Metadata = {
  title: "Mohamed Marzouk | Junior Frontend Engineer",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mohamedmarzouk.dev",
    title: "Mohamed Marzouk | Junior Frontend Engineer",
    description:
      "Crafting Real-Time, Scalable, and High-Performance Web Applications.",
    siteName: "Mohamed Marzouk Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Marzouk | Junior Frontend Engineer",
    description:
      "Crafting Real-Time, Scalable, and High-Performance Web Applications.",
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
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background text-foreground flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
