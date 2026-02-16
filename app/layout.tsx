import type React from "react"
import "@/app/globals.css"
import { Inter, Poppins } from "next/font/google"
import type { Metadata, Viewport } from "next"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
})

export const viewport: Viewport = {
  themeColor: "#1a4cda",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  title: {
    default: "Mehmet Gülhan | Web Geliştirici & Tasarımcı",
    template: "%s | Mehmet Gülhan",
  },
  description:
    "Mehmet Gülhan - Modern ve yaratıcı web çözümleri geliştiren tutkulu bir yazılım geliştiricisi. Next.js, React, TypeScript ve daha fazlası.",
  keywords: [
    "Mehmet Gülhan",
    "web geliştirici",
    "yazılım geliştirici",
    "frontend developer",
    "React",
    "Next.js",
    "TypeScript",
    "web tasarım",
    "mobil uygulama",
    "Türkiye",
  ],
  authors: [{ name: "Mehmet Gülhan", url: "https://mehmetgulhan.xyz" }],
  creator: "Mehmet Gülhan",
  metadataBase: new URL("https://mehmetgulhan.xyz"),
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://mehmetgulhan.xyz",
    siteName: "Mehmet Gülhan",
    title: "Mehmet Gülhan | Web Geliştirici & Tasarımcı",
    description:
      "Modern ve yaratıcı web çözümleri geliştiren tutkulu bir yazılım geliştiricisi.",
    images: [
      {
        url: "/modern-personal-website-design-with-purple-and-blu.png",
        width: 1200,
        height: 630,
        alt: "Mehmet Gülhan - Web Geliştirici",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mehmet Gülhan | Web Geliştirici & Tasarımcı",
    description:
      "Modern ve yaratıcı web çözümleri geliştiren tutkulu bir yazılım geliştiricisi.",
    images: ["/modern-personal-website-design-with-purple-and-blu.png"],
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
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-dark-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" className="scroll-smooth">
      <head>
        <link rel="canonical" href="https://mehmetgulhan.xyz" />
        <link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-purple-600 focus:px-4 focus:py-2 focus:text-white"
        >
          İçeriğe atla
        </a>
        {children}
      </body>
    </html>
  )
}
