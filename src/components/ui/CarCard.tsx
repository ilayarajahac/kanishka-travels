import Link from "next/link";
import Image from "next/image";
import { Users, Fuel, Settings, Wind } from "lucide-react";
import type { Car } from "@/data/cars";

export default function CarCard({ car }: { car: Car }) {
  return (
    <div className="card group">
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-primary-100 to-primary-50 overflow-hidden">
        <Image
          src={car.image}
          alt={car.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-full">
          {car.type}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display font-bold text-xl text-primary-900 mb-1">{car.name}</h3>
        <p className="text-gray-500 text-sm mb-4">{car.tagline}</p>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users className="w-4 h-4 text-primary-600" />
            <span>{car.seats} Seats</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Fuel className="w-4 h-4 text-primary-600" />
            <span>{car.specs.fuel}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Settings className="w-4 h-4 text-primary-600" />
            <span>{car.specs.transmission}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Wind className="w-4 h-4 text-primary-600" />
            <span>{car.specs.ac ? "AC" : "Non-AC"}</span>
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-4">
          {car.features.slice(0, 3).map((feature) => (
            <span key={feature} className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded">
              {feature}
            </span>
          ))}
        </div>

        {/* CTA */}
        <Link href={`/cars/${car.slug}`} className="btn-primary w-full justify-center text-sm">
          View Details
        </Link>
      </div>
    </div>
  );
}
