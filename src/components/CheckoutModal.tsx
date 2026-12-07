import React, { useState, useEffect } from 'react';
import { X, MapPin, User, Phone, Mail, ArrowRight, Truck, Loader2 } from 'lucide-react';
import {
  OrderDetails,
  GOOGLE_FORM_ACTION_URL,
  GOOGLE_FORM_FIELDS,
  generateUniqueOrderId,
} from '../types';
import { CheckoutStepIndicator } from './CheckoutStepIndicator';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderDetails: OrderDetails;
  onProceedToPayment: (updatedDetails: OrderDetails) => void;
}

const INDIAN_STATES = [
  'Maharashtra',
  'Delhi',
  'Karnataka',
  'Uttar Pradesh',
  'Gujarat',
  'Tamil Nadu',
  'West Bengal',
  'Rajasthan',
  'Madhya Pradesh',
  'Telangana',
  'Andhra Pradesh',
  'Bihar',
  'Punjab',
  'Haryana',
  'Kerala',
  'Odisha',
  'Jharkhand',
  'Assam',
  'Chhattisgarh',
  'Goa',
  'Uttarakhand',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Other',
];

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  orderDetails,
  onProceedToPayment,
}) => {
  const [formData, setFormData] = useState({
    customerName: orderDetails.customerName || '',
    phoneNumber: orderDetails.phoneNumber || '',
    email: orderDetails.email || '',
    addressLine: orderDetails.addressLine || '',
    landmark: orderDetails.landmark || '',
    city: orderDetails.city || 'Navi Mumbai',
    state: orderDetails.state || 'Maharashtra',
    pincode: orderDetails.pincode || '',
    notes: orderDetails.notes || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData({
        customerName: orderDetails.customerName || '',
        phoneNumber: orderDetails.phoneNumber || '',
        email: orderDetails.email || '',
        addressLine: orderDetails.addressLine || '',
        landmark: orderDetails.landmark || '',
        city: orderDetails.city || 'Navi Mumbai',
        state: orderDetails.state || 'Maharashtra',
        pincode: orderDetails.pincode || '',
        notes: orderDetails.notes || '',
      });
      setErrors({});
      setIsSaving(false);
    }
  }, [isOpen, orderDetails]);

  if (!isOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.customerName.trim()) {
      errs.customerName = 'कृपया अपना पूरा नाम लिखें (Please enter full name)';
    }

    const cleanPhone = formData.phoneNumber.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length !== 10) {
      errs.phoneNumber = 'कृपया वैध 10-अंकों का मोबाइल नंबर दर्ज करें (Valid 10-digit number required)';
    }

    if (!formData.addressLine.trim()) {
      errs.addressLine = 'कृपया डिलीवरी का पूरा पता लिखें (Delivery address required)';
    }

    if (!formData.landmark.trim()) {
      errs.landmark = 'कृपया नजदीकी लैंडमार्क दर्ज करें (Landmark required)';
    }

    if (!formData.city.trim()) {
      errs.city = 'शहर का नाम दर्ज करें (City required)';
    }

    const cleanPin = formData.pincode.replace(/\D/g, '');
    if (!cleanPin || cleanPin.length !== 6) {
      errs.pincode = 'कृपया 6-अंकों का पिनकोड दर्ज करें (6-digit PIN required)';
    }

    if (!formData.state.trim()) {
      errs.state = 'कृपया राज्य चुनें (State required)';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;
    if (!validate()) return;

    setIsSaving(true);

    const cleanName = formData.customerName.trim();
    const cleanPhone = formData.phoneNumber.replace(/\D/g, '').slice(0, 10);
    const cleanEmail = formData.email.trim();
    const cleanAddress = formData.addressLine.trim();
    const cleanLandmark = formData.landmark.trim();
    const cleanCity = formData.city.trim();
    const cleanState = formData.state.trim();
    const cleanPincode = formData.pincode.replace(/\D/g, '').slice(0, 6);
    const cleanNotes = formData.notes.trim();

    // Reuse active Order ID if customer returned to edit address; otherwise create a new unique FS-XXXX ID
    const orderId = orderDetails.orderId || generateUniqueOrderId();
    const orderSummaryText = `Fin Sakhi x ${orderDetails.quantity} - ₹${orderDetails.total}`;

    const formBody = new URLSearchParams();
    formBody.append(GOOGLE_FORM_FIELDS.orderId, orderId);
    formBody.append(GOOGLE_FORM_FIELDS.status, 'Address Saved - Pending Payment');
    formBody.append(GOOGLE_FORM_FIELDS.fullName, cleanName);
    formBody.append(GOOGLE_FORM_FIELDS.phoneNumber, cleanPhone);
    formBody.append(GOOGLE_FORM_FIELDS.fullAddress, cleanAddress);
    formBody.append(GOOGLE_FORM_FIELDS.landmark, cleanLandmark);
    formBody.append(GOOGLE_FORM_FIELDS.city, cleanCity);
    formBody.append(GOOGLE_FORM_FIELDS.pincode, cleanPincode);
    formBody.append(GOOGLE_FORM_FIELDS.state, cleanState);
    formBody.append(GOOGLE_FORM_FIELDS.orderSummary, orderSummaryText);

    const submitPromise = fetch(GOOGLE_FORM_ACTION_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
      },
      body: formBody.toString(),
    }).catch((err) => {
      console.error('Background order save warning:', err);
    });

    const minVisualDelay = new Promise<void>((resolve) => {
      setTimeout(resolve, 450);
    });

    await Promise.all([submitPromise, minVisualDelay]);

    setIsSaving(false);

    onProceedToPayment({
      ...orderDetails,
      orderId,
      customerName: cleanName,
      phoneNumber: cleanPhone,
      email: cleanEmail,
      addressLine: cleanAddress,
      landmark: cleanLandmark,
      city: cleanCity,
      state: cleanState,
      pincode: cleanPincode,
      notes: cleanNotes,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-rose-100 overflow-hidden my-6">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-rose-900 via-rose-800 to-rose-900 text-white p-5 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-rose-200 uppercase font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              <span>Step 1 of 3: Shipping Address</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold mt-1 font-devanagari">
              डिलीवरी का पता दर्ज करें
            </h3>
            <p className="text-xs text-rose-200 mt-0.5 tabular-nums">
              Fin सखी · {orderDetails.quantity} प्रति · कुल: ₹{orderDetails.total}
              {orderDetails.orderId ? ` · Order ${orderDetails.orderId}` : ''}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <CheckoutStepIndicator currentStep={1} />

        {/* Address Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              पूरा नाम (Full Name) <span className="text-rose-600">*</span>
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="उदा. स्नेहा शर्मा (e.g. Sneha Sharma)"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                disabled={isSaving}
                className={`w-full pl-9 pr-3 py-2 text-sm rounded-lg border focus:outline-hidden focus:ring-2 ${
                  errors.customerName
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-300 focus:ring-rose-200 focus:border-rose-600'
                }`}
              />
            </div>
            {errors.customerName && (
              <p className="text-[11px] text-rose-600 mt-1">{errors.customerName}</p>
            )}
          </div>

          {/* Phone & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                मोबाइल नंबर (10-Digit Mobile) <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="9876543210"
                  value={formData.phoneNumber}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      phoneNumber: e.target.value.replace(/\D/g, '').slice(0, 10),
                    })
                  }
                  disabled={isSaving}
                  className={`w-full pl-9 pr-3 py-2 text-sm rounded-lg border focus:outline-hidden focus:ring-2 tabular-nums ${
                    errors.phoneNumber
                      ? 'border-rose-400 focus:ring-rose-200'
                      : 'border-slate-300 focus:ring-rose-200 focus:border-rose-600'
                  }`}
                />
              </div>
              {errors.phoneNumber && (
                <p className="text-[11px] text-rose-600 mt-1">{errors.phoneNumber}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                ईमेल (Email Address)
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={isSaving}
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-rose-200 focus:border-rose-600"
                />
              </div>
            </div>
          </div>

          {/* Street Address */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              डिलीवरी का पूरा पता (House / Flat No, Street, Area) <span className="text-rose-600">*</span>
            </label>
            <textarea
              rows={2}
              placeholder="मकान/फ्लैट सं., बिल्डिंग का नाम, गली/मोहल्ला..."
              value={formData.addressLine}
              onChange={(e) => setFormData({ ...formData, addressLine: e.target.value })}
              disabled={isSaving}
              className={`w-full p-2.5 text-sm rounded-lg border focus:outline-hidden focus:ring-2 ${
                errors.addressLine
                  ? 'border-rose-400 focus:ring-rose-200'
                  : 'border-slate-300 focus:ring-rose-200 focus:border-rose-600'
              }`}
            />
            {errors.addressLine && (
              <p className="text-[11px] text-rose-600 mt-1">{errors.addressLine}</p>
            )}
          </div>

          {/* Landmark, City, Pincode */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                लैंडमार्क (Landmark) <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                placeholder="उदा. मंदिर के पास"
                value={formData.landmark}
                onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                disabled={isSaving}
                className={`w-full p-2 text-sm rounded-lg border focus:outline-hidden focus:ring-2 ${
                  errors.landmark
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-300 focus:ring-rose-200 focus:border-rose-600'
                }`}
              />
              {errors.landmark && (
                <p className="text-[11px] text-rose-600 mt-1">{errors.landmark}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                शहर (City) <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                placeholder="Navi Mumbai"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                disabled={isSaving}
                className={`w-full p-2 text-sm rounded-lg border focus:outline-hidden focus:ring-2 ${
                  errors.city
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-300 focus:ring-rose-200 focus:border-rose-600'
                }`}
              />
              {errors.city && (
                <p className="text-[11px] text-rose-600 mt-1">{errors.city}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                पिनकोड (Pincode) <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="400703"
                value={formData.pincode}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    pincode: e.target.value.replace(/\D/g, '').slice(0, 6),
                  })
                }
                disabled={isSaving}
                className={`w-full p-2 text-sm rounded-lg border focus:outline-hidden focus:ring-2 tabular-nums ${
                  errors.pincode
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-300 focus:ring-rose-200 focus:border-rose-600'
                }`}
              />
              {errors.pincode && (
                <p className="text-[11px] text-rose-600 mt-1">{errors.pincode}</p>
              )}
            </div>
          </div>

          {/* State */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              राज्य (State) <span className="text-rose-600">*</span>
            </label>
            <select
              value={formData.state}
              onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              disabled={isSaving}
              className={`w-full p-2 text-sm rounded-lg border focus:outline-hidden focus:ring-2 bg-white ${
                errors.state
                  ? 'border-rose-400 focus:ring-rose-200'
                  : 'border-slate-300 focus:ring-rose-200 focus:border-rose-600'
              }`}
            >
              {INDIAN_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            {errors.state && (
              <p className="text-[11px] text-rose-600 mt-1">{errors.state}</p>
            )}
          </div>

          {/* Delivery Note */}
          <div className="bg-rose-50/60 p-3 rounded-xl border border-rose-100 flex items-center justify-between text-xs text-rose-900">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-rose-600 shrink-0" />
              <span>भारत भर में स्पीड पोस्ट / कूरियर द्वारा सुरक्षित डिलीवरी (₹40)</span>
            </div>
            <span className="font-bold font-mono tabular-nums">₹{orderDetails.total}</span>
          </div>

          {/* Submit CTA */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSaving}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-rose-700 hover:bg-rose-800 active:bg-rose-900 disabled:bg-rose-400 text-white font-semibold rounded-xl shadow-md transition-all cursor-pointer disabled:cursor-wait text-sm sm:text-base group"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving details...</span>
                </>
              ) : (
                <>
                  <span>भुगतान करें (Proceed to Payment · ₹{orderDetails.total})</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </button>
            <p className="text-[11px] text-center text-slate-400 mt-2">
              Your delivery address is saved automatically before payment · UPI & QR
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
