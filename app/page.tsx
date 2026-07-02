import Hero from "@/components/Hero";
import FeaturedProjects from "@/components/FeaturedProjects";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <Hero />
      <FeaturedProjects />
      <WhyChooseUs />
      <Testimonials />
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Find Your Dream Home?</h2>
          <p className="text-white/90 text-xl mb-10">Contact us today and let our expert agents help you find the perfect property.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-10 py-4 bg-white text-primary rounded-full font-bold text-lg hover:shadow-2xl transition-all">
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
}
