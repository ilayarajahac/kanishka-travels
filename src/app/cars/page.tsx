import { Metadata } from "next";
import CarCard from "@/components/ui/CarCard";
import { cars } from "@/data/cars";
import { Car } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Cars - Kanishka Tours & Travels",
  description: "Browse our premium fleet of cars including Innova, Dzire, Crysta, Ertiga, SUV, and Tempo Traveller for rent in Tamil Nadu.",
};

export default function CarsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-950 text-white py-20 pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gold-500/20 rounded-2xl mb-6">
            <Car className="w-8 h-8 text-gold-400" />
          </div>
          <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">Our Premium Fleet</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Choose from our wide range of well-maintained, comfortable vehicles for every journey
          </p>
        </div>
      </section>

      {/* Cars Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars.map((car) => (
              <CarCard key={car.slug} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-bold text-3xl text-primary-900 mb-4">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-gray-600 mb-6">
            Contact us directly and we'll help you find the perfect vehicle for your needs
          </p>
          <a href="tel:8807695972" className="btn-primary">
            Call Us Now
          </a>
        </div>
      </section>
    </div>
  );
}
