import { Star, Download } from 'lucide-react';

export default function AppDownloadSection() {
  return (
    <section id="app-download" className="py-20 bg-brand-red overflow-hidden relative">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="text-white">
            <span className="inline-block bg-white/20 text-white font-bold text-sm px-4 py-1.5 rounded-full mb-6">
              Download the App
            </span>
            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6">
              Ride Smarter with the Yango App
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              Book rides, track your driver, pay cashlessly, and manage everything from one powerful app. Available on iOS and Android.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              {/* App Store */}
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-black text-white px-5 py-3.5 rounded-2xl hover:bg-gray-900 transition-colors group"
              >
                <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <div>
                  <div className="text-xs text-white/70">Download on the</div>
                  <div className="font-bold text-sm">App Store</div>
                </div>
              </a>

              {/* Google Play */}
              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-black text-white px-5 py-3.5 rounded-2xl hover:bg-gray-900 transition-colors group"
              >
                <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3.18 23.76c.3.17.64.24.99.2l12.6-7.27-2.72-2.72-10.87 9.79zM.5 1.4C.19 1.73 0 2.25 0 2.93v18.14c0 .68.19 1.2.51 1.53l.08.08 10.16-10.16v-.24L.58 1.32.5 1.4zM20.49 10.7l-2.89-1.67-3.05 3.05 3.05 3.05 2.91-1.68c.83-.48.83-1.27-.02-1.75zM3.18.24L15.78 7.5l-2.72 2.72L2.19.43c.3-.17.64-.24.99-.19z" />
                </svg>
                <div>
                  <div className="text-xs text-white/70">Get it on</div>
                  <div className="font-bold text-sm">Google Play</div>
                </div>
              </a>
            </div>

            <div className="flex items-center gap-6 text-white/70 text-sm">
              <div className="flex items-center gap-1">
                <Star size={14} className="fill-yellow-400 text-yellow-400" />
                <span className="font-bold text-white">4.9</span>
                <span>App Store</span>
              </div>
              <div className="flex items-center gap-1">
                <Star size={14} className="fill-yellow-400 text-yellow-400" />
                <span className="font-bold text-white">4.8</span>
                <span>Google Play</span>
              </div>
              <div className="flex items-center gap-1">
                <Download size={14} />
                <span>10M+ Downloads</span>
              </div>
            </div>
          </div>

          {/* Right - Phone mockup */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-64 h-[500px] bg-black rounded-[3rem] border-4 border-gray-800 shadow-2xl overflow-hidden relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-b-2xl z-10" />
                <img
                  src="https://play-lh.googleusercontent.com/ou3Sn39oI0wNtpIaC4cN57erJYVMSb_8_ABi1zsM-xYPIHex3SLeCBTDo-xojQEs_nQ"
                  alt="Yango App"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
              </div>
              {/* Floating badges */}
              <div className="absolute -left-8 top-20 bg-white rounded-2xl shadow-xl p-3 flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-sm">✓</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-brand-dark">Driver Matched!</div>
                  <div className="text-xs text-gray-400">3 min away</div>
                </div>
              </div>
              <div className="absolute -right-8 bottom-32 bg-white rounded-2xl shadow-xl p-3 flex items-center gap-2">
                <div className="w-8 h-8 bg-brand-red/10 rounded-full flex items-center justify-center">
                  <span className="text-brand-red text-sm">★</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-brand-dark">4.9 Rating</div>
                  <div className="text-xs text-gray-400">2M+ reviews</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
