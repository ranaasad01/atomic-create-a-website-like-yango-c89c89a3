import Link from "next/link";
import { MapPin, ArrowRight } from 'lucide-react';

const cities = [
  { name: "Dubai", country: "UAE", flag: "🇦🇪", rides: "500K+", status: "active" },
  { name: "Cairo", country: "Egypt", flag: "🇪🇬", rides: "800K+", status: "active" },
  { name: "Nairobi", country: "Kenya", flag: "🇰🇪", rides: "300K+", status: "active" },
  { name: "Lagos", country: "Nigeria", flag: "🇳🇬", rides: "600K+", status: "active" },
  { name: "Casablanca", country: "Morocco", flag: "🇲🇦", rides: "200K+", status: "active" },
  { name: "Accra", country: "Ghana", flag: "🇬🇭", rides: "150K+", status: "active" },
  { name: "Dakar", country: "Senegal", flag: "🇸🇳", rides: "100K+", status: "active" },
  { name: "Abidjan", country: "Ivory Coast", flag: "🇨🇮", rides: "120K+", status: "active" },
  { name: "Almaty", country: "Kazakhstan", flag: "🇰🇿", rides: "250K+", status: "active" },
  { name: "Tbilisi", country: "Georgia", flag: "🇬🇪", rides: "180K+", status: "active" },
  { name: "Yerevan", country: "Armenia", flag: "🇦🇲", rides: "90K+", status: "active" },
  { name: "Baku", country: "Azerbaijan", flag: "🇦🇿", rides: "200K+", status: "active" },
];

export default function CityCoverage() {
  return (
    <section id="cities" className="py-20 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-brand-red/10 text-brand-red font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            Coverage
          </span>
          <h2 className="section-title">
            Available in{" "}
            <span className="text-gradient">30+ Cities</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Yango is rapidly expanding across Africa, the Middle East, and Central Asia. Find us in your city.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-10">
          {cities.map((city) => (
            <div
              key={city.name}
              className="bg-white rounded-2xl p-4 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-gray-100 group"
            >
              <div className="text-3xl mb-2">{city.flag}</div>
              <div className="font-bold text-brand-dark text-sm">{city.name}</div>
              <div className="text-gray-400 text-xs mb-2">{city.country}</div>
              <div className="text-brand-red text-xs font-semibold">{city.rides} rides</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-black text-brand-red mb-1">30+</div>
              <div className="text-gray-500 text-sm font-medium">Cities covered</div>
            </div>
            <div>
              <div className="text-3xl font-black text-brand-red mb-1">15</div>
              <div className="text-gray-500 text-sm font-medium">Countries</div>
            </div>
            <div>
              <div className="text-3xl font-black text-brand-red mb-1">5M+</div>
              <div className="text-gray-500 text-sm font-medium">Total rides</div>
            </div>
            <div>
              <div className="text-3xl font-black text-brand-red mb-1">10+</div>
              <div className="text-gray-500 text-sm font-medium">New cities in 2024</div>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link
            href="/cities"
            className="bg-white text-brand-dark font-bold px-6 py-3 rounded-xl border-2 border-brand-dark hover:bg-brand-dark hover:text-white transition-all duration-200 active:scale-95 inline-flex items-center gap-2"
          >
            <MapPin size={18} />
            View All Cities <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
