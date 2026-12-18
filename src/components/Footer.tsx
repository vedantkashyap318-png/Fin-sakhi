import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BookConfig } from '../data/books';
import { OFFICIAL_GPAY_PHONE } from '../types';

interface FooterProps {
  book: BookConfig;
  orderTotal: number;
  onContactClick: () => void;
  onTermsClick: () => void;
  onPayClick: () => void;
  onOrderHistoryClick?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  book,
  orderTotal,
  onContactClick,
  onTermsClick,
  onPayClick,
  onOrderHistoryClick,
}) => {
  const { theme } = book;
  const whatsappUrl = `https://wa.me/91${OFFICIAL_GPAY_PHONE}?text=${encodeURIComponent(
    book.whatsappInquiryMessage
  )}`;

  return (
    <footer className="bg-slate-900 text-slate-300 mt-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-slate-800">
          {/* Col 1: Active Book Brand & Synopsis */}
          <div className="space-y-3">
            <div className="text-xl font-bold text-white font-devanagari">
              <span className={theme.footerTitleAccent}>{book.title}</span>
            </div>
            <p className={`text-xs ${theme.footerSubtext} font-devanagari`}>
              {book.subtitle}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed font-devanagari">
              {book.footerBlurb}
            </p>
            <div className="pt-2">
              <span className="text-xs font-mono text-slate-400 tabular-nums">
                ISBN: {book.isbn} · MRP ₹{book.pricePerUnit} · {book.publisher}
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links & Store Policies */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Links & Policies
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={onPayClick}
                  className={`${theme.footerHoverLink} transition-colors cursor-pointer text-left tabular-nums`}
                >
                  Order Book · ₹{orderTotal} (Incl. Delivery)
                </button>
              </li>
              {onOrderHistoryClick && (
                <li>
                  <button
                    type="button"
                    onClick={onOrderHistoryClick}
                    className={`${theme.footerHoverLink} transition-colors cursor-pointer text-left`}
                  >
                    View Order History (पूर्व ऑर्डर)
                  </button>
                </li>
              )}
              <li>
                <button
                  type="button"
                  onClick={onTermsClick}
                  className={`${theme.footerHoverLink} transition-colors cursor-pointer text-left`}
                >
                  Store Terms & Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onContactClick}
                  className={`${theme.footerHoverLink} transition-colors cursor-pointer text-left`}
                >
                  Contact Us (Let’s Get Talking)
                </button>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors text-left flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Bulk Order & Workshop Inquiries</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Registered Office & Direct Reach */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Registered Office & Direct Contact
            </h4>

            <div className="p-3.5 bg-slate-800/80 rounded-xl border border-slate-700/80 space-y-2 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className={`w-4 h-4 ${theme.footerPinIcon} shrink-0 mt-0.5`} />
                <div>
                  <span className="font-semibold text-white block">Vedant K</span>
                  <span className="text-slate-300">navi mumbai, Maharashtra</span>
                </div>
              </div>

              <div className="border-t border-slate-700/60 pt-2 space-y-1.5">
                <a
                  href="mailto:prakrish31@gmail.com"
                  className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-mono">prakrish31@gmail.com</span>
                </a>

                <a
                  href={`tel:+91${OFFICIAL_GPAY_PHONE}`}
                  className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-mono">+91 {OFFICIAL_GPAY_PHONE}</span>
                </a>
              </div>
            </div>

            <p className="text-[11px] text-slate-400">
              Questions, feedback, or partnership ideas? We reply within 1 business day.
            </p>
          </div>
        </div>

        {/* Bottom copyright & attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {book.title} (लेखिका: प्रतिमा). All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Direct Author Storefront</span>
            <span>·</span>
            <span>Navi Mumbai, Maharashtra</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
