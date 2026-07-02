"use client";
import { useState } from "react";
import Link from "next/link";
import { Heart, MapPin, Bed, Bath, Maximize } from "lucide-react";
import { motion } from "framer-motion";
import type { Property } from "@/lib/data";

interface Props {
  property: Property;
}

export default function PropertyCard({ property }: Props) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [currentImg, setCurrentImg] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="property-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
    >
      <div className="relative">
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={property.images[currentImg]}
            alt={property.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary text-white">
            {property.status}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-900/80 text-white">
            {property.type}
          </span>
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            setIsWishlisted(!isWishlisted);
          }}
          className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition-all"
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-900"}`} />
        </button>
        {property.images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {property.images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentImg(i);
                }}
                className={`w-2 h-2 rounded-full transition-all ${i === currentImg ? "w-8 bg-white" : "bg-white/50"}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{property.title}</h3>
        <div className="flex items-center gap-1 text-gray-500 mb-4">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{property.location}</span>
        </div>
        <div className="flex items-center gap-6 mb-4 text-gray-600 text-sm">
          {property.bedrooms > 0 && <div className="flex items-center gap-1"><Bed className="w-4 h-4" /> {property.bedrooms}</div>}
          <div className="flex items-center gap-1"><Bath className="w-4 h-4" /> {property.bathrooms}</div>
          <div className="flex items-center gap-1"><Maximize className="w-4 h-4" /> {property.area} {property.areaUnit}</div>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            ₹{property.price} {property.priceUnit}
          </div>
          <Link href={`/properties/${property.id}`} className="px-5 py-2 bg-gray-900 text-white rounded-full text-sm font-medium hover:bg-primary transition-colors">
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
