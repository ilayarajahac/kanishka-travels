export type Service = {
  slug: string;
  title: string;
  icon: string;
  shortDesc: string;
  description: string;
  highlights: string[];
};

export const services: Service[] = [
  {
    slug: "airport-pickup",
    title: "Airport Pickup & Drop",
    icon: "Plane",
    shortDesc: "On-time airport transfers, 24/7 availability.",
    description:
      "Never miss a flight again. Our professional drivers track your flight status and ensure you reach the airport with time to spare. We serve all major airports.",
    highlights: ["Flight tracking", "24/7 availability", "Meet & greet service", "All airports covered"],
  },
  {
    slug: "outstation-trips",
    title: "Outstation Trips",
    icon: "MapPin",
    shortDesc: "Comfortable one-way and round trips to any destination.",
    description:
      "Plan your outstation journey with complete peace of mind. Our experienced drivers know all routes and ensure a safe, comfortable ride to your destination.",
    highlights: ["One-way & round trips", "Experienced drivers", "All routes covered", "Stops on request"],
  },
  {
    slug: "tour-packages",
    title: "Tour Packages",
    icon: "Map",
    shortDesc: "Curated travel packages to top Tamil Nadu destinations.",
    description:
      "Explore the best of Tamil Nadu and South India with our curated tour packages. From hill stations to temples, we plan every detail for you.",
    highlights: ["Customizable itineraries", "Hotel tie-ups", "Guide available", "Best routes"],
  },
  {
    slug: "corporate-travel",
    title: "Corporate Travel",
    icon: "Briefcase",
    shortDesc: "Reliable & professional transport for business needs.",
    description:
      "Dedicated corporate travel solutions for businesses. Monthly contracts, employee pick-up/drop, and executive travel — all handled professionally.",
    highlights: ["Monthly contracts", "Dedicated vehicles", "Invoicing support", "Executive class"],
  },
  {
    slug: "wedding-travel",
    title: "Wedding Travel",
    icon: "Heart",
    shortDesc: "Beautifully decorated vehicles for your special day.",
    description:
      "Make your wedding day even more special with our decorated vehicles. From bridal cars to guest transport, we manage all your wedding travel needs.",
    highlights: ["Vehicle decoration", "Baraat arrangements", "Guest transport", "Photography-friendly"],
  },
  {
    slug: "pilgrimage-tours",
    title: "Pilgrimage Tours",
    icon: "Star",
    shortDesc: "Peaceful, comfortable journeys to sacred destinations.",
    description:
      "Visit the most sacred temples and pilgrimage sites in Tamil Nadu and beyond with comfort and devotion. Special group rates available.",
    highlights: ["Group bookings", "Tempo Traveller available", "All major temples", "Flexible dates"],
  },
];
