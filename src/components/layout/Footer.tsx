import Link from "next/link";
import { Car, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-800 rounded-lg flex items-center justify-center">
                <Car className="w-6 h-6 text-gold-400" />
              </div>
              <div>
                <span className="font-display font-bold text-xl block leading-tight">Kanishka</span>
                <span className="text-gold-400 text-xs font-semibold tracking-widest uppercase">Tours & Travels</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted travel partner in Tamil Nadu. Premium car rentals for every journey.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-gold-400 transition-colors text-sm">Home</Link></li>
              <li><Link href="/cars" className="text-gray-400 hover:text-gold-400 transition-colors text-sm">Our Cars</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-gold-400 transition-colors text-sm">Services</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-gold-400 transition-colors text-sm">About Us</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-gold-400 transition-colors text-sm">Contact</Link></li>
              <li><Link href="/booking" className="text-gray-400 hover:text-gold-400 transition-colors text-sm">Book Now</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Airport Pickup & Drop</li>
              <li>Outstation Trips</li>
              <li>Tour Packages</li>
              <li>Corporate Travel</li>
              <li>Wedding Travel</li>
              <li>Pilgrimage Tours</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <Phone className="w-4 h-4 mt-0.5 text-gold-400 flex-shrink-0" />
                <a href={`tel:${BUSINESS.phone}`} className="hover:text-gold-400 transition-colors">
                  {BUSINESS.phone}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <Mail className="w-4 h-4 mt-0.5 text-gold-400 flex-shrink-0" />
                <a href={`mailto:${BUSINESS.email}`} className="hover:text-gold-400 transition-colors">
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5 text-gold-400 flex-shrink-0" />
                <span>{BUSINESS.address}</span>
              </li>
            </ul>
            
            {/* Social Media */}
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="w-8 h-8 bg-primary-800 hover:bg-gold-500 rounded-full flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-primary-800 hover:bg-gold-500 rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-primary-800 hover:bg-gold-500 rounded-full flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-800 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
