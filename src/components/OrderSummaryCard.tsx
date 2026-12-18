import React from 'react';
import { Phone, MessageCircle, ShieldCheck, Truck, Plus, Minus, ArrowRight, QrCode, Share2 } from 'lucide-react';
import { OFFICIAL_UPI_ID, OFFICIAL_GPAY_PHONE } from '../types';
import { BookConfig } from '../data/books';

interface OrderSummaryCardProps {
  book: BookConfig;
  quantity: number;
  onQuantityChange: (qty: number) => void;
  pricePerUnit: number;
  deliveryCharge: number;
  gst: number;
  total: number;
  onCheckout: () => void;
  onTermsClick: () => void;
  onContactClick: () => void;
  onQuickPayClick: () => void;
  onShareClick?: () => void;
}

export const OrderSummaryCard: React.FC<OrderSummaryCardProps> = ({
  book,
  quantity,
  onQuantityChange,
  pricePerUnit,
  deliveryCharge,
  gst,
  total,
  onCheckout,
  onTermsClick,
  onContactClick,
  onQuickPayClick,
  onShareClick,
}) => {
  const { theme } = book;
  const itemsSubtotal = pricePerUnit * quantity;
  const whatsappUrl = `https://wa.me/91${OFFICIAL_GPAY_PHONE}?text=${encodeURIComponent(
    book.whatsappInquiryMessage
  )}`;

  return (
    <div
      className={`bg-white rounded-2xl border ${theme.cardBorder} shadow-md p-5 sm:p-6 flex flex-col gap-5 transition-colors duration-200`}
    >
      {/* Book Title & Price */}
      <div className={`border-b ${theme.dividerBorder} pb-4`}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className={`text-[11px] font-semibold tracking-wider uppercase ${theme.kickerText}`}>
              {book.editionBadge}
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5 font-devanagari">
              {book.title}
            </h1>
            <p className={`text-sm font-medium ${theme.subtitleText} font-devanagari mt-0.5`}>
              {book.subtitle}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              लेखिका: <span className="font-semibold text-slate-700">प्रतिमा (Pratima)</span> ·{' '}
              <span>{book.publisher}</span>
            </p>
          </div>

          <div className="text-right shrink-0 flex flex-col items-end">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono tabular-nums">
              ₹{pricePerUnit}
            </span>
            <span className="block text-[11px] text-emerald-700 font-medium">In Stock</span>
            {onShareClick && (
              <button
                type="button"
                onClick={onShareClick}
                className={`mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${theme.softBtn}`}
                title={`Share ${book.title}`}
              >
                <Share2 className={`w-3.5 h-3.5 ${theme.kickerIcon}`} />
                <span>Share Book</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Quantity Selector */}
      <div
        className={`flex items-center justify-between ${theme.softSurface} p-3 rounded-xl border ${theme.softSurfaceBorder}`}
      >
        <div>
          <span className="text-xs font-semibold text-slate-800 block">
            प्रतियों की संख्या (Quantity)
          </span>
          <span className="text-[11px] text-slate-500 tabular-nums">
            ₹{pricePerUnit} प्रति पुस्तक
          </span>
        </div>

        <div
          className={`flex items-center gap-1.5 bg-white rounded-lg border ${theme.stepperRing} p-1 shadow-2xs`}
        >
          <button
            type="button"
            onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
            className={`w-8 h-8 rounded-md flex items-center justify-center text-slate-700 ${theme.stepperHover} disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors`}
          >
            <Minus className="w-3.5 h-3.5" />
          </button>

          <input
            type="number"
            min={1}
            inputMode="numeric"
            aria-label="Book quantity"
            value={quantity}
            onChange={(e) => {
              const parsed = parseInt(e.target.value, 10);
              if (!Number.isNaN(parsed) && parsed >= 1) {
                onQuantityChange(parsed);
              }
            }}
            onBlur={(e) => {
              const parsed = parseInt(e.target.value, 10);
              if (Number.isNaN(parsed) || parsed < 1) {
                onQuantityChange(1);
              }
            }}
            className="w-11 text-center font-bold text-sm text-slate-900 font-mono tabular-nums bg-transparent focus:outline-hidden focus:ring-2 focus:ring-slate-200 rounded py-1 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />

          <button
            type="button"
            onClick={() => onQuantityChange(quantity + 1)}
            aria-label="Increase quantity"
            className={`w-8 h-8 rounded-md flex items-center justify-center text-slate-700 ${theme.stepperHover} cursor-pointer transition-colors`}
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Itemized Order Breakdown */}
      <div className="space-y-2.5 text-sm">
        <div className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
          <span>Order Summary</span>
          <span className="font-mono text-slate-400 font-normal">INR ₹</span>
        </div>

        <div className="flex items-center justify-between text-slate-600">
          <span>
            Book Price ({quantity} {quantity === 1 ? 'Copy' : 'Copies'})
          </span>
          <span className="font-mono tabular-nums font-medium text-slate-900">
            ₹{itemsSubtotal}
          </span>
        </div>

        <div className="flex items-center justify-between text-slate-600">
          <div className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-slate-400" />
            <span>India Post Delivery (Flat Rate)</span>
          </div>
          <span className="font-mono tabular-nums font-medium text-slate-900">
            ₹{deliveryCharge}
          </span>
        </div>

        <div className="flex items-center justify-between text-slate-600">
          <span>Taxes / GST</span>
          <span className="font-mono tabular-nums font-medium text-slate-900">₹{gst}</span>
        </div>

        <div className="border-t border-slate-200 pt-2.5 flex items-center justify-between font-bold text-base sm:text-lg text-slate-900">
          <span>Total Payable</span>
          <span className={`font-mono tabular-nums ${theme.priceAccentText}`}>₹{total}</span>
        </div>
      </div>

      {/* Action Buttons: Checkout & Direct Scan */}
      <div className="flex flex-col gap-2.5 pt-1">
        <button
          type="button"
          onClick={onCheckout}
          className={`w-full flex items-center justify-center gap-2 py-3 px-4 font-semibold rounded-xl shadow-sm transition-all cursor-pointer group text-sm sm:text-base ${theme.primaryBtn}`}
        >
          <span className="tabular-nums">Checkout & Enter Address · ₹{total}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </button>

        <button
          type="button"
          onClick={onQuickPayClick}
          className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 font-medium rounded-xl transition-colors cursor-pointer text-xs sm:text-sm ${theme.secondaryCta}`}
        >
          <QrCode className={`w-4 h-4 shrink-0 ${theme.secondaryCtaIcon}`} />
          <span>Pay via UPI QR after Address (UPI: {OFFICIAL_UPI_ID})</span>
        </button>
      </div>

      {/* Store Terms and Conditions */}
      <div className="bg-slate-50/80 rounded-xl p-3.5 border border-slate-200/70 text-xs text-slate-600 space-y-1.5">
        <div className="font-semibold text-slate-800">Store Terms and Conditions</div>
        <ul className="space-y-1 list-disc list-inside text-slate-600">
          <li>
            Pay via GPay / PhonePe:{' '}
            <span className="font-mono font-bold text-slate-800">{OFFICIAL_GPAY_PHONE}</span>
          </li>
          <li>
            Or scan the Step 2 QR / UPI ID:{' '}
            <span className="font-mono font-bold text-slate-800">{OFFICIAL_UPI_ID}</span>
          </li>
          <li>Dispatched within 1–2 business days via India Post Speed Post with tracking.</li>
        </ul>
      </div>

      {/* Seller Identity & Contact info */}
      <div className={`border-t ${theme.dividerBorder} pt-4`}>
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-full border flex items-center justify-center font-bold text-sm ${theme.avatarCircle}`}
          >
            VK
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 text-sm">Vedant K</h4>
            <p className="text-xs text-slate-500">Author Pratima · Navi Mumbai, Maharashtra</p>
          </div>
        </div>

        {/* Call & WhatsApp Buttons */}
        <div className="grid grid-cols-2 gap-2.5 mt-3.5">
          <a
            href={`tel:+91${OFFICIAL_GPAY_PHONE}`}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-white hover:bg-slate-50 active:bg-slate-100 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 transition-colors shadow-2xs"
          >
            <Phone className={`w-4 h-4 ${theme.kickerIcon}`} />
            <span>Call</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-xl text-xs sm:text-sm font-semibold transition-colors shadow-2xs"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Footer Navigation Links for Terms & Contact */}
      <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-3">
        <button
          type="button"
          onClick={onTermsClick}
          className={`${theme.navHoverText} underline underline-offset-2 cursor-pointer transition-colors`}
        >
          Terms & Conditions
        </button>

        <button
          type="button"
          onClick={onContactClick}
          className={`${theme.navHoverText} underline underline-offset-2 cursor-pointer transition-colors`}
        >
          Contact Us
        </button>
      </div>

      {/* Trust Marker */}
      <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
        <span>100% Genuine Direct Author Dispatch · Navi Mumbai</span>
      </div>
    </div>
  );
};
