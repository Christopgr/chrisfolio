import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://christopalis.com";

export const viewport: Viewport = {
  themeColor: "#f5f3ee",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Chris Topalis — Software Engineer",
    template: "%s | Chris Topalis",
  },
  description:
    "Software engineer in Athens building financial APIs at Wealthyhood. Previously architected custom e-commerce platforms and ERP integrations at SLEED for Lacoste, Politeia, AntetokounBros, and Bodytalk.",
  keywords: [
    "Chris Topalis",
    "Software Engineer",
    "Full-Stack Engineer",
    "TypeScript",
    "React",
    "Next.js",
    ".NET 8",
    "MongoDB",
    "Athens",
    "Wealthyhood",
  ],
  authors: [{ name: "Chris Topalis", url: SITE_URL }],
  creator: "Chris Topalis",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Chris Topalis",
    title: "Chris Topalis — Software Engineer",
    description:
      "Software engineer in Athens building financial APIs at Wealthyhood and full-stack commerce infrastructure.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Chris Topalis — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chris Topalis — Software Engineer",
    description:
      "Software engineer in Athens building financial APIs at Wealthyhood and full-stack commerce infrastructure.",
    images: ["/opengraph-image"],
  },
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-3.5 focus:py-2 focus:bg-obsidian focus:text-paper focus:text-sm focus:rounded-md"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
