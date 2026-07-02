"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, Heart, User, MapPin } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white font-bold text-xl">
              AR
            </div>
            <span className="text-xl font-bold text-gray-900">Aggarwal Realtors</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-primary transition-colors font-medium">Home</Link>
            <Link href="/properties" className="text-gray-700 hover:text-primary transition-colors font-medium">Properties</Link>
            <Link href="/about" className="text-gray-700 hover:text-primary transition-colors font-medium">About</Link>
            <Link href="/services" className="text-gray-700 hover:text-primary transition-colors font-medium">Services</Link>
            <Link href="/contact" className="text-gray-700 hover:text-primary transition-colors font-medium">Contact</Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 text-gray-700 hover:text-primary transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-700 hover:text-primary transition-colors">
              <User className="w-5 h-5" />
            </button>
            <Link href="/contact" className="px-6 py-2.5 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-medium hover:shadow-lg hover:shadow-primary/30 transition-all">
              Get In Touch
            </Link>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-gray-700">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden glass border-t border-gray-200">
          <div className="px-4 py-6 space-y-4">
            <Link href="/" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-primary transition-colors font-medium">Home</Link>
            <Link href="/properties" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-primary transition-colors font-medium">Properties</Link>
            <Link href="/about" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-primary transition-colors font-medium">About</Link>
            <Link href="/services" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-primary transition-colors font-medium">Services</Link>
            <Link href="/contact" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-primary transition-colors font-medium">Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
