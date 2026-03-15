import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: "Maio Roxo | Conscientização TPB",
  description: "Juntos pelo Transtorno de Personalidade Borderline. Compreender para acolher.",
  keywords: ["Maio Roxo", "Borderline", "TPB", "Transtorno de Personalidade", "Saúde Mental", "Apoio Emocional"],
  authors: [{ name: "Mary Lopes" }],
  openGraph: {
    title: "Maio Roxo | Conscientização TPB",
    description: "Compreender para acolher. Mês de Conscientização sobre o Transtorno de Personalidade Borderline.",
    images: ["/assets/banner_enhanced.png"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "HealthTopic",
    "name": "Transtorno de Personalidade Borderline",
    "alternateName": "TPB",
    "description": "O Transtorno de Personalidade Borderline (TPB) é uma condição de saúde mental caracterizada por instabilidade emocional.",
    "about": {
      "@type": "Event",
      "name": "Maio Roxo",
      "description": "Mês de Conscientização sobre o Transtorno de Personalidade Borderline no Brasil."
    },
    "author": {
      "@type": "Person",
      "name": "Mariana Frizanco"
    }
  };

  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className={`${inter.variable} ${outfit.variable} font-sans overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
