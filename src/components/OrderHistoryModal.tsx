import React, { useState, useEffect } from 'react';
import {
  X,
  Package,
  Clock,
  MessageCircle,
  Trash2,
  MapPin,
  CheckCircle2,
  ChevronRight,
  ShoppingBag,
  FileText,
} from 'lucide-react';
import { SavedOrder } from '../types';
import { BookThemeTokens } from '../data/books';
import { OrderReceiptView } from './OrderReceiptView';
import { getOrderDisplayStatus } from '../utils/orderReceipt';

interface OrderHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: SavedOrder[];
  onClearHistory: () => void;
  onNewOrder: () => void;
  theme?: BookThemeTokens;
}

export const OrderHistoryModal: React.FC<OrderHistoryModalProps> = ({
  isOpen,
  onClose,
  orders,
  onClearHistory,
  onNewOrder,
  theme,
}) => {
  const [selectedReceiptOrder, setSelectedReceiptOrder] = useState<SavedOrder | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setSelectedReceiptOrder(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const modalHeaderClass = theme?.modalHeader || 'bg-gradient-to-r from-rose-900 via-rose-800 to-rose-900 text-white';
  const modalHeaderSubClass = theme?.modalHeaderSub || 'text-rose-200';
  const primaryBtnClass = theme?.primaryBtn || 'bg-rose-700 hover:bg-rose-800 text-white';
  const priceAccentClass = theme?.priceAccentText || 'text-rose-800';
  const iconAccentClass = theme?.kickerIcon || 'text-rose-600';
  const softBtnClass = theme?.softBtn || 'text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200';

  const handleClose = () => {
    setSelectedReceiptOrder(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div
        className={`relative w-full ${
          selectedReceiptOrder ? 'max-w-2xl' : 'max-w-xl'
        } bg-white rounded-2xl shadow-2xl border ${
          theme?.cardBorder || 'border-rose-100'
        } overflow-hidden my-6 flex flex-col max-h-[88vh]`}
      >
        {/* Header */}
        <div className={`${modalHeaderClass} p-5 flex items-start justify-between shrink-0`}>
          <div>
            <div className={`flex items-center gap-1.5 text-xs ${modalHeaderSubClass} uppercase font-semibold`}>
              {selectedReceiptOrder ? (
                <>
                  <FileText className="w-3.5 h-3.5" />
                  <span>Order Receipt Preview</span>
                </>
              ) : (
                <>
                  <Package className="w-3.5 h-3.5" />
                  <span>Purchase History</span>
                </>
              )}
            </div>
            <h3 className="text-xl font-bold font-devanagari mt-0.5">
              {selectedReceiptOrder
                ? `ऑर्डर रसीद · ${selectedReceiptOrder.orderId}`
                : 'आपके पूर्व ऑर्डर (Order History)'}
            </h3>
            <p className={`text-xs ${modalHeaderSubClass} mt-0.5`}>
              {selectedReceiptOrder
                ? 'Ved Shaili Publication · Print or save formatted PDF receipt'
                : `${orders.length} order${orders.length !== 1 ? 's' : ''} recorded on this device`}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Order History"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {selectedReceiptOrder ? (
            <OrderReceiptView
              order={selectedReceiptOrder}
              onBack={() => setSelectedReceiptOrder(null)}
              theme={theme}
            />
          ) : orders.length === 0 ? (
            <div className="text-center py-10 space-y-3">
              <div className="w-14 h-14 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto border border-rose-100">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h4 className="font-semibold text-slate-800 text-base font-devanagari">
                अभी तक कोई ऑर्डर दर्ज नहीं है (No orders yet)
              </h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                जब आप पुस्तक के लिए भुगतान करेंगे, तो आपके ऑर्डर की प्रतिलिपि यहाँ स्वतः सुरक्षित हो जाएगी और आप PDF रसीद डाउनलोड कर सकेंगे।
              </p>
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  onNewOrder();
                }}
                className={`mt-2 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl shadow-xs transition-colors cursor-pointer ${primaryBtnClass}`}
              >
                <span>अभी पुस्तक ऑर्डर करें (Order Now)</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => {
                const orderBookTitle = order.bookTitle || 'Fin सखी - वित्तीय साक्षरता से सशक्त नारी';
                const comboQty = order.isCombo ? Math.max(1, order.comboQuantity || 1) : 0;
                const displayStatus = getOrderDisplayStatus(order.status);
                const isVerified =
                  displayStatus === 'Ready for Dispatch' || displayStatus === 'Dispatched';
                const quantityLabel = order.isCombo
                  ? `${order.quantity} + ${comboQty} Combo copies`
                  : `${order.quantity} copies`;
                const whatsappStatusUrl = `https://wa.me/917020378984?text=${encodeURIComponent(
                  `Namaste Pratima K / Vedant K, I am inquiring about the dispatch status of my order ${order.orderId} (${orderBookTitle} - ${quantityLabel}, ₹${order.total}${order.utr ? `, UTR: ${order.utr}` : ''}). Delivery Address: ${order.addressLine}, ${order.city}. Thank you!`
                )}`;

                return (
                  <div
                    key={order.orderId}
                    className={`bg-white rounded-xl border ${theme?.cardBorder || 'border-rose-100/90'} p-4 shadow-xs space-y-3 transition-colors`}
                  >
                    {/* Top Row: Order ID, Date & Status */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-xs text-slate-900 bg-slate-100 px-2 py-0.5 rounded tabular-nums">
                          {order.orderId}
                        </span>
                        <div className="flex items-center gap-1 text-[11px] text-slate-500">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>{order.timestamp}</span>
                        </div>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded border ${
                          isVerified
                            ? 'text-emerald-700 bg-emerald-50 border-emerald-100'
                            : 'text-amber-800 bg-amber-50 border-amber-200'
                        }`}
                      >
                        {isVerified ? (
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Clock className="w-3 h-3 text-amber-700" />
                        )}
                        <span>{displayStatus}</span>
                      </span>
                    </div>

                    {/* Middle Details: Book Title, Qty & Total */}
                    <div className="flex items-center justify-between text-xs gap-2">
                      <div>
                        <h5 className="font-bold text-slate-900 font-devanagari text-sm">
                          {orderBookTitle}
                        </h5>
                        <p className="text-slate-500 text-[11px] mt-0.5">
                          मात्रा (Quantity):{' '}
                          <strong className="text-slate-700">
                            {order.isCombo
                              ? `${order.quantity} + ${comboQty} Combo (${order.quantity + comboQty} Books)`
                              : `${order.quantity} प्रति (Copies)`}
                          </strong>{' '}
                          · UPI: <span className="font-mono">{order.upiId}</span>
                        </p>
                        {order.utr && (
                          <p className="text-[11px] text-slate-600 font-mono mt-0.5">
                            UTR Ref: <strong className="text-slate-800">{order.utr}</strong>
                          </p>
                        )}
                      </div>

                      <div className="text-right shrink-0">
                        <span className={`text-base font-extrabold ${priceAccentClass} font-mono tabular-nums`}>
                          ₹{order.total}
                        </span>
                        <span className="block text-[10px] text-slate-500">
                          {isVerified ? 'Verified' : 'UPI Verification Pending'}
                        </span>
                      </div>
                    </div>

                    {/* Delivery Destination */}
                    <div className="bg-slate-50/80 rounded-lg p-2.5 text-xs text-slate-600 flex items-start gap-2">
                      <MapPin className={`w-3.5 h-3.5 ${iconAccentClass} mt-0.5 shrink-0`} />
                      <div className="flex-1 truncate">
                        <span className="font-semibold text-slate-800">{order.customerName}</span>
                        {order.phoneNumber && <span> ({order.phoneNumber})</span>}
                        <p className="text-[11px] text-slate-500 truncate">
                          {order.addressLine}, {order.city}, {order.state} - {order.pincode}
                        </p>
                      </div>
                    </div>

                    {/* Actions: Download / Print Receipt (PDF) & WhatsApp Inquiry */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelectedReceiptOrder(order)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${softBtnClass}`}
                      >
                        <FileText className={`w-3.5 h-3.5 ${iconAccentClass}`} />
                        <span>Download / Print Receipt (PDF)</span>
                      </button>

                      <a
                        href={whatsappStatusUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-lg text-xs font-semibold transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                        <span>WhatsApp पर स्टेटस पूछें</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {!selectedReceiptOrder && orders.length > 0 && (
          <div className="bg-slate-50 border-t border-slate-100 p-4 px-6 flex items-center justify-between shrink-0">
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex items-center gap-1 text-xs text-rose-700 hover:text-rose-900 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Order History</span>
            </button>

            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

