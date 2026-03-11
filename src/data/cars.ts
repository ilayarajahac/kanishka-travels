export type Car = {
  slug: string;
  name: string;
  seats: number;
  type: string;
  tagline: string;
  image: string;
  features: string[];
  specs: {
    fuel: string;
    transmission: string;
    ac: boolean;
    luggage: string;
  };
  bestFor: string[];
};

export const cars: Car[] = [
  {
    slug: "innova",
    name: "Toyota Innova",
    seats: 7,
    type: "MPV",
    tagline: "The most trusted family travel vehicle",
    image: "/cars/innova.jpg",
    features: ["AC", "7 Seats", "Large Boot", "Music System", "USB Charging"],
    specs: {
      fuel: "Diesel",
      transmission: "Manual",
      ac: true,
      luggage: "3 Large Bags",
    },
    bestFor: ["Family Trips", "Outstation", "Airport Pickup", "Corporate"],
  },
  {
    slug: "dzire",
    name: "Swift Dzire",
    seats: 4,
    type: "Sedan",
    tagline: "Comfortable & fuel-efficient sedan",
    image: "/cars/dzire.jpg",
    features: ["AC", "4 Seats", "Fuel Efficient", "Music System", "Comfortable"],
    specs: {
      fuel: "CNG / Petrol",
      transmission: "Manual",
      ac: true,
      luggage: "2 Medium Bags",
    },
    bestFor: ["Airport Pickup", "City Transfers", "Couple Trips", "Solo Travel"],
  },
  {
    slug: "tempo-traveller",
    name: "Tempo Traveller",
    seats: 12,
    type: "Mini Bus",
    tagline: "Perfect for group travel & pilgrimages",
    image: "/cars/tempo.jpg",
    features: ["AC", "12 Seats", "Push-back Seats", "Large Windows", "Group Travel"],
    specs: {
      fuel: "Diesel",
      transmission: "Manual",
      ac: true,
      luggage: "Large Group Luggage",
    },
    bestFor: ["Group Tours", "Pilgrimages", "School Trips", "Corporate Outings"],
  },
  {
    slug: "luxury-suv",
    name: "Luxury SUV",
    seats: 6,
    type: "SUV",
    tagline: "Premium comfort for elite travelers",
    image: "/cars/suv.jpg",
    features: ["AC", "6 Seats", "Premium Interior", "Sunroof", "Leather Seats"],
    specs: {
      fuel: "Diesel",
      transmission: "Automatic",
      ac: true,
      luggage: "4 Large Bags",
    },
    bestFor: ["Weddings", "Corporate VIP", "Luxury Tours", "Hill Stations"],
  },
  {
    slug: "ertiga",
    name: "Maruti Ertiga",
    seats: 7,
    type: "MPV",
    tagline: "Smart choice for families on a budget",
    image: "/cars/ertiga.jpg",
    features: ["AC", "7 Seats", "Fuel Efficient", "Music System", "Comfortable"],
    specs: {
      fuel: "Petrol / CNG",
      transmission: "Manual",
      ac: true,
      luggage: "2 Large Bags",
    },
    bestFor: ["Family Trips", "Outstation", "Airport Pickup"],
  },
  {
    slug: "crysta",
    name: "Innova Crysta",
    seats: 7,
    type: "Premium MPV",
    tagline: "Where luxury meets reliability",
    image: "/cars/crysta.jpg",
    features: ["AC", "7 Seats", "Captain Seats", "Premium Audio", "USB Ports"],
    specs: {
      fuel: "Diesel",
      transmission: "Automatic",
      ac: true,
      luggage: "3 Large Bags",
    },
    bestFor: ["Premium Travel", "Weddings", "Corporate", "Long Trips"],
  },
];
