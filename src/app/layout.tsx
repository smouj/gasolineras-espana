import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gasolineras España · Precios de Carburantes en Tiempo Real",
  description: "Panel interactivo con los precios de carburantes de todas las gasolineras de España. Filtra por combustible, provincia, municipio o marca. Datos oficiales del Ministerio para la Transición Ecológica.",
  keywords: ["gasolineras", "España", "carburantes", "precios", "gasolina", "gasóleo", "combustible", "mapa"],
  authors: [{ name: "Panel Gasolineras España" }],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2322d3ee' stroke-width='2'><path d='M3 22V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16'/><path d='M15 22V10a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2'/><path d='M7 12h4'/></svg>",
  },
  openGraph: {
    title: "Gasolineras España · Precios de Carburantes",
    description: "Mapa interactivo con precios de gasolina y gasóleo en España",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gasolineras España",
    description: "Precios de carburantes en tiempo real",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
