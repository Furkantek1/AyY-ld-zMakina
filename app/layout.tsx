import type React from "react"
import type { Metadata } from "next"
import { Inter, Roboto } from "next/font/google"
import "./globals.css"
import ScrollToTop from "@/components/scroll-to-top"

// Daha kurumsal font kombinasyonu
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const roboto = Roboto({
  weight: ["300", "400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Ayyıldız Makina - Endüstriyel Çözümler | CNC Torna, Raylı Sistemler, Yük Vagonları",
  description:
    "1992'den bugüne İstanbul'da endüstriyel üretim ve makina sektöründe hizmet veren Ayyıldız Makina. CNC torna & freze, raylı sistemler, yük vagonları, yedek parça üretimi ve kaynak hizmetleri. ISO 9001 kalite sertifikalı, 7/24 teknik destek.",
  keywords: [
    "ayyıldız makina",
    "cnc torna",
    "cnc freze",
    "raylı sistemler",
    "yük vagonları",
    "yedek parça üretimi",
    "kaynak hizmetleri",
    "endüstriyel makina",
    "istanbul makina",
    "ümraniye makina",
    "dudullu osb",
    "imes sanayi sitesi",
    "hassas işleme",
    "metro ray sistemi",
    "tramvay ray sistemi",
    "endüstriyel çözümler",
    "makina imalatı",
    "sanayi makinaları",
    "otomotiv yedek parça",
    "cnc işleme merkezi",
    "torna tezgahı",
    "freze tezgahı",
    "kaynak makinası",
    "endüstriyel kaynak",
    "tig kaynak",
    "mig kaynak",
    "elektrik kaynağı",
    "hassas ölçü toleransı",
    "seri üretim",
    "özel tasarım",
    "iso 9001",
    "kalite sertifikası",
    "teknik destek",
    "makina bakımı",
    "endüstriyel tamir",
    "makina modernizasyonu",
  ],
  authors: [{ name: "Ayyıldız Makina" }],
  creator: "Ayyıldız Makina",
  publisher: "Ayyıldız Makina",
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
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://ayyildizmakina.com",
    siteName: "Ayyıldız Makina",
    title: "Ayyıldız Makina - Endüstriyel Çözümler | CNC Torna, Raylı Sistemler",
    description:
      "1992'den bugüne İstanbul'da endüstriyel üretim ve makina sektöründe hizmet veren Ayyıldız Makina. CNC torna & freze, raylı sistemler, yük vagonları, yedek parça üretimi.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ayyıldız Makina - Endüstriyel Çözümler",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayyıldız Makina - Endüstriyel Çözümler",
    description:
      "CNC torna & freze, raylı sistemler, yük vagonları, yedek parça üretimi. İstanbul'da 32 yıllık deneyim.",
    images: ["/twitter-image.jpg"],
  },
  alternates: {
    canonical: "https://ayyildizmakina.com",
  },
  other: {
    "geo.region": "TR-34",
    "geo.placename": "İstanbul",
    "geo.position": "41.0082;28.9784",
    ICBM: "41.0082, 28.9784",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" className={`${inter.variable} ${roboto.variable}`}>
      <head>
        <link rel="canonical" href="https://ayyildizmakina.com" />
        <meta name="geo.region" content="TR-34" />
        <meta name="geo.placename" content="İstanbul, Ümraniye" />
        <meta name="geo.position" content="41.0082;28.9784" />
        <meta name="ICBM" content="41.0082, 28.9784" />
        <meta name="format-detection" content="telephone=yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Ayyıldız Makina",
              description: "Endüstriyel üretim ve makina sektöründe hizmet veren firma",
              url: "https://ayyildizmakina.com",
              logo: "https://ayyildizmakina.com/logo.png",
              foundingDate: "1992",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Dudullu OSB, İmes Sanayi Sitesi D Blok 402. Sokak NO: 4",
                addressLocality: "Ümraniye",
                addressRegion: "İstanbul",
                postalCode: "34775",
                addressCountry: "TR",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+90-532-293-29-86",
                contactType: "customer service",
                availableLanguage: "Turkish",
              },
              sameAs: ["https://www.linkedin.com/company/ayyildiz-makina", "https://www.facebook.com/ayyildizmakina"],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Endüstriyel Hizmetler",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "CNC Torna ve Freze Hizmetleri",
                      description: "Hassas işleme teknolojileri ile yüksek kaliteli parça üretimi",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Raylı Sistemler",
                      description: "Metro, tramvay ve tren sistemleri için profesyonel çözümler",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Yük Vagonları",
                      description: "Endüstriyel taşımacılık için özel tasarlanmış yük vagonları",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Yedek Parça Üretimi",
                      description: "Endüstriyel makinalar için özel yedek parça üretimi",
                    },
                  },
                ],
              },
            }),
          }}
        />
      </head>
      <body className={`${roboto.className} font-roboto`}>
        <ScrollToTop />
        {children}
      </body>
    </html>
  )
}
