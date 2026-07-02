"use client";
import { motion } from "framer-motion";
import { Shield, Star, Zap, Award } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    { icon: <Shield className="w-8 h-8" />, title: "Trusted & Secure", desc: "Verified properties and secure transactions" },
    { icon: <Star className="w-8 h-8" />, title: "Premium Listings", desc: "Handpicked luxury properties in prime locations" },
    { icon: <Zap className="w-8 h-8" />, title: "Fast Process", desc: "Quick and hassle-free property buying experience" },
    { icon: <Award className="w-8 h-8" />, title: "Expert Agents", desc: "Experienced real estate professionals at your service" },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-gradient-to-r from-primary/10 to-secondary/10 text-primary rounded-full text-sm font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">The Best Real Estate Partner</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-8 text-center hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
