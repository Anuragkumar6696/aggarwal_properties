import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Us</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Your trusted partner in premium real estate</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Aggarwal Realtors has been a trusted name in the real estate industry for over 15 years. We specialize in premium residential and commercial properties in prime locations across Gurugram and nearby areas.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our mission is to help you find your dream property with complete transparency, trust, and professionalism.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800" alt="About" className="w-full h-auto" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Happy Clients", value: "500+" },
            { label: "Properties Sold", value: "1000+" },
            { label: "Years Experience", value: "15+" },
            { label: "Cities Covered", value: "10+" },
          ].map((stat, i) => (
            <div key={i} className="glass rounded-2xl p-8 text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">{stat.value}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
