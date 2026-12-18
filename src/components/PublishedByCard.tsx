import React, { useState } from 'react';
import { BookOpen, MapPin, Phone, Mail } from 'lucide-react';

const PUBLISHER_LOGO_URL = '/assets/aistudio/InShot_20261126_225650444_b5531661.jpg';

const SERVICES = [
  'Book Publishing',
  'Book Printing',
  'ISBN Assistance',
  'Author Support',
  'Distribution',
];

export const PublishedByCard: React.FC = () => {
  const [logoError, setLogoError] = useState(false);

  return (
    <section
      id="published-by"
      aria-labelledby="published-by-heading"
      className="mt-12 bg-white rounded-2xl border border-rose-200/80 shadow-xs overflow-hidden scroll-mt-20"
    >
      {/* Subtle maroon & gold editorial top bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-rose-900 via-amber-500 to-rose-900" />

      <div className="p-6 sm:p-10">
        {/* Top Centered Editorial Identity */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-amber-800 uppercase">
            <span className="h-px w-8 bg-amber-400/80" aria-hidden="true" />
            <span>PUBLISHED BY</span>
            <span className="h-px w-8 bg-amber-400/80" aria-hidden="true" />
          </div>

          {/* Centered Ved Shaili Publications Logo on clean light/white background */}
          <div className="mt-5 bg-white rounded-2xl border border-rose-100 px-6 py-4 sm:px-8 sm:py-5 shadow-2xs w-full max-w-[300px] sm:max-w-[340px] flex items-center justify-center">
            {logoError ? (
              <div className="flex flex-col items-center gap-2 py-4 text-rose-900">
                <BookOpen className="w-10 h-10 text-amber-600" aria-hidden="true" />
                <span className="font-devanagari text-lg font-bold">वेद शैली पब्लिकेशन्स</span>
                <span className="text-xs font-semibold tracking-wider text-rose-800">
                  VED SHAILI PUBLICATIONS
                </span>
              </div>
            ) : (
              <img
                src={PUBLISHER_LOGO_URL}
                alt="Ved Shaili Publications Logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="w-full h-auto max-h-40 sm:max-h-44 object-contain"
              />
            )}
          </div>

          <h2
            id="published-by-heading"
            className="mt-5 text-xl sm:text-2xl font-extrabold tracking-wide text-rose-950"
          >
            VED SHAILI PUBLICATION
          </h2>
          <p className="mt-1 text-base sm:text-lg font-bold text-rose-800 font-devanagari">
            वेद शैली पब्लिकेशन्स
          </p>
          <p className="mt-1.5 text-sm sm:text-base italic font-medium text-amber-800">
            Where Ideas Become Books.
          </p>

          <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-devanagari">
            FinSakhi – वित्तीय साक्षरता से सशक्त नारी is proudly published by Ved Shaili Publication,
            an independent publishing house dedicated to bringing meaningful knowledge, literature,
            and empowering stories to readers.
          </p>
        </div>

        {/* Compact Publisher Footer Details */}
        <div className="mt-8 pt-6 border-t border-rose-100 max-w-4xl mx-auto space-y-4 text-xs text-slate-600">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#FCF9F9] rounded-xl border border-rose-100/90 p-4 sm:p-5">
            {/* Registered Office */}
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-0.5">
                <div className="font-semibold text-rose-950">Registered Office</div>
                <p className="leading-relaxed text-slate-600">
                  Shop No. 6, Ground Floor, Bhaveshwar Callista 3, Kalamboli, Sector 16E, Plot No.
                  10 C, Navi Mumbai – 410218, Maharashtra, India
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <div className="font-semibold text-rose-950">Contact</div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <a
                    href="tel:+918169903748"
                    className="font-mono font-semibold text-slate-800 hover:text-rose-800 transition-colors whitespace-nowrap"
                  >
                    +91 81699 03748
                  </a>
                  <span className="text-amber-500" aria-hidden="true">
                    |
                  </span>
                  <a
                    href="mailto:vedshailipublication@gmail.com"
                    className="inline-flex items-center gap-1 font-medium text-slate-800 hover:text-rose-800 transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
                    <span>vedshailipublication@gmail.com</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Services Line */}
          <div className="text-center space-y-2 pt-1">
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-slate-700">
              <span className="font-semibold text-rose-900">Services:</span>
              {SERVICES.map((service, index) => (
                <React.Fragment key={service}>
                  <span>{service}</span>
                  {index < SERVICES.length - 1 && (
                    <span className="text-amber-500" aria-hidden="true">
                      |
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            <p className="text-[11px] text-slate-500">
              © 2025–2026 Ved Shaili Publication. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
