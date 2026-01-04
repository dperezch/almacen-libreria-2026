import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.almacenlafamilia.com"),
  title: {
    default: "Almacén y Librería La Familia | Calama, Chile",
    template: "%s | La Familia Calama",
  },
  description:
    "Tu almacén y librería de confianza en Calama. Abarrotes, congelados, bebidas, artículos de oficina, escolares y servicios de impresión.",
  keywords: [
    "almacén Calama",
    "librería Calama",
    "abarrotes Calama",
    "artículos de oficina Calama",
    "artículos escolares Calama",
    "fotocopias Calama",
    "impresión Calama",
    "almacén La Familia",
    "Chile",
  ],
  authors: [{ name: "Almacén y Librería La Familia" }],
  creator: "Almacén y Librería La Familia",
  publisher: "Almacén y Librería La Familia",
  category: "business",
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
        url: "/og.png",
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
    images: ["/og.png"],
  },
  alternates: {
    canonical: "https://www.almacenlafamilia.com",
  },
  verification: {
    google: "tu-codigo-de-verificacion-google",
  },
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  "@id": "https://www.almacenlafamilia.com/#store",
  name: "Almacén y Librería La Familia",
  alternateName: "La Familia Calama",
  description:
    "Almacén y librería en Calama con abarrotes, artículos de oficina, escolares y servicios de impresión.",
  url: "https://www.almacenlafamilia.com",
  telephone: "+56-938827045",
  email: "contacto@almacenlafamilia.com",
  priceRange: "$$",
  image: "https://www.almacenlafamilia.com/og.png",
  logo: "https://www.almacenlafamilia.com/logo.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle Hamburgo 3347",
    addressLocality: "Calama",
    addressRegion: "Antofagasta",
    postalCode: "1393242",
    addressCountry: "CL",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -22.44591,
    longitude: -68.93621,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "14:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "17:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "14:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "09:00",
      closes: "17:00",
    },
  ],
  paymentAccepted: "Cash, Credit Card, Debit Card",
  currenciesAccepted: "CLP",
  areaServed: {
    "@type": "City",
    name: "Calama",
  },
};