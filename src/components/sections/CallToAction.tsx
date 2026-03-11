"use client";

import Link from "next/link";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { BUSINESS, WHATSAPP_URL } from "@/lib/constants";

export default function CallToAction() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary-800 via-primary-900 to-primary-950 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-400 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-500 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Heading */}
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
            Book your ride now and experience the best travel service in Tamil Nadu. 
            Available 24/7 for all your travel needs.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/booking" className="btn-gold text-base px-8 py-4 w-full sm:w-auto">
              Book Now <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp text-base px-8 py-4 w-full sm:w-auto"
            >
              <MessageCircle className="w-5 h-5" /> WhatsApp Us
            </a>
            <a
              href={`tel:${BUSINESS.phone}`}
              className="btn-outline border-white text-white hover:bg-white hover:text-primary-900 text-base px-8 py-4 w-full sm:w-auto"
            >
              <Phone className="w-5 h-5" /> {BUSINESS.phone}
            </a>
          </div>

          {/* Trust Badge */}
          <div className="mt-12 flex items-center justify-center gap-8 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Available 24/7
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Instant Confirmation
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              No Hidden Charges
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
