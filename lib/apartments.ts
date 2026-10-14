export type Apartment = {
  slug: string;
  name: string;
  neighborhood: string;
  city: string;
  price: number; // XOF per night
  currency: "XOF";
  bedrooms: number;
  bathrooms: number;
  capacity: number;
  surface: number; // m2
  tagline: string;
  description: string[];
  amenities: string[];
  location: {
    label: string;
    description: string;
  };
  images: string[];
  featured?: boolean;
  /** Blocked date ranges (both bounds inclusive) in YYYY-MM-DD. */
  unavailable?: { from: string; to: string }[];
  /** Check-in time, 24h format (e.g. "15:00"). */
  checkInTime?: string;
  /** Check-out time, 24h format (e.g. "11:00"). */
  checkOutTime?: string;
  /** Optional cleaning fee in XOF (one-off). */
  cleaningFee?: number;
  /** Minimum nights required to book. */
  minNights?: number;
};

const U = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const apartments: Apartment[] = [
  {
    slug: "villa-lumiere-almadies",
    name: "Villa Lumière",
    neighborhood: "Almadies",
    city: "Dakar",
    price: 145000,
    currency: "XOF",
    bedrooms: 3,
    bathrooms: 2,
    capacity: 6,
    surface: 180,
    tagline:
      "Une résidence baignée de lumière à quelques pas de l'océan Atlantique.",
    description: [
      "Villa Lumière incarne l'art de vivre dakarois : volumes généreux, lignes épurées et matières nobles.",
      "Située dans le quartier prisé des Almadies, à deux minutes de la plage et des meilleures adresses de la capitale, cette résidence est pensée pour les voyageurs exigeants qui recherchent calme, confort et raffinement.",
      "Vous profiterez d'une terrasse privative avec vue partielle sur l'océan, d'une cuisine entièrement équipée et d'une décoration alliant élégance contemporaine et inspiration sénégalaise.",
    ],
    amenities: [
      "Wifi fibre haut débit",
      "Climatisation dans toutes les pièces",
      "Piscine partagée",
      "Cuisine entièrement équipée",
      "Terrasse avec vue",
      "Parking privé sécurisé",
      "Ménage inclus",
      "Linge de maison premium",
      "Télévision & Netflix",
      "Gardien 24/7",
    ],
    location: {
      label: "Almadies, Dakar",
      description:
        "Quartier résidentiel prisé, entre plages, restaurants gastronomiques et vie nocturne raffinée.",
    },
    images: [
      U("photo-1600585154340-be6161a56a0c"),
      U("photo-1600566753190-17f0baa2a6c3"),
      U("photo-1600607687939-ce8a6c25118c"),
      U("photo-1600585154526-990dced4db0d"),
      U("photo-1615874959474-d609969a20ed"),
      U("photo-1560448204-e02f11c3d0e2"),
    ],
    featured: true,
    checkInTime: "15:00",
    checkOutTime: "11:00",
    cleaningFee: 25000,
    minNights: 2,
    unavailable: [
      { from: "2026-10-18", to: "2026-10-24" },
      { from: "2026-11-02", to: "2026-11-05" },
      { from: "2026-11-14", to: "2026-11-20" },
      { from: "2026-12-20", to: "2027-01-05" },
    ],
  },
  {
    slug: "penthouse-corniche",
    name: "Penthouse Corniche",
    neighborhood: "Corniche Ouest",
    city: "Dakar",
    price: 210000,
    currency: "XOF",
    bedrooms: 3,
    bathrooms: 3,
    capacity: 6,
    surface: 220,
    tagline:
      "Un panorama à couper le souffle sur l'océan, en dernier étage d'une adresse confidentielle.",
    description: [
      "Perché en dernier étage d'une résidence gardée, le Penthouse Corniche déploie ses volumes face à l'immensité de l'Atlantique.",
      "Ici, tout est pensé pour la contemplation : baies vitrées panoramiques, terrasse enveloppante, décoration signée par des artisans dakarois et pièces d'art contemporaines africaines.",
      "Idéal pour un séjour d'exception, un long week-end en famille ou un déplacement professionnel de standing.",
    ],
    amenities: [
      "Vue panoramique océan",
      "Terrasse 60 m²",
      "Wifi fibre haut débit",
      "Climatisation réversible",
      "Cuisine chef entièrement équipée",
      "Machine Nespresso",
      "Piscine résidence",
      "Salle de sport",
      "Parking sécurisé",
      "Conciergerie dédiée",
    ],
    location: {
      label: "Corniche Ouest, Dakar",
      description:
        "Face à l'océan, à quelques minutes du Plateau, du Radisson et des meilleures tables de la ville.",
    },
    images: [
      U("photo-1502672260266-1c1ef2d93688"),
      U("photo-1560185007-cde436f6a4d0"),
      U("photo-1616486338812-3dadae4b4ace"),
      U("photo-1560185127-6ed189bf02f4"),
      U("photo-1522708323590-d24dbb6b0267"),
      U("photo-1600210492486-724fe5c67fb0"),
    ],
    featured: true,
    checkInTime: "15:00",
    checkOutTime: "11:00",
    cleaningFee: 25000,
    minNights: 2,
    unavailable: [
      { from: "2026-10-16", to: "2026-10-20" },
      { from: "2026-11-07", to: "2026-11-12" },
      { from: "2026-11-25", to: "2026-12-02" },
      { from: "2026-12-22", to: "2027-01-08" },
    ],
  },
  {
    slug: "suite-saly-oceane",
    name: "Suite Saly Océane",
    neighborhood: "Saly",
    city: "Mbour",
    price: 95000,
    currency: "XOF",
    bedrooms: 2,
    bathrooms: 2,
    capacity: 4,
    surface: 110,
    tagline:
      "Les pieds dans le sable, une parenthèse balnéaire à 80 km de Dakar.",
    description: [
      "Suite Saly Océane vous accueille dans une résidence sécurisée en bord de plage, cadre idéal pour un séjour balnéaire raffiné.",
      "La suite se distingue par sa terrasse plein sud, sa décoration lumineuse aux accents wax et son accès direct à la piscine et à la plage.",
      "Une option idéale pour les couples, familles et amis en quête de repos, de couchers de soleil et de fraîcheur atlantique.",
    ],
    amenities: [
      "Accès plage privée",
      "Piscine résidence",
      "Wifi fibre",
      "Climatisation",
      "Cuisine équipée",
      "Terrasse ensoleillée",
      "Parking privé",
      "Sécurité 24/7",
      "Kit de bienvenue",
      "Ménage mi-séjour",
    ],
    location: {
      label: "Saly, Petite Côte",
      description:
        "Station balnéaire emblématique du Sénégal — plages dorées, restaurants et activités nautiques.",
    },
    images: [
      U("photo-1505691938895-1758d7feb511"),
      U("photo-1582719478250-c89cae4dc85b"),
      U("photo-1554995207-c18c203602cb"),
      U("photo-1560448076-bbc7ac4e5c3e"),
      U("photo-1587985064135-0366536eab42"),
      U("photo-1522444195799-478538b28823"),
    ],
    featured: true,
    checkInTime: "15:00",
    checkOutTime: "11:00",
    cleaningFee: 25000,
    minNights: 2,
    unavailable: [
      { from: "2026-10-20", to: "2026-10-27" },
      { from: "2026-11-10", to: "2026-11-15" },
      { from: "2026-12-18", to: "2027-01-04" },
    ],
  },
];

export const findApartment = (slug: string) =>
  apartments.find((a) => a.slug === slug);

export const formatXOF = (value: number) =>
  new Intl.NumberFormat("fr-FR").format(value) + " FCFA";
