import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://christopalis.com";

export const viewport: Viewport = {
  themeColor: "#faf9f5",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Chris Topalis — Software Engineer",
    template: "%s | Chris Topalis",
  },
  description:
    "Software engineer in Athens working on the API layer and full-stack investment platform at Wealthyhood. Previously built e-commerce platforms and ERP integrations at SLEED.",
  keywords: [
    "Chris Topalis",
    "Software Engineer",
    "Full-Stack Engineer",
    "TypeScript",
    "React",
    "Next.js",
    ".NET",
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
      "Software engineer in Athens building fintech APIs at Wealthyhood. Previously architected e-commerce platforms and ERP integrations.",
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
      "Software engineer in Athens building fintech APIs at Wealthyhood. Previously architected e-commerce platforms and ERP integrations.",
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
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-3 focus:py-2 focus:bg-text focus:text-bg focus:text-sm focus:rounded"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
