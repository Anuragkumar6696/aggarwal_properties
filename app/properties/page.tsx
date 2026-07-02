"use client";
import { useState } from "react";
import { properties } from "@/lib/data";
import PropertyCard from "@/components/PropertyCard";
import { Filter } from "lucide-react";

export default function PropertiesPage() {
  const [filters, setFilters] = useState({ type: "All", status: "All" });

  const filtered = properties.filter((p) => {
    if (filters.type !== "All" && p.type !== filters.type) return false;
    if (filters.status !== "All" && p.status !== filters.status) return false;
    return true;
  });

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Properties</h1>
          <p className="text-gray-600 text-lg">Explore our wide range of premium properties</p>
        </div>

        <div className="glass rounded-2xl p-6 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
              <select
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary"
              >
                <option>All</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>Commercial</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary"
              >
                <option>All</option>
                <option>Sale</option>
                <option>Rent</option>
              </select>
            </div>
            <div className="flex items-end">
              <button className="w-full px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2">
                <Filter className="w-5 h-5" /> Apply Filters
              </button>
            </div>
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No properties found</h3>
            <p className="text-gray-600">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
