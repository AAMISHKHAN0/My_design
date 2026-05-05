import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Elara Voss | Fashion & Lifestyle",
  description:
    "Elara Voss — Luxury fashion and lifestyle influencer. Exclusive content, brand collaborations, and curated style.",
  keywords: ["fashion influencer", "lifestyle", "luxury", "Elara Voss", "brand collaborations"],
  openGraph: {
    title: "Elara Voss | Fashion & Lifestyle",
    description: "Luxury fashion and lifestyle influencer. Exclusive content and brand collaborations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('theme');
                const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
                if (theme === 'light' || (!theme && prefersLight)) {
                  document.documentElement.classList.add('light');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-text-primary">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
