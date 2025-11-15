import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Antivirais - O Futuro da Medicina",
  description: "Descubra como os medicamentos antivirais revolucionam o combate a vírus como HIV, COVID-19, Herpes e Hepatites",
  keywords: "antivirais, vírus, medicamentos, HIV, COVID-19, herpes, hepatite, medicina",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
