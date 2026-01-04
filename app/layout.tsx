import { GoogleTagManager, GoogleAnalytics } from "@next/third-parties/google";
import { metadata, jsonLd } from "@/app/lib/metadata";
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

export { metadata };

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
      <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
      <GoogleAnalytics
        gaId={process.env.NEXT_PUBLIC_GA_ID || ""}
      />
    </html>
  );
}
