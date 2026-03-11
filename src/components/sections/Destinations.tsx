"use client";

import { MapPin } from "lucide-react";
import { motion } from "framer-motion";

const destinations = [
  { name: "Ooty", description: "Queen of Hill Stations", image: "🏔️" },
  { name: "Kodaikanal", description: "Princess of Hill Stations", image: "🌄" },
  { name: "Rameshwaram", description: "Sacred Pilgrimage", image: "🛕" },
  { name: "Madurai", description: "Temple City", image: "🕉️" },
  { name: "Coimbatore", description: "Manchester of South India", image: "🏭" },
  { name: "Pondicherry", description: "French Riviera of the East", image: "🏖️" },
  { name: "Munnar", description: "Tea Garden Paradise", image: "🍃" },
  { name: "Kanyakumari", description: "Land's End", image: "🌅" },
];

export default function Destinations() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Popular Destinations</h2>
            <p className="section-subtitle">
              Explore the best of Tamil Nadu and South India with our travel packages
            </p>
          </motion.div>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {destinations.map((destination, index) => (
            <motion.div
              key={destination.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="card p-6 text-center hover:shadow-2xl group cursor-pointer"
            >
              <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">
                {destination.image}
              </div>
              <h3 className="font-display font-bold text-lg text-primary-900 mb-1">
                {destination.name}
              </h3>
              <p className="text-sm text-gray-500">{destination.description}</p>
              <div className="mt-3 flex items-center justify-center gap-1 text-primary-600 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                <MapPin className="w-3 h-3" />
                Book Now
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
