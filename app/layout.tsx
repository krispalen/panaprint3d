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
  title:
    "PanaPrint3D | Impressão 3D em Dourados MS | Personalizados e Projetos",
  description:
    "Impressão 3D em Dourados-MS. Chaveiros, presentes personalizados, brinquedos, brindes empresariais, protótipos e peças sob medida. Solicite seu orçamento.",
  verification: {
    google: "OSr4UsqSEyXO42UDwh8BF-nzWHMavvGJfHo8cQkz7Fo",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
