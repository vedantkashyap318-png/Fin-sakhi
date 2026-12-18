import React from 'react';
import { BookOpen } from 'lucide-react';
import { BookConfig, BookThemeTokens, ORDERED_BOOKS } from '../data/books';
import { BookId } from '../types';

interface BookSwitcherBarProps {
  activeBook: BookConfig;
  onSelectBook: (bookId: BookId) => void;
  theme: BookThemeTokens;
}

export const BookSwitcherBar: React.FC<BookSwitcherBarProps> = ({
  activeBook,
  onSelectBook,
  theme,
}) => {
  return (
    <div
      className={`bg-white/90 border-b ${theme.headerBorder} transition-colors duration-200`}
      aria-label="Switch between books by Pratima"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-600 shrink-0">
            <BookOpen className={`w-3.5 h-3.5 ${theme.kickerIcon}`} />
            <span className="font-medium">लेखिका प्रतिमा की पुस्तकें</span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-500">Select a book</span>
          </div>

          <div
            role="tablist"
            aria-label="Author books"
            className="grid grid-cols-2 sm:flex sm:items-center gap-2 w-full sm:w-auto"
          >
            {ORDERED_BOOKS.map((book) => {
              const isSelected = book.id === activeBook.id;
              return (
                <button
                  key={book.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectBook(book.id)}
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-left transition-colors cursor-pointer min-w-0 ${
                    isSelected
                      ? `${theme.drawerActiveCard} shadow-2xs`
                      : 'border-slate-200/90 bg-white hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    referrerPolicy="no-referrer"
                    className="w-6 h-8 rounded object-cover border border-slate-200 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="block text-xs font-bold text-slate-900 font-devanagari truncate">
                      {book.title}
                    </span>
                    <span className="block text-[10px] text-slate-500 font-mono tabular-nums truncate">
                      ₹{book.pricePerUnit} · {book.publisher}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
