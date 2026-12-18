import React from 'react';
import { BookOpen, Award, CheckCircle2, HeartHandshake, Shield, Sparkles, Mail } from 'lucide-react';
import { BookConfig } from '../data/books';

interface BookDetailsSectionProps {
  book: BookConfig;
}

export const BookDetailsSection: React.FC<BookDetailsSectionProps> = ({ book }) => {
  const { theme } = book;

  const renderBadgeIcon = (icon: 'sparkles' | 'shield' | 'heart') => {
    if (icon === 'sparkles') {
      return <Sparkles className="w-3.5 h-3.5 text-amber-500" />;
    }
    if (icon === 'shield') {
      return <Shield className={`w-3.5 h-3.5 ${theme.kickerIcon}`} />;
    }
    return <HeartHandshake className="w-3.5 h-3.5 text-emerald-600" />;
  };

  return (
    <section className="mt-12 space-y-12">
      {/* Book Synopsis & Highlights */}
      <div
        id="about-book"
        className={`bg-white rounded-2xl border ${theme.dividerBorder} p-6 sm:p-8 shadow-xs scroll-mt-20`}
      >
        <div
          className={`flex items-center gap-2 ${theme.kickerText} font-semibold text-xs uppercase tracking-wider mb-2`}
        >
          <BookOpen className={`w-4 h-4 ${theme.kickerIcon}`} />
          <span>About the Book · पुस्तक के बारे में</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-devanagari">
          {book.aboutHeading}
        </h2>

        {book.aboutParagraphs.map((paragraph, idx) => (
          <p
            key={idx}
            className={`${
              idx === 0 ? 'mt-4' : 'mt-3'
            } text-slate-700 leading-relaxed text-base sm:text-lg font-devanagari`}
          >
            {paragraph}
          </p>
        ))}

        {/* 6 Key pillars */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8 pt-6 border-t ${theme.dividerBorder}`}
        >
          {book.highlights.map((item, idx) => (
            <div
              key={idx}
              className={`${theme.highlightCard} rounded-xl p-4 border transition-colors`}
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className={`w-5 h-5 ${theme.highlightIcon} shrink-0 mt-0.5`} />
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm font-devanagari">
                    {item.title}
                  </h4>
                  <p className={`text-[11px] font-medium ${theme.highlightSubtitle} mt-0.5`}>
                    {item.subtitle}
                  </p>
                  <p className="text-xs text-slate-600 mt-1 font-devanagari">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* About Author Section */}
      <div
        id="about-author"
        className={`${theme.authorCardBg} rounded-2xl border p-6 sm:p-8 shadow-xs scroll-mt-20`}
      >
        <div
          className={`flex items-center gap-2 ${theme.kickerText} font-semibold text-xs uppercase tracking-wider mb-2`}
        >
          <Award className={`w-4 h-4 ${theme.kickerIcon}`} />
          <span>लेखिका परिचय | About the Author</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 items-start mt-4">
          {/* Author Badge & Portrait */}
          <div
            className={`w-full lg:w-72 shrink-0 flex flex-col items-center text-center bg-white p-5 rounded-2xl border ${theme.dividerBorder} shadow-2xs`}
          >
            <div
              className={`relative w-48 sm:w-56 rounded-2xl overflow-hidden shadow-md border-2 ${theme.authorPortraitBorder} bg-white group hover:shadow-lg transition-shadow`}
            >
              <img
                src="/assets/aistudio/InShot_20261023_164921614_7e029d08.jpg"
                alt="लेखिका प्रतिमा (Author Pratima)"
                className="w-full h-auto object-contain"
              />
            </div>

            <h3 className="text-xl font-bold text-slate-900 mt-3.5 font-devanagari">
              प्रतिमा (Pratima)
            </h3>
            <p className={`text-xs font-semibold ${theme.kickerText}`}>{book.authorRole}</p>
            <p className="text-xs text-slate-500 mt-1">{book.authorOrg}</p>

            <div className="mt-4 pt-3 border-t border-slate-100 w-full flex flex-col gap-1.5 text-xs text-slate-600">
              <div className="flex items-center justify-between gap-2">
                <span>ISBN:</span>
                <span className="font-mono font-medium text-slate-900">{book.isbn}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>Publisher:</span>
                <span className="font-medium text-slate-900 text-right">{book.publisher}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>भाषा (Language):</span>
                <span className="font-medium text-slate-900">{book.languageLabel}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>संस्करण:</span>
                <span className="font-medium text-slate-900">{book.editionSpec}</span>
              </div>
              {book.authorEmail && (
                <div className="pt-1 border-t border-slate-100 mt-1 flex items-center justify-center gap-1.5">
                  <Mail className={`w-3.5 h-3.5 ${theme.kickerIcon} shrink-0`} />
                  <a
                    href={`mailto:${book.authorEmail}`}
                    className="font-mono text-[11px] text-slate-800 hover:underline truncate"
                  >
                    {book.authorEmail}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Author Narrative */}
          <div className="flex-1 space-y-3.5 text-slate-700 font-devanagari text-base sm:text-lg leading-relaxed">
            <p>{book.authorParagraphs[0]}</p>

            <p className={`${theme.authorCalloutBg} p-4 rounded-xl border text-slate-800 text-sm sm:text-base`}>
              {book.authorHighlightQuote}
            </p>

            {book.authorParagraphs.slice(1).map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="flex flex-wrap gap-2 pt-2">
              {book.authorBadges.map((badge) => (
                <span
                  key={badge.label}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 border rounded-lg text-xs font-medium ${theme.authorPill}`}
                >
                  {renderBadgeIcon(badge.icon)} {badge.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
