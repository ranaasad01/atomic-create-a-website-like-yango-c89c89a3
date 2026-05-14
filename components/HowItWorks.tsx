import { Smartphone, MapPin, Car, Star } from 'lucide-react';

const steps = [
  {
    step: "01",
    icon: Smartphone,
    title: "Download the App",
    description: "Get the Yango app on iOS or Android. Sign up in under 60 seconds — no paperwork needed.",
    color: "text-brand-red",
    bg: "bg-red-50",
  },
  {
    step: "02",
    icon: MapPin,
    title: "Set Your Destination",
    description: "Enter your pickup point and destination. Our smart routing finds the fastest path.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    step: "03",
    icon: Car,
    title: "Get Matched Instantly",
    description: "A nearby verified driver accepts your ride. Track them in real-time on the map.",
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    step: "04",
    icon: Star,
    title: "Ride & Rate",
    description: "Enjoy your ride and pay cashlessly. Rate your driver to help keep our community great.",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-brand-red/10 text-brand-red font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            How It Works
          </span>
          <h2 className="section-title">
            Ride in{" "}
            <span className="text-gradient">4 Simple Steps</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Getting a ride with Yango is as easy as it gets. From app download to arrival in minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-brand-red via-blue-400 to-purple-400 opacity-30" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.step} className="relative flex flex-col items-center text-center group">
                <div className="relative mb-6">
                  <div className={"w-20 h-20 " + step.bg + " rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm"}>
                    <Icon size={32} className={step.color} />
                  </div>
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-brand-dark text-white text-xs font-black rounded-full flex items-center justify-center">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-lg font-black text-brand-dark mb-3">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-black text-brand-red mb-2">3 min</div>
              <div className="text-gray-500 font-medium">Average pickup time</div>
            </div>
            <div>
              <div className="text-4xl font-black text-brand-red mb-2">4.9★</div>
              <div className="text-gray-500 font-medium">Average driver rating</div>
            </div>
            <div>
              <div className="text-4xl font-black text-brand-red mb-2">99.2%</div>
              <div className="text-gray-500 font-medium">On-time arrival rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
