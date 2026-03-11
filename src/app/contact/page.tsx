import { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { BUSINESS, WHATSAPP_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us - Kanishka Tours & Travels",
  description: "Get in touch with Kanishka Tours & Travels. Call us, WhatsApp us, or visit our office in Madurai, Tamil Nadu.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-950 text-white py-20 pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">Contact Us</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            We're here to help! Reach out to us anytime for bookings, inquiries, or support
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Phone */}
            <a
              href={`tel:${BUSINESS.phone}`}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all text-center group"
            >
              <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-800 transition-colors">
                <Phone className="w-7 h-7 text-primary-800 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold text-primary-900 mb-2">Call Us</h3>
              <p className="text-gray-600 text-sm mb-2">Available 24/7</p>
              <p className="text-primary-800 font-semibold">{BUSINESS.phone}</p>
            </a>

            {/* WhatsApp */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all text-center group"
            >
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-green-500 transition-colors">
                <MessageCircle className="w-7 h-7 text-green-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold text-primary-900 mb-2">WhatsApp</h3>
              <p className="text-gray-600 text-sm mb-2">Quick Response</p>
              <p className="text-green-600 font-semibold">Chat Now</p>
            </a>

            {/* Email */}
            <a
              href={`mailto:${BUSINESS.email}`}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all text-center group"
            >
              <div className="w-14 h-14 bg-gold-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-gold-500 transition-colors">
                <Mail className="w-7 h-7 text-gold-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold text-primary-900 mb-2">Email</h3>
              <p className="text-gray-600 text-sm mb-2">Send us a message</p>
              <p className="text-gold-600 font-semibold text-sm break-all">{BUSINESS.email}</p>
            </a>

            {/* Location */}
            <div className="bg-white rounded-2xl p-6 shadow-md text-center">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="font-bold text-primary-900 mb-2">Location</h3>
              <p className="text-gray-600 text-sm mb-2">Visit our office</p>
              <p className="text-red-600 font-semibold">{BUSINESS.address}</p>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="font-display font-bold text-2xl text-primary-900 mb-6">Send Us a Message</h2>
              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                    placeholder="Your phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                    placeholder="Your email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                <button type="submit" className="btn-primary w-full justify-center">
                  Send Message
                </button>
              </form>
            </div>

            {/* Additional Info */}
            <div className="space-y-6">
              {/* Business Hours */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-6 h-6 text-primary-800" />
                  <h3 className="font-display font-bold text-xl text-primary-900">Business Hours</h3>
                </div>
                <div className="space-y-2 text-gray-600">
                  <div className="flex justify-between">
                    <span>Monday - Saturday</span>
                    <span className="font-semibold">24 Hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="font-semibold">24 Hours</span>
                  </div>
                  <p className="text-sm text-green-600 font-semibold mt-4">
                    ✓ We're available 24/7 for bookings and emergencies
                  </p>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="bg-gradient-to-br from-primary-900 to-primary-950 rounded-2xl shadow-lg p-8 text-white">
                <h3 className="font-display font-bold text-xl mb-4">Need Immediate Assistance?</h3>
                <p className="text-gray-300 mb-6">
                  For urgent bookings or queries, call us directly or message us on WhatsApp for instant response.
                </p>
                <div className="flex flex-col gap-3">
                  <a href={`tel:${BUSINESS.phone}`} className="btn-gold justify-center">
                    <Phone className="w-5 h-5" /> Call Now
                  </a>
                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-whatsapp justify-center">
                    <MessageCircle className="w-5 h-5" /> WhatsApp
                  </a>
                </div>
              </div>

              {/* FAQ */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="font-display font-bold text-xl text-primary-900 mb-4">Quick FAQs</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="font-semibold text-primary-900 mb-1">How do I book a car?</p>
                    <p className="text-gray-600">Call us, WhatsApp, or fill the booking form on our website.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-primary-900 mb-1">Do you provide drivers?</p>
                    <p className="text-gray-600">Yes, all our cars come with experienced, verified drivers.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-primary-900 mb-1">What are your payment options?</p>
                    <p className="text-gray-600">Cash, UPI, bank transfer - all major payment methods accepted.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
