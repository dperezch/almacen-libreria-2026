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
  title: "Almacén y Librería La Familia, Calama, Chile.",
  description:
    "Almacén y Librería La Familia, abarrotes, congelados, bebidas, artículos de oficina, artículos escolares, artículos de librería, servicios de impresión, servicios de escaneado, fotocopias, plastificado, anillado, certificados laborales.  Estamos ubicados en la ciudad de Calama, Chile.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
