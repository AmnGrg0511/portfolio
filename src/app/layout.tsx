import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { profile } from "@/content/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // og:image URLs do NOT get basePath applied — fold it in here instead
  metadataBase: new URL("https://amngrg0511.github.io/portfolio"),
  title: "Aman Garg — Portfolio",
  description:
    "Optimizing silicon power at Siemens EDA by day, building AI coding agents by night — competitive programmer at heart.",
  icons: {
    // basePath is NOT auto-applied to metadata icon URLs — spell it out
    // (must match next.config.ts basePath; see AGENTS.md)
    icon: [
      { url: "/portfolio/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/portfolio/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/portfolio/favicon.ico" },
    ],
    apple: "/portfolio/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0c" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: "https://amngrg0511.github.io/portfolio",
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: "Siemens EDA" },
  address: { "@type": "PostalAddress", addressLocality: "Faridabad", addressCountry: "IN" },
  sameAs: profile.socials.map((s) => s.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <a
          href="#about"
          className="skip-link"
        >
          Skip to content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
