import Link from "next/link";
import { ArrowRight, DollarSign, Clock, Star, Users } from 'lucide-react';

const benefits = [
  { icon: DollarSign, label: "Earn up to $2,500/month", color: "text-green-500", bg: "bg-green-50" },
  { icon: Clock, label: "Flexible hours, your schedule", color: "text-blue-500", bg: "bg-blue-50" },
  { icon: Star, label: "Weekly bonuses & incentives", color: "text-yellow-500", bg: "bg-yellow-50" },
  { icon: Users, label: "50,000+ driver community", color: "text-purple-500", bg: "bg-purple-50" },
];

export default function DriverCTASection() {
  return (
    <section id="driver-cta" className="py-20 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-dark rounded-3xl overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left */}
            <div className="p-10 md:p-14 text-white">
              <span className="inline-block bg-brand-red/20 text-brand-red font-bold text-sm px-4 py-1.5 rounded-full mb-6">
                Drive with Yango
              </span>
              <h2 className="text-3xl md:text-4xl font-black leading-tight mb-4">
                Turn Your Car Into a{" "}
                <span className="text-brand-red">Money Machine</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-8">
                Join 50,000+ drivers earning great income on their own schedule. Sign up in minutes, start earning today.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {benefits.map((b) => {
                  const Icon = b.icon;
                  return (
                    <div key={b.label} className="flex items-center gap-3">
                      <div className={"w-9 h-9 " + b.bg + " rounded-xl flex items-center justify-center flex-shrink-0"}>
                        <Icon size={16} className={b.color} />
                      </div>
                      <span className="text-white/80 text-sm font-medium">{b.label}</span>
                    </div>
                  );
                })}
              </div>

              <Link
                href="/driver"
                className="bg-brand-red text-white font-bold px-8 py-4 rounded-xl hover:bg-brand-redDark transition-all duration-200 active:scale-95 inline-flex items-center gap-2 text-lg"
              >
                Start Driving Today <ArrowRight size={20} />
              </Link>
            </div>

            {/* Right */}
            <div className="relative overflow-hidden min-h-64 lg:min-h-0">
              <img
                src="https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=920911504028810"
                alt="Happy Yango driver"
                className="absolute inset-0 w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/80 to-transparent lg:from-transparent" />
              <div className="absolute bottom-8 right-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 text-white">
                <div className="text-3xl font-black text-brand-red mb-1">$2,500</div>
                <div className="text-sm text-white/70">Average monthly earnings</div>
                <div className="flex items-center gap-1 mt-2">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} size={12} className="fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-xs text-white/60 ml-1">Top driver rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
