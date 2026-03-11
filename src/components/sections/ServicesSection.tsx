"use client";

import Link from "next/link";
import { Plane, MapPin, Map, Briefcase, Heart, Star, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { services } from "@/data/services";

const iconMap: Record<string, any> = {
  Plane,
  MapPin,
  Map,
  Briefcase,
  Heart,
  Star,
};

export default function ServicesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">
              Comprehensive travel solutions tailored to your needs
            </p>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card p-6 hover:shadow-2xl group"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-800 transition-colors">
                  <Icon className="w-7 h-7 text-primary-800 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display font-bold text-xl text-primary-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {service.shortDesc}
                </p>
                <ul className="space-y-1.5 mb-4">
                  {service.highlights.slice(0, 3).map((highlight) => (
                    <li key={highlight} className="text-sm text-gray-500 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                      {highlight}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/services"
                  className="text-primary-800 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/services" className="btn-primary">
            View All Services <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
