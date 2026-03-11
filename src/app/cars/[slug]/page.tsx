import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Users, Fuel, Settings, Wind, Luggage, CheckCircle, ArrowRight } from "lucide-react";
import { cars } from "@/data/cars";
import { WHATSAPP_URL } from "@/lib/constants";

export async function generateStaticParams() {
  return cars.map((car) => ({
    slug: car.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const car = cars.find((c) => c.slug === slug);
  if (!car) return { title: "Car Not Found" };
  
  return {
    title: `${car.name} - Kanishka Tours & Travels`,
    description: `Book ${car.name} for rent in Tamil Nadu. ${car.tagline}. ${car.seats} seater ${car.type} with ${car.specs.fuel} engine.`,
  };
}

export default async function CarDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const car = cars.find((c) => c.slug === slug);

  if (!car) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-950 text-white py-20 pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative h-80 lg:h-96 bg-white/10 rounded-2xl overflow-hidden">
              <Image
                src={car.image}
                alt={car.name}
                fill
                className="object-cover"
              />
              <div className="absolute top-4 right-4 bg-gold-500 text-white text-sm font-bold px-4 py-2 rounded-full">
                {car.type}
              </div>
            </div>

            {/* Info */}
            <div>
              <h1 className="font-display font-bold text-4xl md:text-5xl mb-3">{car.name}</h1>
              <p className="text-gold-400 text-xl mb-6">{car.tagline}</p>
              
              {/* Quick Specs */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <Users className="w-6 h-6 text-gold-400 mb-2" />
                  <div className="text-2xl font-bold">{car.seats}</div>
                  <div className="text-sm text-gray-300">Seats</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <Fuel className="w-6 h-6 text-gold-400 mb-2" />
                  <div className="text-lg font-bold">{car.specs.fuel}</div>
                  <div className="text-sm text-gray-300">Fuel Type</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <Settings className="w-6 h-6 text-gold-400 mb-2" />
                  <div className="text-lg font-bold">{car.specs.transmission}</div>
                  <div className="text-sm text-gray-300">Transmission</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <Luggage className="w-6 h-6 text-gold-400 mb-2" />
                  <div className="text-sm font-bold">{car.specs.luggage}</div>
                  <div className="text-sm text-gray-300">Luggage</div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/booking" className="btn-gold justify-center">
                  Book Now <ArrowRight className="w-5 h-5" />
                </Link>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-whatsapp justify-center">
                  WhatsApp Inquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Features */}
            <div className="bg-white rounded-2xl p-8 shadow-md">
              <h2 className="font-display font-bold text-2xl text-primary-900 mb-6">Features & Amenities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {car.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Best For */}
            <div className="bg-white rounded-2xl p-8 shadow-md">
              <h2 className="font-display font-bold text-2xl text-primary-900 mb-6">Best For</h2>
              <div className="flex flex-wrap gap-3">
                {car.bestFor.map((use) => (
                  <span
                    key={use}
                    className="bg-primary-100 text-primary-800 px-4 py-2 rounded-full font-semibold text-sm"
                  >
                    {use}
                  </span>
                ))}
              </div>
              <div className="mt-8 p-6 bg-gold-50 border border-gold-200 rounded-xl">
                <h3 className="font-bold text-lg text-primary-900 mb-2">Why Choose This Car?</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  The {car.name} is perfect for {car.bestFor[0].toLowerCase()} with its {car.seats}-seater capacity, 
                  {car.specs.ac ? " air-conditioned comfort," : ""} and {car.specs.fuel.toLowerCase()} efficiency. 
                  Ideal for both short city trips and long outstation journeys.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Cars */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl text-primary-900 text-center mb-8">
            Explore Other Vehicles
          </h2>
          <div className="flex justify-center">
            <Link href="/cars" className="btn-outline">
              View All Cars <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
