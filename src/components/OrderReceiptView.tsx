import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  Download,
  Printer,
  Check,
  Clock,
  CheckCircle2,
  BookOpen,
  MapPin,
  Phone,
  Mail,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { SavedOrder } from '../types';
import { BookThemeTokens } from '../data/books';
import {
  PUBLISHER_RECEIPT_BRANDING,
  ResolvedOrderReceiptData,
  downloadOrderReceiptPdf,
  resolveOrderReceiptData,
} from '../utils/orderReceipt';

interface OrderReceiptViewProps {
  order: SavedOrder;
  onBack: () => void;
  theme?: BookThemeTokens;
}

const ReceiptDocumentSheet: React.FC<{
  data: ResolvedOrderReceiptData;
  logoError: boolean;
  onLogoError: () => void;
}> = ({ data, logoError, onLogoError }) => {
  return (
    <article className="bg-white rounded-xl border border-rose-200/90 shadow-sm overflow-hidden text-slate-900 print:border-rose-200 print:shadow-none print:rounded-none">
      {/* Top Maroon & Gold Rule */}
      <div className="h-2 w-full bg-gradient-to-r from-rose-900 via-amber-500 to-rose-900" />

      <div className="p-4 sm:p-6 space-y-5 print:p-5 print:space-y-4">
        {/* Masthead: Ved Shaili Publication Logo, Branding & Contact */}
        <header className="flex flex-col sm:flex-row print:flex-row items-center sm:items-start print:items-start gap-4 border-b border-rose-100 pb-4">
          <div className="w-32 sm:w-36 print:w-36 shrink-0 rounded-xl border border-rose-100 bg-white p-2 flex items-center justify-center">
            {logoError ? (
              <div className="flex flex-col items-center gap-1 py-2 text-center text-rose-900">
                <BookOpen className="w-7 h-7 text-amber-600" aria-hidden="true" />
                <span className="font-devanagari text-xs font-bold">वेद शैली पब्लिकेशन्स</span>
              </div>
            ) : (
              <img
                src={PUBLISHER_RECEIPT_BRANDING.logoUrl}
                alt="Ved Shaili Publications Logo"
                referrerPolicy="no-referrer"
                onError={onLogoError}
                className="w-full h-auto max-h-20 object-contain"
              />
            )}
          </div>

          <div className="flex-1 text-center sm:text-left print:text-left space-y-1">
            <h4 className="text-base sm:text-lg font-extrabold tracking-wide text-rose-950">
              {PUBLISHER_RECEIPT_BRANDING.name}
            </h4>
            <p className="text-xs sm:text-sm font-bold text-rose-800 font-devanagari">
              {PUBLISHER_RECEIPT_BRANDING.hindiName}
            </p>
            <p className="text-xs italic font-medium text-amber-800">
              {PUBLISHER_RECEIPT_BRANDING.tagline}
            </p>
            <p className="text-[11px] text-slate-600 leading-relaxed pt-0.5">
              {PUBLISHER_RECEIPT_BRANDING.address}
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start print:justify-start gap-x-3 gap-y-1 text-[11px] font-medium text-slate-800 pt-0.5">
              <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                <Phone className="w-3 h-3 text-rose-700" aria-hidden="true" />
                {PUBLISHER_RECEIPT_BRANDING.phone}
              </span>
              <span className="text-amber-500" aria-hidden="true">
                |
              </span>
              <span className="inline-flex items-center gap-1">
                <Mail className="w-3 h-3 text-amber-700" aria-hidden="true" />
                {PUBLISHER_RECEIPT_BRANDING.email}
              </span>
            </div>
          </div>
        </header>

        {/* Order Receipt Metadata & Verification Status Strip */}
        <div className="bg-[#FCF9F9] rounded-xl border border-rose-100 p-3.5 sm:p-4 flex flex-col sm:flex-row print:flex-row sm:items-center print:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold tracking-wider uppercase text-rose-800 block">
              Official Order Receipt
            </span>
            <h5 className="text-lg font-extrabold text-slate-900">ORDER RECEIPT</h5>
            <p className="text-xs text-slate-600 mt-0.5">
              Date: <span className="font-medium text-slate-800">{data.orderDate}</span>
            </p>
          </div>

          <div className="sm:text-right print:text-right space-y-1.5">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block">
                Order ID
              </span>
              <span className="font-mono font-extrabold text-base sm:text-lg text-rose-900 tabular-nums">
                {data.orderId}
              </span>
            </div>

            <div
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold border ${
                data.isVerified
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-amber-50 text-amber-900 border-amber-200'
              }`}
            >
              {data.isVerified ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
              ) : (
                <Clock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
              )}
              <span>{data.paymentStatus}</span>
            </div>
          </div>
        </div>

        {/* Customer & Delivery Details + Publication Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3.5">
          <div className="rounded-xl border border-slate-200 p-3.5 space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-rose-900">
              <MapPin className="w-3.5 h-3.5 text-rose-700 shrink-0" aria-hidden="true" />
              <span>Customer & Delivery Address</span>
            </div>
            <p className="text-sm font-bold text-slate-900">{data.customerName}</p>
            <p className="text-xs font-mono font-semibold text-slate-700 tabular-nums">
              Phone: {data.phoneNumber}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">{data.addressLine}</p>
            {data.landmark && (
              <p className="text-xs text-slate-600">Landmark: {data.landmark}</p>
            )}
            <p className="text-xs font-medium text-slate-800">
              {data.city}, {data.state} –{' '}
              <span className="font-mono font-semibold tabular-nums">{data.pincode}</span>
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 p-3.5 space-y-1.5 text-xs">
            <div className="text-[11px] font-bold uppercase tracking-wide text-rose-900">
              Order & Book Information
            </div>
            <div className="flex justify-between gap-2 pt-0.5">
              <span className="text-slate-500">Author:</span>
              <span className="font-semibold text-slate-900 font-devanagari">Pratima (प्रतिमा)</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Publisher:</span>
              <span className="font-semibold text-slate-900">{data.book.publisher}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">ISBN:</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {data.book.isbn}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Language:</span>
              <span className="font-semibold text-slate-900">{data.book.languageLabel}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Dispatch:</span>
              <span className="font-semibold text-slate-900">India Post Speed Post</span>
            </div>
          </div>
        </div>

        {/* Itemized Order Breakdown Table */}
        <div className="rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-rose-900 text-white">
                <th className="py-2.5 px-3 font-bold">Item Description</th>
                <th className="py-2.5 px-2 text-center font-bold">Qty</th>
                <th className="py-2.5 px-3 text-right font-bold">Rate</th>
                <th className="py-2.5 px-3 text-right font-bold">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr className="bg-white">
                <td className="py-3 px-3">
                  <div className="font-bold text-slate-900 font-devanagari text-xs sm:text-sm">
                    {data.isCombo ? data.primaryBookTitle : data.bookTitle}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {data.book.editionSpec} · ISBN {data.book.isbn}
                  </div>
                </td>
                <td className="py-3 px-2 text-center font-mono font-semibold text-slate-800 tabular-nums">
                  {data.quantity}
                </td>
                <td className="py-3 px-3 text-right font-mono text-slate-700 tabular-nums">
                  ₹{data.unitPrice}.00
                </td>
                <td className="py-3 px-3 text-right font-mono font-bold text-slate-900 tabular-nums">
                  ₹{data.bookSubtotal}.00
                </td>
              </tr>

              {data.isCombo && data.comboBookTitle && (
                <tr className="bg-white">
                  <td className="py-3 px-3">
                    <div className="font-bold text-slate-900 font-devanagari text-xs sm:text-sm">
                      {data.comboBookTitle} (Combo Book)
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {data.comboBook
                        ? `${data.comboBook.editionSpec} · ISBN ${data.comboBook.isbn}`
                        : 'Added to Combo Order'}
                    </div>
                  </td>
                  <td className="py-3 px-2 text-center font-mono font-semibold text-slate-800 tabular-nums">
                    {data.comboQuantity}
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-slate-700 tabular-nums">
                    ₹{data.comboPrice}.00
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-bold text-slate-900 tabular-nums">
                    ₹{data.comboSubtotal}.00
                  </td>
                </tr>
              )}

              <tr className="bg-slate-50/70">
                <td className="py-2.5 px-3">
                  <div className="font-semibold text-slate-800">
                    Delivery & Handling Charges
                  </div>
                  <div className="text-[11px] text-slate-500">
                    India Post Speed Post · All-India Dispatch
                  </div>
                </td>
                <td className="py-2.5 px-2 text-center font-mono text-slate-700 tabular-nums">1</td>
                <td className="py-2.5 px-3 text-right font-mono text-slate-700 tabular-nums">
                  ₹{data.deliveryFee}.00
                </td>
                <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-900 tabular-nums">
                  ₹{data.deliveryFee}.00
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr className="bg-rose-50 border-t-2 border-rose-200">
                <td colSpan={3} className="py-3 px-3 font-extrabold text-rose-950 text-xs sm:text-sm">
                  TOTAL PAYABLE AMOUNT
                </td>
                <td className="py-3 px-3 text-right font-mono font-extrabold text-rose-900 text-base sm:text-lg tabular-nums">
                  ₹{data.totalAmount}.00
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Payment & Verification Details */}
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 sm:p-4 space-y-2 text-xs">
          <div className="text-[11px] font-bold uppercase tracking-wide text-rose-900">
            Payment & Verification Details
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 pt-0.5">
            <div>
              <span className="text-slate-500 block text-[11px]">Official UPI ID</span>
              <span className="font-mono font-bold text-slate-900 select-all">
                {data.upiId}
              </span>
              <span className="block text-[10px] text-slate-500">
                {data.payeeName} · {data.bankName}
              </span>
            </div>

            <div>
              <span className="text-slate-500 block text-[11px]">12-Digit UPI UTR Reference</span>
              <span
                className={`font-mono font-bold tabular-nums ${
                  data.hasUtr ? 'text-slate-900' : 'text-slate-500'
                }`}
              >
                {data.utr}
              </span>
            </div>

            <div className="sm:col-span-2 print:col-span-2 pt-1 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
              <span className="text-slate-600">
                Payment Status:{' '}
                <strong className={data.isVerified ? 'text-emerald-800' : 'text-amber-800'}>
                  {data.paymentStatus}
                </strong>
              </span>
              {!data.isVerified && (
                <span className="text-[11px] text-slate-500">
                  Manually verified against UPI bank statement prior to dispatch
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Receipt Footer */}
        <footer className="border-t border-slate-200 pt-3 text-center space-y-1">
          <p className="text-xs font-semibold text-rose-900 font-display">
            Thank you for ordering from Ved Shaili Publication & Author Pratima!
          </p>
          <p className="text-[11px] text-slate-600">
            WhatsApp Support: <span className="font-mono">{PUBLISHER_RECEIPT_BRANDING.authorSupportPhone}</span> · Email:{' '}
            {PUBLISHER_RECEIPT_BRANDING.email}
          </p>
          <p className="text-[10px] text-slate-400">
            Computer-generated order receipt stored on your device. Dispatched via India Post Speed Post after payment verification.
          </p>
        </footer>
      </div>
    </article>
  );
};

export const OrderReceiptView: React.FC<OrderReceiptViewProps> = ({
  order,
  onBack,
  theme,
}) => {
  const [logoError, setLogoError] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfDownloaded, setPdfDownloaded] = useState(false);
  const [pdfError, setPdfError] = useState('');

  const data = resolveOrderReceiptData(order);
  const primaryBtnClass = theme?.primaryBtn || 'bg-rose-700 hover:bg-rose-800 text-white';

  useEffect(() => {
    const cleanupPrintClass = () => {
      document.body.classList.remove('printing-receipt');
    };
    window.addEventListener('afterprint', cleanupPrintClass);
    return () => {
      window.removeEventListener('afterprint', cleanupPrintClass);
      cleanupPrintClass();
    };
  }, []);

  const handleDownloadPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    setPdfError('');
    try {
      await downloadOrderReceiptPdf(order);
      setPdfDownloaded(true);
      setTimeout(() => setPdfDownloaded(false), 3000);
    } catch (err) {
      console.error('PDF generation failed:', err);
      setPdfError('Could not generate PDF automatically. Use the Print button and select Save as PDF.');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handlePrint = () => {
    document.body.classList.add('printing-receipt');
    window.requestAnimationFrame(() => {
      window.print();
      setTimeout(() => {
        document.body.classList.remove('printing-receipt');
      }, 1500);
    });
  };

  return (
    <div className="space-y-4">
      {/* Receipt Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Orders</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-semibold cursor-pointer transition-colors"
          >
            <Printer className="w-3.5 h-3.5 text-slate-600" />
            <span>Print</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isGeneratingPdf}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors shadow-xs disabled:opacity-70 ${primaryBtnClass}`}
          >
            {isGeneratingPdf ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Generating PDF...</span>
              </>
            ) : pdfDownloaded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>PDF Downloaded</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {pdfError && (
        <div className="flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <span>{pdfError}</span>
        </div>
      )}

      {/* Visible In-App Receipt Sheet */}
      <ReceiptDocumentSheet
        data={data}
        logoError={logoError}
        onLogoError={() => setLogoError(true)}
      />

      {/* Hidden Print-Only Portal at document.body for clean single-page A4 print */}
      {typeof document !== 'undefined' &&
        createPortal(
          <div id="printable-receipt-portal" className="hidden">
            <ReceiptDocumentSheet
              data={data}
              logoError={logoError}
              onLogoError={() => setLogoError(true)}
            />
          </div>,
          document.body
        )}
    </div>
  );
};
