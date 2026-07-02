"use client";
import { useState } from "react";
import { notFound } from "next/navigation";
import { properties } from "@/lib/data";
import { Heart, MapPin, Bed, Bath, Maximize, Phone, Mail, MessageCircle, ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = properties.find((p) => p.id === params.id);
  if (!property) return notFound();

  const [currentImg, setCurrentImg] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/properties" className="inline-flex items-center gap-2 text-gray-600 hover:text-primary mb-8 transition-colors">
          <ChevronLeft className="w-5 h-5" /> Back to Properties
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="rounded-2xl overflow-hidden mb-6">
              <div className="aspect-[16/10] relative">
                <img src={property.images[currentImg]} alt={property.title} className="w-full h-full object-cover" />
                <button
                  onClick={() => setCurrentImg((prev) => (prev - 1 + property.images.length) % property.images.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 glass rounded-full flex items-center justify-center hover:scale-110 transition-all"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={() => setCurrentImg((prev) => (prev + 1) % property.images.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 glass rounded-full flex items-center justify-center hover:scale-110 transition-all"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-10">
              {property.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImg(i)}
                  className={`rounded-xl overflow-hidden aspect-video ${i === currentImg ? "ring-2 ring-primary" : ""}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{property.title}</h1>
                  <div className="flex items-center gap-1 text-gray-500">
                    <MapPin className="w-5 h-5" />
                    <span>{property.location}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    ₹{property.price} {property.priceUnit}
                  </div>
                  <div className="flex gap-2 mt-3 justify-end">
                    <button
                      onClick={() => setIsWishlisted(!isWishlisted)}
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-primary transition-all"
                    >
                      <Heart className={`w-5 h-5 ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"}`} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-gray-200 my-6">
                {property.bedrooms > 0 && (
                  <div className="text-center">
                    <Bed className="w-8 h-8 mx-auto text-primary mb-2" />
                    <div className="text-2xl font-bold text-gray-900">{property.bedrooms}</div>
                    <div className="text-sm text-gray-600">Bedrooms</div>
                  </div>
                )}
                <div className="text-center">
                  <Bath className="w-8 h-8 mx-auto text-primary mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{property.bathrooms}</div>
                  <div className="text-sm text-gray-600">Bathrooms</div>
                </div>
                <div className="text-center">
                  <Maximize className="w-8 h-8 mx-auto text-primary mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{property.area}</div>
                  <div className="text-sm text-gray-600">{property.areaUnit}</div>
                </div>
                <div className="text-center">
                  <Maximize className="w-8 h-8 mx-auto text-primary mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{property.parking}</div>
                  <div className="text-sm text-gray-600">Parking</div>
                </div>
              </div>

              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Description</h2>
                <p className="text-gray-600 leading-relaxed">{property.description}</p>
              </div>

              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.amenities.map((amenity, i) => (
                    <div key={i} className="flex items-center gap-2 text-gray-700">
                      <CheckCircle className="w-5 h-5 text-primary" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Property Details</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="text-sm text-gray-500">Possession</div>
                    <div className="font-semibold text-gray-900">{property.possession}</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="text-sm text-gray-500">Furnishing</div>
                    <div className="font-semibold text-gray-900">{property.furnishing}</div>
                  </div>
                  {property.floor && (
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <div className="text-sm text-gray-500">Floor</div>
                      <div className="font-semibold text-gray-900">{property.floor}</div>
                    </div>
                  )}
                  {property.totalFloors && (
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <div className="text-sm text-gray-500">Total Floors</div>
                      <div className="font-semibold text-gray-900">{property.totalFloors}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="glass rounded-2xl p-6 sticky top-32">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white font-bold text-xl">
                  {property.agent.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-lg">{property.agent.name}</div>
                  <div className="text-gray-500 text-sm">Property Agent</div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <a
                  href={`tel:${property.agent.phone}`}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors"
                >
                  <Phone className="w-5 h-5" /> Call Agent
                </a>
                <a
                  href={`mailto:${property.agent.email}`}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 border border-gray-200 text-gray-900 rounded-xl font-semibold hover:border-primary hover:text-primary transition-colors"
                >
                  <Mail className="w-5 h-5" /> Send Email
                </a>
                <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold hover:shadow-lg transition-all">
                  <MessageCircle className="w-5 h-5" /> WhatsApp
                </button>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-4">Request Info</h3>
                <form className="space-y-4">
                  <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary" />
                  <input type="email" placeholder="Your Email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary" />
                  <input type="tel" placeholder="Your Phone" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary" />
                  <textarea placeholder="Your Message" rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary" />
                  <button type="submit" className="w-full px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
