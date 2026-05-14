import Link from "next/link";
import { Shield, Bell, Eye, Lock, User, Phone, ArrowRight } from 'lucide-react';

const safetyFeatures = [
  {
    icon: Shield,
    title: "Verified Drivers",
    description: "Every driver undergoes rigorous background checks, license verification, and vehicle inspection before joining Yango.",
    color: "text-brand-red",
    bg: "bg-red-50",
  },
  {
    icon: Bell,
    title: "SOS Emergency Button",
    description: "One tap connects you to emergency services and shares your live location with trusted contacts instantly.",
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    icon: Eye,
    title: "Live Trip Tracking",
    description: "Share your real-time trip with family and friends. They can follow your journey from pickup to drop-off.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Lock,
    title: "Secure Payments",
    description: "All transactions are encrypted and processed securely. Your financial data is never stored on our servers.",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: User,
    title: "Anonymous Calling",
    description: "Contact your driver without revealing your personal phone number. Privacy protected at every step.",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: Phone,
    title: "24/7 Support",
    description: "Our safety team is available around the clock to assist with any concerns during or after your trip.",
    color: "text-teal-600",
    bg: "bg-teal-50",
  },
];

export default function SafetyHighlights() {
  return (
    <section id="safety" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <span className="inline-block bg-brand-red/10 text-brand-red font-bold text-sm px-4 py-1.5 rounded-full mb-4">
              Safety First
            </span>
            <h2 className="section-title mb-6">
              Your Safety Is Our{" "}
              <span className="text-gradient">Top Priority</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              We have built multiple layers of protection into every Yango ride. From driver vetting to real-time monitoring, we never compromise on your safety.
            </p>
            <div className="space-y-4 mb-8">
              {["100% background-checked drivers", "Real-time GPS tracking on every trip", "Insurance coverage on all rides", "24/7 safety monitoring team"].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-brand-red rounded-full flex items-center justify-center flex-shrink-0">
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
            <Link
              href="/safety"
              className="bg-brand-red text-white font-bold px-6 py-3 rounded-xl hover:bg-brand-redDark transition-all duration-200 active:scale-95 inline-flex items-center gap-2"
            >
              Learn About Safety <ArrowRight size={18} />
            </Link>
          </div>

          {/* Right Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {safetyFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-brand-light rounded-2xl p-5 hover:shadow-md transition-all duration-300 group"
                >
                  <div className={"w-11 h-11 " + feature.bg + " rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"}>
                    <Icon size={20} className={feature.color} />
                  </div>
                  <h3 className="font-bold text-brand-dark mb-2 text-sm">{feature.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
