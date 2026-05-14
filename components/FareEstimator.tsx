"use client";

import { useState } from "react";
import { Car, Clock, DollarSign } from 'lucide-react';

const rideTypes = [
  { name: "Economy", multiplier: 1.0, time: "3-5", icon: "🚗" },
  { name: "Comfort", multiplier: 1.4, time: "2-4", icon: "🚙" },
  { name: "Premium", multiplier: 2.0, time: "2-3", icon: "🏎️" },
  { name: "XL", multiplier: 1.6, time: "4-6", icon: "🚐" },
];

const BASE_FARE = 2.5;
const PER_KM = 0.9;

export default function FareEstimator() {
  const [distance, setDistance] = useState(5);
  const [selected, setSelected] = useState("Economy");

  const selectedType = rideTypes.find((r) => r.name === selected) || rideTypes[0];
  const fare = (BASE_FARE + distance * PER_KM) * selectedType.multiplier;

  return (
    <section id="fare-estimator" className="py-20 bg-brand-dark text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-hero-pattern opacity-40" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <span className="inline-block bg-brand-red/20 text-brand-red font-bold text-sm px-4 py-1.5 rounded-full mb-4">
              Fare Estimator
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-6">
              Know Your Fare{" "}
              <span className="text-brand-red">Before You Ride</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              No surprises. Get an instant fare estimate before booking. Transparent pricing with no hidden charges.
            </p>
            <div className="space-y-3 text-white/60 text-sm">
              <div className="flex items-center gap-3">
                <DollarSign size={16} className="text-brand-red" />
                <span>Base fare: $2.50 + $0.90/km</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={16} className="text-brand-red" />
                <span>Surge pricing applies during peak hours</span>
              </div>
              <div className="flex items-center gap-3">
                <Car size={16} className="text-brand-red" />
                <span>Price varies by vehicle category</span>
              </div>
            </div>
          </div>

          {/* Estimator Card */}
          <div className="bg-white rounded-3xl p-8 text-brand-dark shadow-2xl">
            <h3 className="text-xl font-black mb-6">Estimate Your Fare</h3>

            {/* Distance Slider */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <label className="font-semibold text-gray-700 text-sm">Distance</label>
                <span className="font-black text-brand-red text-lg">{distance} km</span>
              </div>
              <input
                type="range"
                min={1}
                max={50}
                value={distance}
                onChange={(e) => setDistance(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-brand-red"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>1 km</span>
                <span>50 km</span>
              </div>
            </div>

            {/* Ride Type Selection */}
            <div className="mb-6">
              <label className="font-semibold text-gray-700 text-sm block mb-3">Ride Type</label>
              <div className="grid grid-cols-2 gap-2">
                {rideTypes.map((type) => (
                  <button
                    key={type.name}
                    onClick={() => setSelected(type.name)}
                    className={
                      selected === type.name
                        ? "flex items-center gap-2 p-3 rounded-xl border-2 border-brand-red bg-brand-red/5 transition-all"
                        : "flex items-center gap-2 p-3 rounded-xl border-2 border-gray-200 hover:border-brand-red/50 transition-all"
                    }
                  >
                    <span className="text-xl">{type.icon}</span>
                    <div className="text-left">
                      <div className={"text-sm font-bold " + (selected === type.name ? "text-brand-red" : "text-gray-700")}>
                        {type.name}
                      </div>
                      <div className="text-xs text-gray-400">{type.time} min</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Fare Display */}
            <div className="bg-brand-light rounded-2xl p-5 text-center">
              <p className="text-gray-500 text-sm mb-1">Estimated fare</p>
              <div className="text-4xl font-black text-brand-red mb-1">
                ${fare.toFixed(2)}
              </div>
              <p className="text-gray-400 text-xs">
                {selectedType.time} min pickup &bull; {distance} km trip
              </p>
            </div>

            <button className="w-full mt-4 bg-brand-red text-white font-bold py-3.5 rounded-xl hover:bg-brand-redDark transition-all duration-200 active:scale-95">
              Book This Ride
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
