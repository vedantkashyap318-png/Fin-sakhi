import React from 'react';
import { ShoppingBag, Phone, MessageCircle, Share2, Menu } from 'lucide-react';
import { BookConfig } from '../data/books';
import { OFFICIAL_GPAY_PHONE } from '../types';

interface HeaderProps {
  book: BookConfig;
  onOrderClick: () => void;
  onContactClick: () => void;
  onOrderHistoryClick: () => void;
  onShareClick: () => void;
  onOpenMenu: () => void;
  orderTotal: number;
  ordersCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  book,
  onOrderClick,
  onContactClick,
  onOrderHistoryClick,
  onShareClick,
  onOpenMenu,
  orderTotal,
  ordersCount,
}) => {
  const { theme } = book;
  const whatsappUrl = `https://wa.me/91${OFFICIAL_GPAY_PHONE}?text=${encodeURIComponent(
    book.whatsappInquiryMessage
  )}`;

  return (
    <header className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b ${theme.headerBorder} shadow-xs transition-colors duration-200`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 sm:gap-8 h-16">
          {/* Zone 1: Brand Wordmark */}
          <a
            href={`?book=${book.slug}`}
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity min-w-0"
            aria-label={`${book.title} - ${book.subtitle}`}
          >
            {book.headerLogoImage ? (
              <>
                <img
                  src={book.headerLogoImage}
                  alt={book.title}
                  className="h-9 sm:h-11 w-auto object-contain"
                />
                <span
                  className={`hidden sm:inline-block text-xs font-normal ${theme.headerSubtitleText} ml-1 border-l ${theme.headerSubtitleBorder} pl-2`}
                >
                  {book.subtitle}
                </span>
              </>
            ) : (
              <>
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="h-10 w-7 rounded object-cover border border-teal-200 shadow-2xs shrink-0"
                />
                <div className="min-w-0">
                  <span className="block text-sm sm:text-base font-extrabold text-teal-950 font-devanagari truncate max-w-[165px] sm:max-w-none">
                    {book.title}
                  </span>
                  <span className="hidden sm:block text-[11px] font-medium text-pink-700 truncate">
                    {book.subtitle} · प्रतिमा
                  </span>
                </div>
              </>
            )}
          </a>

          {/* Zone 2: Single-line Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700">
            <a
              href="#book-preview"
              className={`${theme.navHoverText} transition-colors whitespace-nowrap shrink-0`}
            >
              पुस्तक दर्शन (Preview)
            </a>
            <a
              href="#about-author"
              className={`${theme.navHoverText} transition-colors whitespace-nowrap shrink-0`}
            >
              लेखिका परिचय (Author)
            </a>
            <button
              type="button"
              onClick={onOrderHistoryClick}
              className={`${theme.navHoverText} transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5`}
            >
              <span>ऑर्डर इतिहास (History)</span>
              {ordersCount > 0 && (
                <span
                  className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center tabular-nums ${theme.countBadge}`}
                >
                  {ordersCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={onContactClick}
              className={`${theme.navHoverText} transition-colors whitespace-nowrap shrink-0 cursor-pointer`}
            >
              संपर्क (Contact Us)
            </button>
          </nav>

          {/* Zone 3: Actions + Right-Side Hamburger Menu */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href={`tel:+91${OFFICIAL_GPAY_PHONE}`}
              className={`hidden xl:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${theme.softBtn}`}
              title="Call seller"
            >
              <Phone className={`w-3.5 h-3.5 ${theme.kickerIcon}`} />
              <span>+91 {OFFICIAL_GPAY_PHONE}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onShareClick}
              className={`hidden sm:flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${theme.softBtn}`}
              title="Share book with friends or family"
            >
              <Share2 className={`w-3.5 h-3.5 ${theme.kickerIcon}`} />
              <span>Share</span>
            </button>

            <button
              type="button"
              onClick={onOrderClick}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold shadow-sm rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${theme.primaryBtn}`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="tabular-nums">Order Now · ₹{orderTotal}</span>
            </button>

            {/* Right-Side Hamburger Menu Button */}
            <button
              type="button"
              onClick={onOpenMenu}
              aria-label="Open books and navigation menu"
              title="Menu & Books"
              className={`p-2 rounded-lg transition-colors cursor-pointer shrink-0 ${theme.softBtn}`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
