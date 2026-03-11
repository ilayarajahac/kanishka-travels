"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, Car } from "lucide-react";
import { BUSINESS, WHATSAPP_URL } from "@/lib/constants";

const navLinks = [
  { label: "Home",     href: "/" },
  { label: "Cars",     href: "/cars" },
  { label: "Services", href: "/services" },
  { label: "About",    href: "/about" },
  { label: "Contact",  href: "/contact" },
];

export default function Navbar() {
  const [open,      setOpen]      = useState(false);
  const [scrolled,  setScrolled]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-primary-800 rounded-lg flex items-center justify-center">
              <Car className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <span className={`font-display font-bold text-lg leading-tight block transition-colors ${
                scrolled ? "text-primary-900" : "text-white"
              }`}>
                Kanishka
              </span>
              <span className="text-gold-500 text-xs font-semibold tracking-widest uppercase -mt-1 block">
                Tours & Travels
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-sm font-medium transition-colors hover:text-gold-500 ${
                  scrolled ? "text-gray-700" : "text-white/90"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${BUSINESS.phone}`}
              className="flex items-center gap-1.5 text-sm font-semibold text-primary-800 bg-white/90 hover:bg-white px-3 py-2 rounded-lg transition-all"
            >
              <Phone className="w-4 h-4" />
              {BUSINESS.phone}
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer"
              className="btn-whatsapp text-sm py-2 px-4">
              WhatsApp
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className={`md:hidden p-2 rounded-lg ${scrolled ? "text-gray-800" : "text-white"}`}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden mt-3 bg-white rounded-2xl shadow-2xl p-5 flex flex-col gap-3">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-gray-700 font-medium py-2 px-3 rounded-lg hover:bg-gray-50 hover:text-primary-800 transition-colors"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <hr className="my-1 border-gray-100" />
            <a href={`tel:${BUSINESS.phone}`}
              className="btn-primary w-full justify-center text-sm">
              <Phone className="w-4 h-4" /> Call Now
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer"
              className="btn-whatsapp w-full justify-center text-sm">
              WhatsApp Booking
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
