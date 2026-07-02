"use client";
import { motion } from "framer-motion";
import { properties } from "@/lib/data";
import PropertyCard from "./PropertyCard";
import Link from "next/link";

export default function FeaturedProjects() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-gradient-to-r from-primary/10 to-secondary/10 text-primary rounded-full text-sm font-medium mb-4">
            Featured Properties
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Premium Properties</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Handpicked properties that define luxury and comfort.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.slice(0, 3).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/properties" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-semibold hover:shadow-lg transition-all">
            View All Properties
          </Link>
        </div>
      </div>
    </section>
  );
}
