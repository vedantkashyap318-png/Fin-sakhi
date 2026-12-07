import React, { useState, useEffect } from 'react';
import {
  X,
  Check,
  Copy,
  ArrowLeft,
  MessageCircle,
  CheckCircle,
  Shield,
  QrCode,
  Phone,
  AlertCircle,
  MapPin,
} from 'lucide-react';
import {
  OrderDetails,
  SavedOrder,
  OFFICIAL_UPI_ID,
  OFFICIAL_PAYEE_NAME,
  OFFICIAL_GPAY_PHONE,
  OFFICIAL_BANK_NAME,
  generateUniqueOrderId,
} from '../types';
import { DynamicQrCode } from './DynamicQrCode';
import { CheckoutStepIndicator } from './CheckoutStepIndicator';

const USED_UTRS_STORAGE_KEY = 'finsakhi_used_utrs';
const ORDERS_STORAGE_KEY = 'finsakhi_orders';

const loadStoredUsedUtrs = (): string[] => {
  if (typeof window === 'undefined') return [];
  const utrSet = new Set<string>();
  try {
    const rawUtrs = localStorage.getItem(USED_UTRS_STORAGE_KEY);
    if (rawUtrs) {
      const parsed = JSON.parse(rawUtrs);
      if (Array.isArray(parsed)) {
        parsed.forEach((item) => {
          if (typeof item === 'string' && /^\d{12}$/.test(item)) {
            utrSet.add(item);
          }
        });
      }
    }
  } catch (e) {
    console.error('Error reading used UTRs:', e);
  }

  try {
    const rawOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (rawOrders) {
      const parsedOrders = JSON.parse(rawOrders);
      if (Array.isArray(parsedOrders)) {
        parsedOrders.forEach((order) => {
          if (order && typeof order.utr === 'string' && /^\d{12}$/.test(order.utr)) {
            utrSet.add(order.utr);
          }
        });
      }
    }
  } catch (e) {
    console.error('Error reading order UTRs:', e);
  }

  return Array.from(utrSet);
};

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBackToAddress: () => void;
  orderDetails: OrderDetails;
  onOrderCompleted?: (newOrder: SavedOrder) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  onBackToAddress,
  orderDetails,
  onOrderCompleted,
}) => {
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedAmount, setCopiedAmount] = useState(false);
  const [copiedOrderId, setCopiedOrderId] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);

  // Optional 12-digit UTR state (validates 12 unique digits only if entered)
  const [utr, setUtr] = useState('');
  const [utrFormatWarning, setUtrFormatWarning] = useState('');
  const [usedUtrs, setUsedUtrs] = useState<string[]>(() => loadStoredUsedUtrs());
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [submittedUtr, setSubmittedUtr] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<SavedOrder | null>(null);
  const [fallbackOrderId, setFallbackOrderId] = useState('');

  useEffect(() => {
    if (isOpen) {
      setPaymentDone(false);
      setUtr('');
      setUtrFormatWarning('');
      setHasSubmitted(false);
      setSubmittedUtr('');
      setConfirmedOrder(null);
      setUsedUtrs(loadStoredUsedUtrs());
      setFallbackOrderId(orderDetails.orderId || generateUniqueOrderId());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const upiId = OFFICIAL_UPI_ID;
  const gpayPhone = OFFICIAL_GPAY_PHONE;
  const payeeName = OFFICIAL_PAYEE_NAME;
  const activeOrderId = confirmedOrder?.orderId || orderDetails.orderId || fallbackOrderId;
  const amount = orderDetails.total.toFixed(2);

  // Mandatory Customer Details Check
  const cleanCustomerName = orderDetails.customerName.trim();
  const cleanPhoneDigits = orderDetails.phoneNumber.replace(/\D/g, '');
  const cleanAddressLine = orderDetails.addressLine.trim();
  const cleanLandmark = (orderDetails.landmark || '').trim();
  const cleanCity = orderDetails.city.trim();
  const cleanState = orderDetails.state.trim();
  const cleanPincodeDigits = orderDetails.pincode.replace(/\D/g, '');

  const hasValidName = cleanCustomerName.length > 0;
  const hasValidPhone = cleanPhoneDigits.length >= 10;
  const hasValidAddress =
    cleanAddressLine.length > 0 &&
    cleanLandmark.length > 0 &&
    cleanCity.length > 0 &&
    cleanState.length > 0 &&
    cleanPincodeDigits.length === 6;
  const hasValidCustomerDetails = hasValidName && hasValidPhone && hasValidAddress;

  // Optional UTR Validation: blank is always allowed; if entered, must be 12 unique numeric digits
  const isUtrEmpty = utr.length === 0;
  const isValidUtr = /^\d{12}$/.test(utr);
  const isDuplicateUtr = isValidUtr && usedUtrs.includes(utr);
  const isUtrAcceptable = isUtrEmpty || (isValidUtr && !isDuplicateUtr);
  const canSubmit = hasValidCustomerDetails && isUtrAcceptable && !hasSubmitted;

  const activeUtrForMessage = submittedUtr || (isValidUtr ? utr : '');

  // Pre-filled optional WhatsApp receipt message with Order ID, saved address, and optional UTR
  const whatsappMessage = `*Order Receipt: Fin सखी (वित्तीय साक्षरता से सशक्त नारी)*
------------------------------------
*Order & Payment Summary:*
- Order ID: ${activeOrderId}
- Quantity: ${orderDetails.quantity} copy (प्रतियां)
- Book Amount: ₹${orderDetails.pricePerUnit * orderDetails.quantity}
- Delivery Charges: ₹${orderDetails.deliveryCharge}
- Total Paid: ₹${orderDetails.total}
- UPI Payment To: ${upiId} (${payeeName})
${activeUtrForMessage ? `- 12-Digit UPI UTR Ref: ${activeUtrForMessage}\n` : ''}
*Saved Delivery Address:*
- Name: ${cleanCustomerName}
- Phone: ${orderDetails.phoneNumber.trim()}
${orderDetails.email ? `- Email: ${orderDetails.email.trim()}\n` : ''}- Address: ${cleanAddressLine}
${cleanLandmark ? `- Landmark: ${cleanLandmark}\n` : ''}- City: ${cleanCity}, ${cleanState} - PIN: ${orderDetails.pincode.trim()}
${orderDetails.notes ? `- Delivery Note: ${orderDetails.notes.trim()}\n` : ''}
Namaste Pratima K / Vedant K, I have completed payment of ₹${orderDetails.total} for Order ${activeOrderId}${activeUtrForMessage ? ` (UTR: ${activeUtrForMessage})` : ''}. Please verify and dispatch my book. Thank you!`;

  const whatsappUrl = `https://wa.me/91${gpayPhone}?text=${encodeURIComponent(whatsappMessage)}`;

  const handleUtrChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const digitsOnly = rawValue.replace(/\D/g, '');

    if (rawValue !== digitsOnly) {
      setUtrFormatWarning('Only numeric digits (0-9) are accepted for the 12-digit UTR.');
    } else if (digitsOnly.length > 12) {
      setUtrFormatWarning('UTR must be exactly 12 digits.');
    } else {
      setUtrFormatWarning('');
    }

    setUtr(digitsOnly.slice(0, 12));
  };

  const commitOrderOnce = (): SavedOrder | null => {
    if (!canSubmit) return null;

    setHasSubmitted(true);
    const verifiedUtr = isValidUtr ? utr : '';
    setSubmittedUtr(verifiedUtr);

    if (verifiedUtr) {
      const updatedUsedUtrs = Array.from(new Set([...usedUtrs, verifiedUtr]));
      setUsedUtrs(updatedUsedUtrs);
      try {
        localStorage.setItem(USED_UTRS_STORAGE_KEY, JSON.stringify(updatedUsedUtrs));
      } catch (err) {
        console.error('Error saving UTR to localStorage:', err);
      }
    }

    const newOrder: SavedOrder = {
      orderId: activeOrderId,
      timestamp: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      quantity: orderDetails.quantity,
      total: orderDetails.total,
      customerName: cleanCustomerName,
      phoneNumber: orderDetails.phoneNumber.trim(),
      city: cleanCity,
      state: cleanState,
      addressLine: cleanAddressLine,
      landmark: cleanLandmark,
      pincode: orderDetails.pincode.trim(),
      upiId,
      utr: verifiedUtr || undefined,
      status: 'Payment Recorded',
    };

    setConfirmedOrder(newOrder);
    if (onOrderCompleted) {
      onOrderCompleted(newOrder);
    }
    return newOrder;
  };

  const copyText = async (value: string, onSuccess: () => void) => {
    let didCopy = false;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy && typeof document !== 'undefined') {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = value;
        textArea.setAttribute('readonly', '');
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        didCopy = document.execCommand('copy');
        document.body.removeChild(textArea);
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      onSuccess();
    }
  };

  const handleCopyUpi = () => {
    void copyText(upiId, () => {
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2500);
    });
  };

  const handleCopyPhone = () => {
    void copyText(gpayPhone, () => {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    });
  };

  const handleCopyAmount = () => {
    void copyText(amount, () => {
      setCopiedAmount(true);
      setTimeout(() => setCopiedAmount(false), 2500);
    });
  };

  const handleCopyOrderId = () => {
    void copyText(activeOrderId, () => {
      setCopiedOrderId(true);
      setTimeout(() => setCopiedOrderId(false), 2500);
    });
  };

  const summaryName = confirmedOrder?.customerName || cleanCustomerName;
  const summaryPhone = confirmedOrder?.phoneNumber || orderDetails.phoneNumber.trim();
  const summaryAddress = confirmedOrder?.addressLine || cleanAddressLine;
  const summaryLandmark = confirmedOrder?.landmark || cleanLandmark;
  const summaryCity = confirmedOrder?.city || cleanCity;
  const summaryState = confirmedOrder?.state || cleanState;
  const summaryPincode = confirmedOrder?.pincode || orderDetails.pincode.trim();

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-rose-100 overflow-hidden my-6">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-rose-900 via-rose-800 to-rose-900 text-white p-5 flex items-start justify-between">
          <div className="flex items-center gap-3">
            {!paymentDone && (
              <button
                type="button"
                onClick={onBackToAddress}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                title="Back to address"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div>
              <div className="text-xs text-rose-200 uppercase font-semibold">
                {paymentDone ? 'Step 3 of 3: Order Confirmation' : 'Step 2 of 3: Payment Settlement'}
              </div>
              <h3 className="text-lg sm:text-xl font-bold font-devanagari">
                {paymentDone ? 'ऑर्डर कन्फर्मेशन (Order Confirmed)' : 'सुरक्षित UPI एवं QR भुगतान'}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <CheckoutStepIndicator
          currentStep={paymentDone ? 3 : 2}
          onStepClick={
            !paymentDone
              ? (step) => {
                  if (step === 1) onBackToAddress();
                }
              : undefined
          }
        />

        {paymentDone ? (
          /* Step 3: Clean Mobile-Friendly Order Confirmation Screen */
          <div className="p-5 sm:p-7 space-y-5 max-h-[80vh] overflow-y-auto">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle className="w-8 h-8" />
              </div>

              <h4 className="text-lg sm:text-xl font-bold text-slate-900 font-devanagari">
                ऑर्डर सफलतापूर्वक दर्ज हुआ! (Order Confirmed)
              </h4>
              <p className="text-xs sm:text-sm text-slate-600">
                धन्यवाद {summaryName || 'जी'}! आपका डिलीवरी पता और ऑर्डर विवरण सुरक्षित रूप से सेव हो चुके हैं।
              </p>
            </div>

            {/* Order ID & Payment Summary Card */}
            <div className="bg-rose-50/70 p-4 rounded-xl border border-rose-200/80 space-y-3 text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-rose-200/70">
                <div>
                  <span className="text-[11px] font-medium text-slate-500 block">
                    Order ID (ऑर्डर आईडी)
                  </span>
                  <span className="font-mono font-extrabold text-base sm:text-lg text-rose-900 tabular-nums">
                    {activeOrderId}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyOrderId}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white hover:bg-rose-50 border border-rose-200 rounded-lg text-xs font-semibold text-rose-800 cursor-pointer transition-colors"
                >
                  {copiedOrderId ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedOrderId ? 'Copied' : 'Copy ID'}</span>
                </button>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-700">
                  <span>पुस्तक एवं मात्रा (Book & Qty):</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    Fin सखी × {orderDetails.quantity}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-rose-900 text-sm">
                  <span>कुल राशि (Total Payable):</span>
                  <span className="font-mono tabular-nums">₹{orderDetails.total}</span>
                </div>
                {activeUtrForMessage && (
                  <div className="flex justify-between text-emerald-800 font-semibold">
                    <span>UPI UTR Reference:</span>
                    <span className="font-mono tabular-nums">{activeUtrForMessage}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Saved Delivery Address Card */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <MapPin className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                <span>सेव किया गया डिलीवरी पता (Saved Delivery Address)</span>
              </div>
              <div className="text-xs text-slate-700 leading-relaxed pt-0.5 space-y-0.5">
                <p className="font-semibold text-slate-900">
                  {summaryName} · <span className="font-mono tabular-nums">{summaryPhone}</span>
                </p>
                <p>{summaryAddress}</p>
                {summaryLandmark && (
                  <p className="text-slate-600">Landmark: {summaryLandmark}</p>
                )}
                <p>
                  {summaryCity}, {summaryState} -{' '}
                  <span className="font-mono font-semibold tabular-nums">{summaryPincode}</span>
                </p>
              </div>
            </div>

            <p className="text-[11px] text-center text-slate-500 leading-relaxed">
              Your Order ID <strong className="font-mono text-slate-700">{activeOrderId}</strong> is already recorded for payment matching. Sending a WhatsApp receipt below is completely optional.
            </p>

            {/* Primary Done + Optional WhatsApp Receipt */}
            <div className="space-y-2.5 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold rounded-xl shadow-sm transition-colors text-xs sm:text-sm"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Send Receipt on WhatsApp (Optional)</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-xl transition-colors text-xs sm:text-sm cursor-pointer"
              >
                बंद करें (Done)
              </button>
            </div>
          </div>
        ) : (
          /* Step 2: Auto-Matched UPI Payment Terminal */
          <div className="p-5 sm:p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            {/* Prominent Order ID Strip */}
            <div className="bg-slate-900 text-white rounded-xl px-4 py-3 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] text-rose-200 font-medium">
                  Address Saved · Your Order ID
                </div>
                <div className="text-lg sm:text-xl font-extrabold font-mono tracking-wide tabular-nums">
                  {activeOrderId}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyOrderId}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold cursor-pointer transition-colors shrink-0"
              >
                {copiedOrderId ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedOrderId ? 'Copied!' : 'Copy ID'}</span>
              </button>
            </div>

            {/* Amount Callout */}
            <div className="bg-rose-50/70 rounded-xl p-4 border border-rose-200/60 flex items-center justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-rose-900/80 block">
                  कुल देय राशि (Total Payable)
                </span>
                <span className="text-2xl font-extrabold text-slate-900 font-mono tabular-nums">
                  ₹{orderDetails.total}
                </span>
                <span className="block text-[11px] text-slate-500 mt-0.5 tabular-nums">
                  Fin सखी ({orderDetails.quantity} प्रति · ₹{orderDetails.pricePerUnit * orderDetails.quantity}) + ₹{orderDetails.deliveryCharge} डिलीवरी
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyAmount}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white hover:bg-rose-50 border border-rose-200 rounded-lg text-xs font-semibold text-rose-800 cursor-pointer transition-colors shrink-0"
              >
                {copiedAmount ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedAmount ? 'Copied' : `Copy ₹${orderDetails.total}`}</span>
              </button>
            </div>

            {/* Method 1: Direct Copyable UPI ID & Phone (No external app intent redirects) */}
            <div className="bg-emerald-50/70 p-3.5 rounded-xl border border-emerald-200/80 space-y-2.5">
              <p className="text-xs text-slate-700 font-devanagari leading-relaxed">
                GPay / PhonePe ऐप सीधे खोलें और नीचे दिए <strong>UPI ID</strong> या <strong>मोबाइल नंबर</strong> पर{' '}
                <strong className="font-mono text-slate-900">₹{orderDetails.total}</strong> भेजें (रिमार्क में{' '}
                <strong className="font-mono text-slate-900">{activeOrderId}</strong> लिखें — इसमें बैंक लिमिट एरर नहीं आता):
              </p>

              <div className="flex items-center justify-between bg-white px-3 py-2 rounded-lg border border-emerald-200/80 shadow-2xs">
                <div>
                  <span className="font-mono font-bold text-sm text-slate-900 select-all">
                    {upiId}
                  </span>
                  <span className="block text-[10px] text-slate-500">
                    Official UPI ID · {payeeName} ({OFFICIAL_BANK_NAME})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-xs font-semibold cursor-pointer transition-colors"
                >
                  {copiedUpi ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedUpi ? 'Copied!' : 'Copy UPI'}</span>
                </button>
              </div>

              <div className="flex items-center justify-between bg-white px-3 py-2 rounded-lg border border-emerald-200/80 shadow-2xs">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <div>
                    <span className="font-mono font-bold text-sm text-slate-900 select-all">
                      {gpayPhone}
                    </span>
                    <span className="block text-[10px] text-slate-500">
                      Pay Phone Number in GPay / PhonePe / Paytm
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-xs font-semibold cursor-pointer transition-colors"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPhone ? 'Copied!' : 'Copy No.'}</span>
                </button>
              </div>
            </div>

            {/* Method 2: Dynamic Auto-Amount QR Code Only (No External UPI App Links) */}
            <div className="border border-rose-200/80 rounded-2xl p-4 bg-gradient-to-b from-rose-50/40 via-white to-rose-50/40 text-center space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800 uppercase tracking-wide px-1">
                <div className="flex items-center gap-1.5">
                  <QrCode className="w-4 h-4 text-rose-600" />
                  <span>Scan to Pay · ₹{orderDetails.total}</span>
                </div>
                <span className="text-[11px] font-mono text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200 tabular-nums">
                  {orderDetails.quantity} {orderDetails.quantity === 1 ? 'Copy' : 'Copies'}
                </span>
              </div>

              {/* Dynamic Auto-Amount QR with tn=ORDER_ID */}
              <DynamicQrCode
                amount={orderDetails.total}
                quantity={orderDetails.quantity}
                upiId={upiId}
                payeeName={payeeName}
                note={activeOrderId}
              />

              <div className="text-xs text-slate-600 font-devanagari space-y-0.5 pt-0.5">
                <p className="font-semibold text-slate-800">
                  दूसरे फ़ोन के कैमरा / GPay स्कैनर से सीधे स्कैन करें
                </p>
                <p className="text-[11px] text-slate-500">
                  यदि एक ही फ़ोन उपयोग कर रहे हैं तो ऊपर दिए UPI ID या नंबर से भुगतान करें
                </p>
              </div>
            </div>

            {/* Optional 12-Digit UTR / Transaction ID Input */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="upi-utr-input"
                  className="block text-xs font-bold text-slate-800"
                >
                  12-digit UPI UTR / Transaction ID{' '}
                  <span className="font-normal text-slate-500">(Optional)</span>
                </label>
                {utr.length > 0 && (
                  <span
                    className={`text-[11px] font-mono font-semibold tabular-nums ${
                      isValidUtr && !isDuplicateUtr ? 'text-emerald-700' : 'text-slate-500'
                    }`}
                  >
                    {utr.length}/12
                  </span>
                )}
              </div>

              <input
                id="upi-utr-input"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={12}
                autoComplete="off"
                placeholder="Optional: Enter 12-digit UTR or leave blank"
                value={utr}
                onChange={handleUtrChange}
                className={`w-full px-3.5 py-2.5 text-sm font-mono tracking-wider rounded-lg border bg-white focus:outline-hidden focus:ring-2 ${
                  isDuplicateUtr || utrFormatWarning || (utr.length > 0 && !isValidUtr)
                    ? 'border-rose-400 focus:ring-rose-200 text-rose-900'
                    : isValidUtr
                      ? 'border-emerald-500 focus:ring-emerald-200 text-slate-900'
                      : 'border-slate-300 focus:ring-rose-200 focus:border-rose-600 text-slate-900'
                }`}
              />

              {/* Optional UTR Feedback */}
              {isDuplicateUtr ? (
                <p className="flex items-start gap-1.5 text-xs font-medium text-rose-700">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                  <span>
                    This UTR number has already been used for an order. Enter a new 12-digit UTR or clear the field to confirm without UTR.
                  </span>
                </p>
              ) : utrFormatWarning ? (
                <p className="flex items-start gap-1.5 text-xs font-medium text-rose-700">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                  <span>{utrFormatWarning}</span>
                </p>
              ) : utr.length > 0 && !isValidUtr ? (
                <p className="flex items-start gap-1.5 text-xs font-medium text-rose-700">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                  <span>
                    Enter all 12 numeric digits ({utr.length}/12), or clear this optional box to confirm immediately.
                  </span>
                </p>
              ) : isValidUtr ? (
                <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                  <Check className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>Valid 12-digit UTR added. Ready to confirm order.</span>
                </p>
              ) : (
                <p className="text-[11px] text-slate-500">
                  वैकल्पिक (Optional): आप इसे खाली छोड़कर भी सीधे नीचे दिए बटन से ऑर्डर कन्फर्म कर सकते हैं।
                </p>
              )}

              {/* Mandatory Customer Details Verification Banner */}
              {!hasValidCustomerDetails && (
                <div className="mt-2 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center justify-between gap-2">
                  <span>
                    Please complete all mandatory delivery address fields before confirming.
                  </span>
                  <button
                    type="button"
                    onClick={onBackToAddress}
                    className="shrink-0 px-2.5 py-1 bg-amber-100 hover:bg-amber-200 text-amber-950 font-semibold rounded-md cursor-pointer transition-colors"
                  >
                    Edit Address
                  </button>
                </div>
              )}
            </div>

            {/* Primary Order Confirmation Button (Never blocked by blank UTR) */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                disabled={!canSubmit}
                onClick={() => {
                  const created = commitOrderOnce();
                  if (created) {
                    setPaymentDone(true);
                  }
                }}
                className={`w-full flex items-center justify-center gap-2 py-3 px-4 font-semibold rounded-xl transition-colors text-xs sm:text-sm ${
                  canSubmit
                    ? 'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white cursor-pointer shadow-md'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <CheckCircle className="w-4 h-4" />
                <span>मैंने भुगतान कर दिया है (Confirm Order · {activeOrderId})</span>
              </button>
            </div>

            {/* Security note */}
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
              <Shield className="w-3.5 h-3.5 text-emerald-600" />
              <span>Direct Author Dispatch · Verified {OFFICIAL_BANK_NAME} Account · Navi Mumbai</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
