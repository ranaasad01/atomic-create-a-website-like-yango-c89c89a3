"use client";

import { useState } from "react";
import { MapPin, Navigation, ArrowRight, Star } from 'lucide-react';

export default function HeroSection() {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [rideType, setRideType] = useState("Economy");

  function handleBook(e: React.FormEvent) {
    e.preventDefault();
    const from = pickup || "Current Location";
    const to = destination || "Destination";
    alert("Booking " + rideType + " ride from " + from + " to " + to);
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-gray-900 to-black">
        <div className="absolute inset-0 opacity-60 bg-hero-pattern" />
        <img
          src="https://img.freepik.com/free-photo/los-angeles-downtown-buildings-night_649448-298.jpg?semt=ais_hybrid&w=740&q=80"
          alt="City at night"
          className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-luminosity"
        />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-red/20 rounded-full blur-3xl animate-pulse-slow" />
        <div
          className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-brand-orange/10 rounded-full blur-2xl animate-pulse-slow"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <Star size={14} className="text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-medium">4.9 rated by 2M+ riders</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6">
              Your City,{" "}
              <span className="text-brand-red">Your Way</span>
            </h1>
            <p className="text-xl text-white/70 leading-relaxed mb-8 max-w-lg">
              Fast, safe, and affordable rides at your fingertips. Book in seconds, arrive in minutes. Available 24/7 across 30+ cities.
            </p>
            <div className="flex flex-wrap gap-6 text-sm text-white/60">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>2M+ Happy Riders</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
                <span>50K+ Active Drivers</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                <span>30+ Cities</span>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div id="booking" className="bg-white rounded-3xl shadow-2xl p-6 md:p-8">
            <h2 className="text-2xl font-black text-brand-dark mb-2">Book a Ride</h2>
            <p className="text-gray-500 text-sm mb-6">Enter your pickup and destination to get started</p>

            <form onSubmit={handleBook} className="space-y-4">
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <div className="w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow" />
                </div>
                <input
                  type="text"
                  placeholder="Pickup location"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="w-full bg-brand-light border border-gray-200 rounded-xl pl-10 pr-12 py-4 text-brand-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-red hover:text-brand-redDark transition-colors"
                  onClick={() => setPickup("Current Location")}
                  aria-label="Use current location"
                >
                  <Navigation size={18} />
                </button>
              </div>

              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <div className="w-3 h-3 bg-brand-red rounded-full border-2 border-white shadow" />
                </div>
                <input
                  type="text"
                  placeholder="Where to?"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-brand-light border border-gray-200 rounded-xl pl-10 pr-12 py-4 text-brand-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-red transition-colors"
                  aria-label="Search destination"
                >
                  <MapPin size={18} />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {["Economy", "Comfort", "Premium"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setRideType(type)}
                    className={
                      rideType === type
                        ? "py-2.5 rounded-xl text-sm font-semibold border-2 transition-all border-brand-red bg-brand-red/5 text-brand-red"
                        : "py-2.5 rounded-xl text-sm font-semibold border-2 transition-all border-gray-200 text-gray-500 hover:border-brand-red hover:text-brand-red"
                    }
                  >
                    {type}
                  </button>
                ))}
              </div>

              <button
                type="submit"
                className="w-full bg-brand-red text-white font-bold py-4 rounded-xl hover:bg-brand-redDark transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 text-lg"
              >
                Book Now
                <ArrowRight size={20} />
              </button>
            </form>

            <p className="text-center text-xs text-gray-400 mt-4">
              No hidden fees. Cancel anytime. Safe &amp; insured rides.
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 animate-bounce">
        <span className="text-xs">Scroll to explore</span>
        <div className="w-5 h-8 border-2 border-white/30 rounded-full flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
