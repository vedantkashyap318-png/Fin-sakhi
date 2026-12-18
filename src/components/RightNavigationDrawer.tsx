import React, { useEffect } from 'react';
import {
  X,
  BookOpen,
  Award,
  Building2,
  Eye,
  ShoppingBag,
  History,
  FileText,
  Phone,
  Share2,
  Check,
  ChevronRight,
} from 'lucide-react';
import { BookConfig, ORDERED_BOOKS } from '../data/books';
import { BookId } from '../types';

interface RightNavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeBook: BookConfig;
  onSelectBook: (bookId: BookId) => void;
  orderTotal: number;
  ordersCount: number;
  onOrderClick: () => void;
  onOrderHistoryClick: () => void;
  onTermsClick: () => void;
  onContactClick: () => void;
  onShareClick: () => void;
}

export const RightNavigationDrawer: React.FC<RightNavigationDrawerProps> = ({
  isOpen,
  onClose,
  activeBook,
  onSelectBook,
  orderTotal,
  ordersCount,
  onOrderClick,
  onOrderHistoryClick,
  onTermsClick,
  onContactClick,
  onShareClick,
}) => {
  const { theme } = activeBook;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleJumpToSection = (sectionId: string) => {
    onClose();
    setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Store navigation menu"
      onClick={onClose}
    >
      <aside
        className="relative w-full max-w-sm bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className={`${theme.modalHeader} px-5 py-4 flex items-center justify-between shrink-0`}>
          <div>
            <p className={`text-[11px] uppercase tracking-wider font-semibold ${theme.modalHeaderSub}`}>
              Pratima Author Store
            </p>
            <h2 className="text-base sm:text-lg font-bold font-devanagari mt-0.5">
              पुस्तक एवं मेनू (Books & Menu)
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Books Switcher Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Select Book · लेखिका की पुस्तकें ({ORDERED_BOOKS.length})
              </h3>
            </div>

            <div className="space-y-2.5">
              {ORDERED_BOOKS.map((book) => {
                const isSelected = book.id === activeBook.id;
                return (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => {
                      onSelectBook(book.id);
                      onClose();
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                      isSelected
                        ? theme.drawerActiveCard
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                    }`}
                  >
                    <div className="w-14 h-20 rounded-lg overflow-hidden border border-slate-200 bg-slate-50 shrink-0 shadow-2xs">
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-bold text-sm text-slate-900 font-devanagari leading-snug">
                          {book.title}
                        </h4>
                        {isSelected && (
                          <span
                            className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${theme.drawerActiveTag}`}
                          >
                            <Check className="w-3 h-3" />
                            <span>Active</span>
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-600 font-devanagari line-clamp-1">
                        {book.subtitle}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500 pt-0.5">
                        <span className="font-mono font-bold text-slate-900 tabular-nums">
                          ₹{book.pricePerUnit}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{book.publisher}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Section Navigation */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
              On This Page · त्वरित नेविगेशन
            </h3>

            <nav className="space-y-1" aria-label="Book sections">
              <button
                type="button"
                onClick={() => handleJumpToSection('book-preview')}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Eye className={`w-4 h-4 ${theme.kickerIcon}`} />
                  <span>Book Overview & Gallery</span>
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                type="button"
                onClick={() => handleJumpToSection('about-book')}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <BookOpen className={`w-4 h-4 ${theme.kickerIcon}`} />
                  <span>About the Book</span>
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                type="button"
                onClick={() => handleJumpToSection('about-author')}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Award className={`w-4 h-4 ${theme.kickerIcon}`} />
                  <span>About the Author (प्रतिमा)</span>
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                type="button"
                onClick={() => handleJumpToSection('published-by')}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Building2 className={`w-4 h-4 ${theme.kickerIcon}`} />
                  <span>Publisher Details</span>
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            </nav>
          </div>

          {/* Store Utilities */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
              Store & Support
            </h3>

            <div className="space-y-1">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOrderHistoryClick();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <History className={`w-4 h-4 ${theme.kickerIcon}`} />
                  <span>Order History (पूर्व ऑर्डर)</span>
                </span>
                {ordersCount > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${theme.countBadge}`}
                  >
                    {ordersCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onShareClick();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Share2 className={`w-4 h-4 ${theme.kickerIcon}`} />
                  <span>Share This Book</span>
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onTermsClick();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <FileText className={`w-4 h-4 ${theme.kickerIcon}`} />
                  <span>Terms & Conditions</span>
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onContactClick();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Phone className={`w-4 h-4 ${theme.kickerIcon}`} />
                  <span>Contact Seller</span>
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Sticky Drawer CTA */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/70 shrink-0 space-y-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOrderClick();
            }}
            className={`w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold rounded-xl shadow-sm transition-colors cursor-pointer ${theme.primaryBtn}`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="truncate">
              Order {activeBook.title} · ₹{orderTotal}
            </span>
          </button>
        </div>
      </aside>
    </div>
  );
};
