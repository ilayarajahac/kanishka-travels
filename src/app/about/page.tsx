import { Metadata } from "next";
import Link from "next/link";
import { Award, Users, Car, Heart, Shield, Clock, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us - Kanishka Tours & Travels",
  description: "Learn about Kanishka Tours & Travels - your trusted travel partner in Tamil Nadu with 10+ years of experience in car rental and travel services.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-950 text-white py-20 pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">About Kanishka Travels</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Your trusted travel partner in Tamil Nadu for over a decade
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h2 className="font-display font-bold text-3xl text-primary-900 mb-6">Our Story</h2>
            <div className="prose prose-lg max-w-none text-gray-600 space-y-4">
              <p>
                Founded with a vision to provide reliable and comfortable travel solutions, 
                <strong> Kanishka Tours & Travels</strong> has been serving customers across Tamil Nadu 
                for over 10 years. What started as a small car rental service has grown into a 
                trusted name in the travel industry.
              </p>
              <p>
                We understand that every journey is special - whether it's a family vacation, 
                a business trip, a wedding celebration, or a sacred pilgrimage. That's why we're 
                committed to making every ride comfortable, safe, and memorable.
              </p>
              <p>
                Our fleet of well-maintained vehicles, experienced drivers, and 24/7 customer support 
                ensure that you can travel with complete peace of mind. We don't just provide cars; 
                we provide experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl text-primary-900 text-center mb-12">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary-800" />
              </div>
              <h3 className="font-bold text-xl text-primary-900 mb-2">Safety First</h3>
              <p className="text-gray-600">
                Your safety is our top priority. All vehicles are regularly maintained and drivers are verified.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary-800" />
              </div>
              <h3 className="font-bold text-xl text-primary-900 mb-2">Customer Care</h3>
              <p className="text-gray-600">
                We treat every customer like family and go the extra mile to ensure satisfaction.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary-800" />
              </div>
              <h3 className="font-bold text-xl text-primary-900 mb-2">Excellence</h3>
              <p className="text-gray-600">
                We strive for excellence in every aspect - from vehicle quality to customer service.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary-800" />
              </div>
              <h3 className="font-bold text-xl text-primary-900 mb-2">Punctuality</h3>
              <p className="text-gray-600">
                We value your time. Our drivers are always on time, ensuring you never miss a moment.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary-800" />
              </div>
              <h3 className="font-bold text-xl text-primary-900 mb-2">Transparency</h3>
              <p className="text-gray-600">
                No hidden charges, no surprises. What you see is what you pay - always fair and clear.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Car className="w-8 h-8 text-primary-800" />
              </div>
              <h3 className="font-bold text-xl text-primary-900 mb-2">Quality Fleet</h3>
              <p className="text-gray-600">
                Premium, well-maintained vehicles with modern amenities for your comfort.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-br from-primary-900 to-primary-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-display font-bold text-gold-400 mb-2">10+</div>
              <div className="text-gray-300">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-display font-bold text-gold-400 mb-2">10K+</div>
              <div className="text-gray-300">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-display font-bold text-gold-400 mb-2">50+</div>
              <div className="text-gray-300">Vehicles</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-display font-bold text-gold-400 mb-2">24/7</div>
              <div className="text-gray-300">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-bold text-3xl text-primary-900 mb-4">
            Ready to Experience the Difference?
          </h2>
          <p className="text-gray-600 mb-6">
            Join thousands of satisfied customers who trust us for their travel needs
          </p>
          <Link href="/booking" className="btn-primary">
            Book Your Ride Now <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
