import { Metadata } from "next";
import { Calendar } from "lucide-react";
import BookingForm from "@/components/ui/BookingForm";

export const metadata: Metadata = {
  title: "Book Your Ride - Kanishka Tours & Travels",
  description: "Book your car rental online. Fill the form and get instant confirmation via WhatsApp. Available 24/7 for all your travel needs.",
};

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-950 text-white py-20 pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gold-500/20 rounded-2xl mb-6">
            <Calendar className="w-8 h-8 text-gold-400" />
          </div>
          <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">Book Your Ride</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Fill in your details and we'll get back to you instantly via WhatsApp
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <BookingForm />
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white rounded-xl p-6 shadow-md text-center">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="font-bold text-primary-900 mb-2">Instant Response</h3>
              <p className="text-sm text-gray-600">Get confirmation within minutes via WhatsApp</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md text-center">
              <div className="text-3xl mb-3">🔒</div>
              <h3 className="font-bold text-primary-900 mb-2">Secure Booking</h3>
              <p className="text-sm text-gray-600">Your information is safe and secure with us</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md text-center">
              <div className="text-3xl mb-3">💯</div>
              <h3 className="font-bold text-primary-900 mb-2">Best Price</h3>
              <p className="text-sm text-gray-600">Transparent pricing with no hidden charges</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
