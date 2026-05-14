import Link from "next/link";
import { Car, ShoppingBag, Package, MapPin, ArrowRight } from 'lucide-react';

const services = [
  {
    id: "ride",
    icon: Car,
    title: "Ride",
    description: "Fast, comfortable rides across the city. Economy, Comfort, and Premium options available.",
    color: "bg-brand-red",
    lightColor: "bg-red-50",
    textColor: "text-brand-red",
    eta: "3 min away",
    price: "From $2.50",
    href: "/services#ride",
  },
  {
    id: "food",
    icon: ShoppingBag,
    title: "Food Delivery",
    description: "Your favorite restaurants delivered hot and fresh to your door in under 30 minutes.",
    color: "bg-orange-500",
    lightColor: "bg-orange-50",
    textColor: "text-orange-500",
    eta: "25 min avg",
    price: "From $1.99",
    href: "/services#food",
  },
  {
    id: "courier",
    icon: Package,
    title: "Courier",
    description: "Send packages across the city instantly. Secure, tracked, and delivered with care.",
    color: "bg-blue-600",
    lightColor: "bg-blue-50",
    textColor: "text-blue-600",
    eta: "Same day",
    price: "From $3.00",
    href: "/services#courier",
  },
  {
    id: "intercity",
    icon: MapPin,
    title: "Intercity",
    description: "Comfortable long-distance travel between cities. Scheduled departures, fixed prices.",
    color: "bg-purple-600",
    lightColor: "bg-purple-50",
    textColor: "text-purple-600",
    eta: "Scheduled",
    price: "From $15.00",
    href: "/services#intercity",
  },
];

export default function ServiceCategories() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-brand-red/10 text-brand-red font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            Our Services
          </span>
          <h2 className="section-title">
            Everything You Need,{" "}
            <span className="text-gradient">One App</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            From daily commutes to food delivery and package shipping — Yango has you covered around the clock.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.id}
                href={service.href}
                className="group card p-6 hover:-translate-y-2 transition-all duration-300 border border-gray-100"
              >
                <div className={"w-14 h-14 " + service.lightColor + " rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"}>
                  <Icon size={26} className={service.textColor} />
                </div>
                <h3 className="text-xl font-black text-brand-dark mb-2">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{service.description}</p>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className={"px-3 py-1 rounded-full " + service.lightColor + " " + service.textColor}>
                    {service.eta}
                  </span>
                  <span className="text-gray-400">{service.price}</span>
                </div>
                <div className={"mt-4 flex items-center gap-1 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity " + service.textColor}>
                  Learn more <ArrowRight size={14} />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="bg-white text-brand-dark font-bold px-6 py-3 rounded-xl border-2 border-brand-dark hover:bg-brand-dark hover:text-white transition-all duration-200 active:scale-95 inline-flex items-center gap-2"
          >
            View All Services <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
