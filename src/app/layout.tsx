import type { Metadata, Viewport } from "next";
import { Arimo, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL, PORTFOLIO_URL, GITHUB_URL } from "@/data/content";
import { AppearanceProvider } from "@/components/providers/AppearanceProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";

const arimo = Arimo({
  subsets: ["latin", "latin-ext"],
  variable: "--font-arimo",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jetbrains",
  display: "swap",
});

const title = "AuroraMP — Pure-Rust music player for desktop & Android";
const description =
  "A local-first, pure-Rust music player for Linux, Windows, macOS, and Android. Six themes, Liquid Glass and Audio Terminal interfaces, synced lyrics, and PIN-free LAN PC Remote.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s · AuroraMP",
  },
  description,
  applicationName: "AuroraMP",
  keywords: [
    "AuroraMP",
    "music player",
    "Rust music player",
    "Linux music player",
    "Android music player",
    "synced lyrics",
    "LAN remote",
    "iced",
    "wgpu",
    "open source",
    "m1nem",
  ],
  authors: [{ name: "m1nem", url: PORTFOLIO_URL }],
  creator: "m1nem",
  publisher: "m1nem",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "AuroraMP",
    title,
    description,
    locale: "en_US",
    alternateLocale: ["pl_PL"],
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "AuroraMP desktop app in the Ultraviolet Liquid Glass theme",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "github:repo": GITHUB_URL,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0e0a",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${arimo.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen antialiased">
        <AppearanceProvider>
          <MotionProvider>{children}</MotionProvider>
        </AppearanceProvider>
      </body>
    </html>
  );
}
