"use client";

import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Rajesh Kumar",
    location: "Chennai",
    rating: 5,
    text: "Excellent service! The driver was punctual, professional, and the car was spotless. Used their service for my family trip to Ooty. Highly recommended!",
  },
  {
    name: "Priya Sharma",
    location: "Bangalore",
    rating: 5,
    text: "Booked an Innova for our wedding. The car was beautifully decorated and the driver was very courteous. Made our special day even more memorable!",
  },
  {
    name: "Arun Prakash",
    location: "Madurai",
    rating: 5,
    text: "Best car rental service in Tamil Nadu. Transparent pricing, no hidden charges. Used them multiple times for corporate travel. Very reliable!",
  },
  {
    name: "Lakshmi Devi",
    location: "Coimbatore",
    rating: 5,
    text: "Took their Tempo Traveller for a pilgrimage tour. Comfortable journey, experienced driver who knew all the routes. Great value for money!",
  },
  {
    name: "Vikram Reddy",
    location: "Trichy",
    rating: 5,
    text: "Airport pickup service was fantastic. Driver was waiting with a name board, helped with luggage. Very professional and on time!",
  },
  {
    name: "Meena Balan",
    location: "Salem",
    rating: 5,
    text: "Used their service for outstation trip to Kodaikanal. The car was in excellent condition and the driver was very friendly. Will definitely use again!",
  },
];

export default function Testimonials() {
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
            <h2 className="section-title">What Our Customers Say</h2>
            <p className="section-subtitle">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </motion.div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card p-6 relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-gold-200" />
              
              {/* Rating */}
              <div className="flex items-center gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="border-t pt-4">
                <div className="font-semibold text-primary-900">{testimonial.name}</div>
                <div className="text-sm text-gray-500">{testimonial.location}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
