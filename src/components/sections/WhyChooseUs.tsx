"use client";

import { Shield, Clock, ThumbsUp, Headphones, Award, DollarSign } from "lucide-react";
import { motion } from "framer-motion";

const reasons = [
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Well-maintained vehicles with verified, experienced drivers for your safety.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Round-the-clock service for airport pickups, emergencies, and last-minute bookings.",
  },
  {
    icon: ThumbsUp,
    title: "Best Quality",
    description: "Premium, clean vehicles with comfortable seating and modern amenities.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description: "Dedicated support team ready to assist you before, during, and after your journey.",
  },
  {
    icon: Award,
    title: "10+ Years Experience",
    description: "Trusted by thousands with a proven track record in the travel industry.",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description: "No hidden charges. What you see is what you pay. Fair and competitive rates.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-900 to-primary-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
              Why Choose Kanishka Travels?
            </h2>
            <p className="text-gray-300 text-lg mt-3 max-w-2xl mx-auto">
              We go the extra mile to ensure your journey is comfortable, safe, and memorable
            </p>
          </motion.div>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all"
              >
                <div className="w-12 h-12 bg-gold-500/20 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-gold-400" />
                </div>
                <h3 className="font-display font-bold text-xl mb-2">{reason.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{reason.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
