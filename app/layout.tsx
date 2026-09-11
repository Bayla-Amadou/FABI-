import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: {
    default: "FABI Conciergerie — Séjours d'exception au Sénégal",
    template: "%s | FABI Conciergerie",
  },
  description:
    "FABI Conciergerie sélectionne, gère et sublime des appartements haut de gamme au Sénégal. Séjours sur-mesure pour voyageurs et gestion clé-en-main pour propriétaires.",
  keywords: [
    "conciergerie Sénégal",
    "location courte durée Dakar",
    "appartements Almadies",
    "gestion locative Sénégal",
    "Airbnb Dakar",
  ],
  openGraph: {
    title: "FABI Conciergerie — Séjours d'exception au Sénégal",
    description:
      "Appartements soigneusement sélectionnés et conciergerie premium au Sénégal.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
