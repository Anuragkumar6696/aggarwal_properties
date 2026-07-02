import { Home, Building, TrendingUp, Key, Briefcase } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: <Home className="w-10 h-10" />,
      title: "Residential Properties",
      desc: "Premium apartments, villas, and independent homes in prime locations.",
    },
    {
      icon: <Building className="w-10 h-10" />,
      title: "Commercial Properties",
      desc: "Office spaces, retail outlets, and commercial complexes in prime business districts.",
    },
    {
      icon: <TrendingUp className="w-10 h-10" />,
      title: "Property Investment",
      desc: "Expert guidance on real estate investment opportunities with high ROI.",
    },
    {
      icon: <Key className="w-10 h-10" />,
      title: "Rental Services",
      desc: "Find the perfect rental property that fits your budget and requirements.",
    },
    {
      icon: <Briefcase className="w-10 h-10" />,
      title: "Property Management",
      desc: "Complete property management solutions for property owners.",
    },
  ];

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Comprehensive real estate solutions tailored to your needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div key={i} className="glass rounded-2xl p-8 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-2xl flex items-center justify-center text-white mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
