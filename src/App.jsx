import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin, Heart, Home, Building, Star, Shield, Zap, Award, Phone, Mail, MessageCircle } from 'lucide-react'

const properties = [
  { id: 1, title: "Anmol Heights", location: "Sector 45, Gurugram", price: 12500000, beds: 3, baths: 3, area: 1800, type: "Apartment", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800" },
  { id: 2, title: "Godrej Summit", location: "Sector 104, Gurugram", price: 18000000, beds: 4, baths: 4, area: 2400, type: "Apartment", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800" },
  { id: 3, title: "Melia Villas", location: "Sector 67, Gurugram", price: 45000000, beds: 5, baths: 5, area: 4000, type: "Villa", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800" }
]

function App() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">AR</div>
              <span className="text-xl font-bold text-gray-900">Aggarwal Realtors</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-gray-700 hover:text-indigo-600 font-medium">Home</a>
              <a href="#properties" className="text-gray-700 hover:text-indigo-600 font-medium">Properties</a>
              <a href="#about" className="text-gray-700 hover:text-indigo-600 font-medium">About</a>
              <a href="#contact" className="text-gray-700 hover:text-indigo-600 font-medium">Contact</a>
            </div>
            <a href="#contact" className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full font-medium hover:shadow-lg transition-all">
              Get In Touch
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-20 right-20 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-50"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-block px-4 py-1.5 bg-gradient-to-r from-indigo-500/10 to-purple-600/10 text-indigo-600 rounded-full text-sm font-medium mb-6">
                Find Your Dream Home
              </span>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Discover Luxury<br />
                <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">Properties</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
                Explore premium properties in prime locations. Your perfect home is just a click away.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="max-w-4xl mx-auto">
              <div className="glass rounded-3xl p-6 shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input type="text" placeholder="Search by location, city..." className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:border-indigo-500" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                    <select className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:border-indigo-500">
                      <option>All Types</option>
                      <option>Apartment</option>
                      <option>Villa</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                    <button className="w-full px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2">
                      <Search className="w-5 h-5" />
                      Search
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[ { label: "Happy Clients", value: "500+" }, { label: "Properties Sold", value: "1000+" }, { label: "Years Experience", value: "15+" }, { label: "Cities Covered", value: "10+" } ].map((stat, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }} className="glass rounded-2xl p-6 text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Properties Section */}
      <section id="properties" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-gradient-to-r from-indigo-500/10 to-purple-600/10 text-indigo-600 rounded-full text-sm font-medium mb-4">Featured Properties</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Premium Properties</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Handpicked properties that define luxury and comfort.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((prop, idx) => (
              <motion.div key={prop.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
                <div className="relative">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={prop.image} alt={prop.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500 text-white">{prop.type}</span>
                  </div>
                  <button className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition-all">
                    <Heart className="w-5 h-5 text-gray-900" />
                  </button>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{prop.title}</h3>
                  <div className="flex items-center gap-1 text-gray-500 mb-4">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{prop.location}</span>
                  </div>
                  <div className="flex items-center gap-6 mb-4 text-gray-600 text-sm">
                    <span>{prop.beds} Beds</span>
                    <span>{prop.baths} Baths</span>
                    <span>{prop.area} sq ft</span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">₹{prop.price.toLocaleString('en-IN')}</div>
                    <button className="px-5 py-2 bg-gray-900 text-white rounded-full text-sm font-medium hover:bg-indigo-600 transition-colors">View Details</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-gradient-to-r from-indigo-500/10 to-purple-600/10 text-indigo-600 rounded-full text-sm font-medium mb-4">Why Choose Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">The Best Real Estate Partner</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[ { icon: <Shield className="w-8 h-8" />, title: "Trusted & Secure", desc: "Verified properties and secure transactions" }, { icon: <Star className="w-8 h-8" />, title: "Premium Listings", desc: "Handpicked luxury properties" }, { icon: <Zap className="w-8 h-8" />, title: "Fast Process", desc: "Quick and hassle-free buying experience" }, { icon: <Award className="w-8 h-8" />, title: "Expert Agents", desc: "Experienced real estate professionals" } ].map((feat, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }} className="glass rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-6">{feat.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feat.title}</h3>
                <p className="text-gray-600">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-indigo-500 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Find Your Dream Home?</h2>
          <p className="text-white/90 text-xl mb-10">Contact us today and let our expert agents help you find the perfect property.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:+919876543210" className="px-10 py-4 bg-white text-indigo-600 rounded-full font-bold text-lg hover:shadow-2xl transition-all flex items-center gap-2"><Phone className="w-5 h-5" /> Call Us</a>
            <a href="mailto:info@aggarwalrealtors.com" className="px-10 py-4 border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white hover:text-indigo-600 transition-all flex items-center gap-2"><Mail className="w-5 h-5" /> Email Us</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">AR</div>
            <span className="text-xl font-bold">Aggarwal Realtors</span>
          </div>
          <p className="text-gray-400 mb-6">Your trusted partner in finding the perfect property</p>
          <div className="border-t border-gray-800 pt-6 text-gray-400">
            © 2026 Aggarwal Realtors. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
