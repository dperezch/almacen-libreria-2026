import { GoogleTagManager, GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
 title: {
    default: "Almacén y Librería La Familia | Calama, Chile",
    template: "%s | La Familia Calama",
  },
  description:
    "Tu almacén y librería de confianza en Calama. Abarrotes, congelados, bebidas, artículos de oficina, escolares y servicios de impresión.",
  keywords: ["almacén", "librería", "Calama", "abarrotes", "artículos de oficina", "artículos escolares", "fotocopias", "impresión", "Chile"],
  authors: [{ name: "Almacén y Librería La Familia" }],
  creator: "Almacén y Librería La Familia",
  publisher: "Almacén y Librería La Familia",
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
    locale: "es_CL",
    url: "https://www.almacenlafamilia.com",
    siteName: "La Familia Calama",
    title: "Almacén y Librería La Familia | Calama, Chile",
    description:
      "Tu almacén y librería de confianza en Calama. Abarrotes, artículos de oficina, escolares y servicios de impresión.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Almacén y Librería La Familia Calama",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Almacén y Librería La Familia | Calama, Chile",
    description:
      "Tu almacén y librería de confianza en Calama. Abarrotes, artículos de oficina, escolares y servicios de impresión.",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "tu-codigo-de-verificacion-google",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL">
      <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID || ""} />
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
      <GoogleAnalytics
        gaId={process.env.NEXT_PUBLIC_GA_ID || ""}
      />
    </html>
  );
}
