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
  residenceAmenities?: string[];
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
  /** If true, the online booking + payment flow is enabled. */
  bookable?: boolean;
};

export const apartments: Apartment[] = [
  {
    slug: "f2-mamelles-residence-ecrin",
    name: "F2 Résidence Écrin",
    neighborhood: "Les Mamelles",
    city: "Dakar",
    price: 40000,
    currency: "XOF",
    bedrooms: 1,
    bathrooms: 1,
    capacity: 2,
    surface: 55,
    tagline:
      "Résidence Écrin by Sablux — un F2 meublé lumineux, piscine et salle de sport au rez-de-chaussée.",
    description: [
      "Aux Mamelles, ce F2 meublé vous accueille avec une chambre confortable, un salon lumineux et une cuisine entièrement équipée avec espace repas.",
      "La résidence Écrin by Sablux dispose d'une piscine et d'une salle de sport au rez-de-chaussée, ainsi que d'une salle de séjour commune élégamment aménagée.",
      "Une adresse pour profiter de la capitale et de son littoral, dans un cadre résidentiel calme et sécurisé à quelques minutes de la Corniche.",
    ],
    amenities: [
      "1 chambre avec lit double",
      "Salon meublé",
      "Cuisine entièrement équipée",
      "Espace repas",
      "Salle de bain avec douche à l'italienne",
      "2 WC (dont un dans la salle de bain)",
      "Climatisation",
      "Wifi fibre haut débit",
      "Télévision",
      "Lave-linge",
      "Linge de maison fourni",
    ],
    residenceAmenities: [
      "Piscine au rez-de-chaussée",
      "Salle de sport",
      "Salle de séjour commune",
      "Sécurité 24/7",
      "Ascenseur",
    ],
    location: {
      label: "Les Mamelles, Dakar",
      description:
        "Une adresse pour profiter de la capitale et de son littoral. Un cadre agréable, résidentiel et calme pour votre séjour.",
    },
    images: [
      "/apartments/mamelles/1-salon.jpg",
      "/apartments/mamelles/2-salon-cuisine.jpg",
      "/apartments/mamelles/3-espace-repas.jpg",
      "/apartments/mamelles/4-cuisine.jpg",
      "/apartments/mamelles/5-chambre.jpg",
      "/apartments/mamelles/6-salle-de-bains.jpg",
      "/apartments/mamelles/7-salle-sejour-commune.jpg",
      "/apartments/mamelles/8-piscine.jpg",
      "/apartments/mamelles/9-residence.jpg",
    ],
    featured: true,
    bookable: true,
    checkInTime: "15:00",
    checkOutTime: "11:00",
    cleaningFee: 15000,
    minNights: 2,
    unavailable: [
      { from: "2026-10-20", to: "2026-10-25" },
      { from: "2026-11-10", to: "2026-11-14" },
      { from: "2026-12-22", to: "2027-01-04" },
    ],
  },
  {
    slug: "f2-ngor-residences-oceans",
    name: "F2 Résidences Océans",
    neighborhood: "Ngor, Résidences Océans",
    city: "Dakar",
    price: 45000,
    currency: "XOF",
    bedrooms: 1,
    bathrooms: 1,
    capacity: 2,
    surface: 60,
    tagline:
      "Résidences Océans — un F2 meublé raffiné, piscine et salle de sport en terrasse avec vue dégagée.",
    description: [
      "À Ngor, aux Résidences Océans, ce F2 meublé associe une chambre confortable, un salon soigné et une cuisine ouverte équipée avec espace repas.",
      "Profitez de la piscine et de la salle de sport situées sur la terrasse de la résidence — une vue dégagée et un cadre de détente privilégié.",
      "Un quartier résidentiel prisé, à deux pas de la plage de Ngor, de la Pointe des Almadies et des meilleures tables de Dakar.",
    ],
    amenities: [
      "1 chambre avec lit double",
      "Salon meublé & TV avec Netflix",
      "Cuisine ouverte entièrement équipée",
      "Espace repas",
      "Salle de bain élégante",
      "2 WC (dont un dans la salle de bain)",
      "Climatisation",
      "Wifi fibre haut débit",
      "Lave-linge",
      "Linge de maison premium",
      "Dressing",
    ],
    residenceAmenities: [
      "Piscine en terrasse",
      "Salle de sport",
      "Terrasse aménagée",
      "Sécurité 24/7",
      "Ascenseur",
    ],
    location: {
      label: "Ngor, Résidences Océans",
      description:
        "Secteur résidentiel de Ngor. Un cadre agréable à proximité de la plage, de la Pointe des Almadies et des meilleures adresses de Dakar.",
    },
    images: [
      "/apartments/ngor/1-salon.jpg",
      "/apartments/ngor/2-salon-cuisine.jpg",
      "/apartments/ngor/3-cuisine.jpg",
      "/apartments/ngor/4-cuisine-rangements.jpg",
      "/apartments/ngor/5-chambre.jpg",
      "/apartments/ngor/6-chambre-dressing.jpg",
      "/apartments/ngor/7-chambre-balcon.jpg",
      "/apartments/ngor/8-salle-de-bains.jpg",
      "/apartments/ngor/9-terrasse.jpg",
      "/apartments/ngor/10-piscine.jpg",
    ],
    featured: true,
    bookable: true,
    checkInTime: "15:00",
    checkOutTime: "11:00",
    cleaningFee: 15000,
    minNights: 2,
    unavailable: [
      { from: "2026-10-18", to: "2026-10-22" },
      { from: "2026-11-05", to: "2026-11-12" },
      { from: "2026-12-18", to: "2027-01-05" },
    ],
  },
];

export const findApartment = (slug: string) =>
  apartments.find((a) => a.slug === slug);

export const formatXOF = (value: number) =>
  new Intl.NumberFormat("fr-FR").format(value) + " FCFA";
