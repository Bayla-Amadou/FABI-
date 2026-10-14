# FABI Conciergerie

Site web premium pour **FABI Conciergerie** — conciergerie & location courte durée haut de gamme au Sénégal.

Construit avec **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS** et **Framer Motion**.

## Démarrage

```bash
npm install
npm run dev
```

Puis ouvrir [http://localhost:3000](http://localhost:3000).

## Structure

```
app/
  page.tsx                     # Accueil (hero slider, appartements, pourquoi FABI, services, propriétaires, CTA)
  apartments/page.tsx          # Catalogue des appartements
  apartments/[slug]/page.tsx   # Fiche détaillée + formulaire de réservation
  services/page.tsx            # Services voyageurs (transferts, chef, excursions…)
  proprietaires/page.tsx       # Espace propriétaires + formulaire
  contact/page.tsx             # Contact
components/
  Navbar, Footer, Logo, HeroSlider, ApartmentCard, Gallery,
  BookingSidebar, OwnerForm, WhatsAppButton, Reveal, SectionHeader, PageHero
lib/
  site.ts                      # Configuration (contacts, WhatsApp, navigation)
  apartments.ts                # Données des appartements (à remplacer par un CMS)
```

## Charte

- Bleu profond `night` · Ivoire `ivory` · Beige `sand` · Or `gold`
- Typographie : Cormorant Garamond (display) + Inter (sans)
- Animations douces au scroll (framer-motion), hover premium, hero slider auto

## Contenu

3 appartements exemples inclus dans `lib/apartments.ts` (Almadies, Corniche, Saly).
Les images utilisent Unsplash — remplacer par vos vrais visuels.

## À personnaliser

- `lib/site.ts` : téléphone, WhatsApp, email, adresse, réseaux sociaux
- `lib/apartments.ts` : catalogue réel
- Backend d'envoi des formulaires (actuellement stub client)
