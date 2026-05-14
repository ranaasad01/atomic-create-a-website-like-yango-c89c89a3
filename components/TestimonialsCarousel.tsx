"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Sarah M.",
    city: "Dubai",
    avatar: "https://mormonartist.net/images/interviews/sarah-m-eden/sarah-m-eden-01.jpg",
    rating: 5,
    text: "Yango has completely changed how I commute. The drivers are always professional, the cars are clean, and I've never waited more than 3 minutes. Absolutely love it!",
    service: "Ride",
  },
  {
    id: 2,
    name: "Ahmed K.",
    city: "Cairo",
    avatar: "https://chicago.medicine.uic.edu/medicine/wp-content/uploads/sites/9/2024/07/Headshot_Ahmed-K-Mohamed-Ahmed-157x180.jpg",
    rating: 5,
    text: "The food delivery is incredibly fast. I ordered from my favorite restaurant and it arrived in 22 minutes — still hot! The app is super easy to use too.",
    service: "Food Delivery",
  },
  {
    id: 3,
    name: "Amara N.",
    city: "Lagos",
    avatar: "https://media.licdn.com/dms/image/v2/D5603AQG6-UROtRBS3Q/profile-displayphoto-scale_200_200/B56ZlnufEwJ4AY-/0/1758381863863?e=2147483647&v=beta&t=1mPHZFkCCgSrq21J-kIwi83AsLVkPXlAEhmSEtNRj_M",
    rating: 5,
    text: "I use Yango every single day for my commute. The pricing is fair and transparent — no surge pricing surprises. The safety features give me peace of mind.",
    service: "Ride",
  },
  {
    id: 4,
    name: "David O.",
    city: "Nairobi",
    avatar: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Davido_2024_%28cropped%29.jpg/960px-Davido_2024_%28cropped%29.jpg",
    rating: 5,
    text: "Sent an urgent package across the city using Yango Courier. It arrived in 45 minutes with real-time tracking. Saved my business deal that day!",
    service: "Courier",
  },
  {
    id: 5,
    name: "Fatima A.",
    city: "Casablanca",
    avatar: "http://angeluspress.org/cdn/shop/products/FATIMA_1_grande.jpg?v=1506115270",
    rating: 5,
    text: "The intercity service is a game changer. Comfortable seats, fixed prices, and on-time departures. I travel between cities every week now without stress.",
    service: "Intercity",
  },
  {
    id: 6,
    name: "Giorgi T.",
    city: "Tbilisi",
    avatar: "https://media.licdn.com/dms/image/v2/D4E03AQFme06DEntvrA/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1718637098696?e=2147483647&v=beta&t=8Nisjk67UNFFsCJUWprxtGSLIf1jb5GdS1UOC8K7W0I",
    rating: 5,
    text: "Best ride-hailing app in Georgia by far. The drivers are friendly, the app works flawlessly, and customer support actually responds quickly. 10/10!",
    service: "Ride",
  },
];

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(testimonials.length / perPage);

  const prev = () => setCurrent((c) => (c === 0 ? totalPages - 1 : c - 1));
  const next = () => setCurrent((c) => (c === totalPages - 1 ? 0 : c + 1));

  const visible = testimonials.slice(current * perPage, current * perPage + perPage);

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-brand-red/10 text-brand-red font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            Testimonials
          </span>
          <h2 className="section-title">
            Loved by{" "}
            <span className="text-gradient">Millions of Riders</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Real stories from real riders across our cities. See why Yango is the top-rated ride-hailing app.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {visible.map((t) => (
            <div key={t.id} className="bg-brand-light rounded-2xl p-6 hover:shadow-md transition-all duration-300">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed mb-5 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-red/20 rounded-full flex items-center justify-center overflow-hidden">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                    }}
                  />
                  <span className="text-brand-red font-bold text-sm absolute">{t.name[0]}</span>
                </div>
                <div>
                  <div className="font-bold text-brand-dark text-sm">{t.name}</div>
                  <div className="text-gray-400 text-xs">{t.city} &bull; {t.service}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="w-10 h-10 bg-brand-light rounded-full flex items-center justify-center hover:bg-brand-red hover:text-white transition-all duration-200"
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={"h-2 rounded-full transition-all duration-300 " + (i === current ? "w-8 bg-brand-red" : "w-2 bg-gray-300")}
                aria-label={"Page " + (i + 1)}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 bg-brand-light rounded-full flex items-center justify-center hover:bg-brand-red hover:text-white transition-all duration-200"
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
