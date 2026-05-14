"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Safety", href: "/safety" },
  { label: "Cities", href: "/cities" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={
        scrolled
          ? "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white shadow-md"
          : "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent"
      }
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-brand-red rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
              <span className="text-white font-black text-lg">Y</span>
            </div>
            <span
              className={
                scrolled
                  ? "font-black text-2xl tracking-tight text-brand-dark"
                  : "font-black text-2xl tracking-tight text-white"
              }
            >
              Yango
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  scrolled
                    ? "font-semibold transition-colors duration-200 hover:text-brand-red text-gray-700"
                    : "font-semibold transition-colors duration-200 hover:text-brand-red text-white/90"
                }
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/driver"
              className={
                scrolled
                  ? "font-semibold transition-colors duration-200 hover:text-brand-red text-gray-700"
                  : "font-semibold transition-colors duration-200 hover:text-brand-red text-white/90"
              }
            >
              Become a Driver
            </Link>
            <Link
              href="/#booking"
              className="bg-brand-red text-white font-bold px-5 py-2.5 rounded-xl hover:bg-brand-redDark transition-all duration-200 active:scale-95 inline-flex items-center gap-2 text-sm"
            >
              Book a Ride
            </Link>
          </div>

          <button
            className={
              scrolled
                ? "md:hidden p-2 rounded-lg transition-colors text-brand-dark"
                : "md:hidden p-2 rounded-lg transition-colors text-white"
            }
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden bg-white rounded-2xl shadow-xl mb-4 overflow-hidden">
            <div className="px-4 py-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-4 py-3 text-gray-700 font-semibold hover:bg-brand-light hover:text-brand-red rounded-xl transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/driver"
                className="block px-4 py-3 text-gray-700 font-semibold hover:bg-brand-light hover:text-brand-red rounded-xl transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Become a Driver
              </Link>
              <div className="pt-2">
                <Link
                  href="/#booking"
                  className="bg-brand-red text-white font-bold px-6 py-3 rounded-xl hover:bg-brand-redDark transition-all duration-200 w-full flex items-center justify-center"
                  onClick={() => setIsOpen(false)}
                >
                  Book a Ride
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
