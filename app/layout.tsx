import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: {
    default: "FABI Conciergerie — L'art de vous accompagner",
    template: "%s | FABI Conciergerie",
  },
  description:
    "FABI Conciergerie, basée à Dakar, accompagne voyageurs et propriétaires au Sénégal. Location d'appartements, transfert aéroport, chauffeur privé et gestion locative haut de gamme.",
  keywords: [
    "conciergerie Dakar",
    "location courte durée Sénégal",
    "appartements Almadies",
    "gestion locative Sénégal",
    "FABI Conciergerie",
  ],
  openGraph: {
    title: "FABI Conciergerie — L'art de vous accompagner",
    description:
      "Voyageurs et propriétaires : proximité, fiabilité, excellence à Dakar.",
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600;700&display=swap"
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
