import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk, Michroma } from "next/font/google";
import type { ReactNode } from "react";
import { DepthSlider } from "@/components/DepthSlider";
import { Ripples } from "@/components/Ripples";
import { content } from "@/content";
import { buildDepthInitScript } from "@/theme/depth";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const michroma = Michroma({
  variable: "--font-michroma",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://portfolio-website-cyan-two-39.vercel.app";

const { name, tagline } = content.site;
const defaultTitle = `${name} | ${tagline}`;
const defaultDescription = `${tagline}. ${content.site.status.text}.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: defaultTitle, template: `%s | ${name}` },
  description: defaultDescription,
  robots: { index: true, follow: true },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    type: "website",
    siteName: name,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${hankenGrotesk.variable} ${michroma.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: buildDepthInitScript() }} />
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="focus:bg-text focus:text-water-deep sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        {children}
        <DepthSlider />
        <Ripples />
      </body>
    </html>
  );
}
