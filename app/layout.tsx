import type { Metadata } from "next";
import { FloatingWhatsApp } from "@/app/components/FloatingWhatsApp";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grupo Cima | Concesionaria demo",
  description:
    "Catalogo de vehiculos 0km y usados con financiacion, fichas completas, sucursales y contacto directo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR" className="h-full scroll-smooth antialiased">
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
