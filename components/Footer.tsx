import Link from "next/link";
import { MessageCircle as Twitter, Globe as Facebook, Briefcase as Linkedin, Camera as Instagram, Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/about#careers" },
    { label: "Press", href: "/about#press" },
    { label: "Blog", href: "/about#blog" },
  ],
  Services: [
    { label: "Ride", href: "/services#ride" },
    { label: "Food Delivery", href: "/services#food" },
    { label: "Courier", href: "/services#courier" },
    { label: "Intercity", href: "/services#intercity" },
  ],
  Drivers: [
    { label: "Become a Driver", href: "/driver" },
    { label: "Driver App", href: "/driver#app" },
    { label: "Earnings", href: "/driver#earnings" },
    { label: "Support", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "Safety", href: "/safety" },
  ],
};

const socialLinks = [
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-brand-red rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-xl">Y</span>
              </div>
              <span className="font-black text-2xl tracking-tight">Yango</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Your city, your way. Fast, safe, and reliable rides at your fingertips — available 24/7 across 30+ cities.
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-brand-red flex-shrink-0" />
                <span>support@yango.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-brand-red flex-shrink-0" />
                <span>+1 (800) YANGO-GO</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-brand-red flex-shrink-0" />
                <span>Available in 30+ cities worldwide</span>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-brand-red text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Yango Technologies Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-brand-red transition-colors duration-200"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
