import { Metadata } from "next";
import Link from "next/link";
import { Plane, MapPin, Map, Briefcase, Heart, Star, ArrowRight, CheckCircle } from "lucide-react";
import { services } from "@/data/services";

const iconMap: Record<string, any> = {
  Plane,
  MapPin,
  Map,
  Briefcase,
  Heart,
  Star,
};

export const metadata: Metadata = {
  title: "Our Services - Kanishka Tours & Travels",
  description: "Airport pickup, outstation trips, tour packages, corporate travel, wedding travel, and pilgrimage tours across Tamil Nadu.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-950 text-white py-20 pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">Our Services</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Comprehensive travel solutions tailored to meet all your transportation needs
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon];
              const isEven = index % 2 === 0;
              
              return (
                <div
                  key={service.slug}
                  className={`bg-white rounded-2xl shadow-lg overflow-hidden ${
                    isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                  } flex flex-col lg:flex`}
                >
                  {/* Icon Side */}
                  <div className="lg:w-1/3 bg-gradient-to-br from-primary-800 to-primary-900 p-12 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-24 bg-gold-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-12 h-12 text-gold-400" />
                      </div>
                      <h3 className="font-display font-bold text-2xl text-white">{service.title}</h3>
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className="lg:w-2/3 p-8 lg:p-12">
                    <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <h4 className="font-bold text-primary-900 mb-4">Key Highlights:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                      {service.highlights.map((highlight) => (
                        <div key={highlight} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{highlight}</span>
                        </div>
                      ))}
                    </div>

                    <Link href="/booking" className="btn-primary">
                      Book This Service <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-bold text-3xl text-primary-900 mb-4">
            Need a Custom Package?
          </h2>
          <p className="text-gray-600 mb-6">
            We can create personalized travel packages based on your specific requirements
          </p>
          <Link href="/contact" className="btn-primary">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
