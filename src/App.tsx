import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BookSlider } from './components/BookSlider';
import { OrderSummaryCard } from './components/OrderSummaryCard';
import { BookDetailsSection } from './components/BookDetailsSection';
import { CheckoutModal } from './components/CheckoutModal';
import { PaymentModal } from './components/PaymentModal';
import { OrderHistoryModal } from './components/OrderHistoryModal';
import { ContactModal } from './components/ContactModal';
import { TermsModal } from './components/TermsModal';
import { ToastContainer, ToastMessage } from './components/Toast';
import { ShareModal } from './components/ShareModal';
import { Footer } from './components/Footer';
import { PublishedByCard } from './components/PublishedByCard';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import {
  OrderDetails,
  SavedOrder,
  PERMANENT_SITE_URL,
} from './types';
import { Sparkles, QrCode, History } from 'lucide-react';

export default function App() {
  const [quantity, setQuantity] = useState(1);
  const pricePerUnit = 465;
  const deliveryCharge = 40;
  const gst = 0;

  const orderTotal = pricePerUnit * quantity + deliveryCharge;

  const [orderDetails, setOrderDetails] = useState<OrderDetails>({
    quantity,
    pricePerUnit,
    deliveryCharge,
    gst,
    total: orderTotal,
    customerName: '',
    phoneNumber: '',
    email: '',
    addressLine: '',
    landmark: '',
    city: 'Navi Mumbai',
    state: 'Maharashtra',
    pincode: '',
    notes: '',
  });

  // Order history in localStorage
  const [orders, setOrders] = useState<SavedOrder[]>(() => {
    try {
      const saved = localStorage.getItem('finsakhi_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modal visibility states
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  // Toast notification queue
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (toast: ToastMessage) => {
    setToasts((prev) => [toast, ...prev.slice(0, 3)]);
    // auto-dismiss after 9 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== toast.id));
    }, 9000);
  };

  const handleShareClick = async () => {
    const shareUrl = PERMANENT_SITE_URL;
    const shareTitle = 'Fin सखी - वित्तीय साक्षरता से सशक्त नारी';
    const shareText = 'महिला सशक्तिकरण एवं वित्तीय साक्षरता की व्यावहारिक पुस्तक "Fin सखी" (लेखिका: प्रतिमा)। यहाँ से सीधे UPI / GPay द्वारा ऑर्डर करें:';

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        let sharedFile: File | null = null;
        try {
          const response = await fetch('/og-cover.jpg');
          if (response.ok) {
            const blob = await response.blob();
            sharedFile = new File([blob], 'Fin_Sakhi_Book_Cover.jpg', { type: 'image/jpeg' });
          }
        } catch {
          sharedFile = null;
        }

        if (sharedFile && navigator.canShare && navigator.canShare({ files: [sharedFile] })) {
          await navigator.share({
            files: [sharedFile],
            title: shareTitle,
            text: `${shareText}\n${shareUrl}`,
            url: shareUrl,
          });
          return;
        }

        await navigator.share({
          title: shareTitle,
          text: `${shareText}\n${shareUrl}`,
          url: shareUrl,
        });
        return;
      } catch (err) {
        // If user cancelled, don't force modal; if blocked/unsupported, open modal
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
      }
    }
    setIsShareOpen(true);
  };

  // Sync orders to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('finsakhi_orders', JSON.stringify(orders));
    } catch (e) {
      console.error('Error saving orders to localStorage:', e);
    }
  }, [orders]);

  // Update orderDetails when quantity changes
  const handleQuantityChange = (newQty: number) => {
    const safeQty = Math.max(1, Math.floor(newQty || 1));
    setQuantity(safeQty);
    const updatedTotal = pricePerUnit * safeQty + deliveryCharge;
    setOrderDetails((prev) => ({
      ...prev,
      quantity: safeQty,
      total: updatedTotal,
    }));
  };

  const handleOpenCheckout = () => {
    setIsCheckoutOpen(true);
  };

  const handleProceedToPayment = (updated: OrderDetails) => {
    setOrderDetails(updated);
    setIsCheckoutOpen(false);
    setIsPaymentOpen(true);
  };

  const handleOrderCompleted = (newOrder: SavedOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
    setOrderDetails((prev) => ({
      ...prev,
      orderId: undefined,
    }));
    addToast({
      id: `order-toast-${Date.now()}`,
      type: 'order_success',
      title: 'ऑर्डर सफलतापूर्वक दर्ज हुआ! (Order Placed)',
      message: `${newOrder.customerName || 'Customer'} जी, आपका ऑर्डर #${newOrder.orderId} (₹${newOrder.total}) दर्ज हो गया है।`,
      order: newOrder,
    });
  };

  const handleClearHistory = () => {
    setOrders([]);
    try {
      localStorage.removeItem('finsakhi_orders');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-[#FCF9F9] text-slate-900 flex flex-col selection:bg-rose-200 selection:text-rose-900">
      {/* Top Author Announcement Banner */}
      <div className="bg-gradient-to-r from-rose-950 via-rose-900 to-rose-950 text-white text-[11px] sm:text-xs py-2 px-4 text-center font-medium border-b border-rose-800">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="font-devanagari">
            आधिकारिक लेखक स्टोर · &ldquo;Fin सखी&rdquo; पुस्तक सीधे नवी मुंबई (महाराष्ट्र) से भारत भर में डिस्पैच
          </span>
          <span className="hidden md:inline-block text-rose-300">·</span>
          <span className="hidden md:inline-block">Dispatch within 1-2 business days</span>
        </div>
      </div>

      {/* Primary Top Bar */}
      <Header
        onOrderClick={handleOpenCheckout}
        onContactClick={() => setIsContactOpen(true)}
        onTermsClick={() => setIsTermsOpen(true)}
        onOrderHistoryClick={() => setIsHistoryOpen(true)}
        onShareClick={handleShareClick}
        orderTotal={orderTotal}
        ordersCount={orders.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Breadcrumb / Kicker */}
        <div className="mb-4 text-xs text-slate-500 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span>Home</span>
            <span aria-hidden="true">/</span>
            <span>Books</span>
            <span aria-hidden="true">/</span>
            <span className="text-rose-900 font-semibold font-devanagari">
              Fin सखी - वित्तीय साक्षरता से सशक्त नारी
            </span>
          </div>

          {orders.length > 0 && (
            <button
              onClick={() => setIsHistoryOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs text-rose-800 font-medium hover:underline cursor-pointer"
            >
              <History className="w-3.5 h-3.5 text-rose-600" />
              <span>पूर्व ऑर्डर देखें ({orders.length})</span>
            </button>
          )}
        </div>

        {/* 2-Column Storefront Layout: Left Gallery + Right Order Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (7 cols): Interactive Book Slider & 3D Stage */}
          <div className="lg:col-span-7 space-y-6">
            <BookSlider onPayNowClick={handleOpenCheckout} orderTotal={orderTotal} />
          </div>

          {/* Right Column (5 cols): Order Summary & Purchasing Card */}
          <div className="lg:col-span-5 sticky top-20">
            <OrderSummaryCard
              quantity={quantity}
              onQuantityChange={handleQuantityChange}
              pricePerUnit={pricePerUnit}
              deliveryCharge={deliveryCharge}
              gst={gst}
              total={orderTotal}
              onCheckout={handleOpenCheckout}
              onTermsClick={() => setIsTermsOpen(true)}
              onContactClick={() => setIsContactOpen(true)}
              onQuickPayClick={handleOpenCheckout}
              onShareClick={handleShareClick}
            />
          </div>
        </div>

        {/* Bottom Detailed Sections: Hindi Blurb, Highlights, Author Profile */}
        <BookDetailsSection />

        {/* Publisher Imprint Card (Replaces main-page QR so checkout starts at Step 1 Address) */}
        <PublishedByCard />
      </main>

      {/* Footer */}
      <Footer
        onContactClick={() => setIsContactOpen(true)}
        onTermsClick={() => setIsTermsOpen(true)}
        onPayClick={handleOpenCheckout}
        onOrderHistoryClick={() => setIsHistoryOpen(true)}
      />

      {/* Sticky Mobile Checkout Bar (within 15% mobile viewport cap) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-rose-200 px-4 py-3 shadow-lg">
        <div className="flex items-center justify-between gap-4 max-w-md mx-auto">
          <div>
            <div className="text-[11px] text-slate-500 leading-tight">Order Total</div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold text-slate-900 font-mono tabular-nums">
                ₹{orderTotal}
              </span>
              <button
                onClick={handleOpenCheckout}
                className="text-[11px] text-rose-700 font-medium underline underline-offset-2 cursor-pointer"
              >
                Order Summary
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {orders.length > 0 && (
              <button
                onClick={() => setIsHistoryOpen(true)}
                aria-label="Order History"
                className="relative p-2.5 bg-slate-100 border border-slate-200 text-slate-700 rounded-xl cursor-pointer hover:bg-slate-200 transition-colors"
                title="View Order History"
              >
                <History className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {orders.length}
                </span>
              </button>
            )}

            <button
              onClick={handleOpenCheckout}
              aria-label="Enter Delivery Address and Pay via QR"
              className="p-2.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl cursor-pointer hover:bg-rose-100 transition-colors"
              title="Enter delivery address to open QR payment"
            >
              <QrCode className="w-5 h-5" />
            </button>

            <button
              onClick={handleOpenCheckout}
              className="px-5 py-2.5 bg-rose-700 hover:bg-rose-800 text-white font-bold text-sm rounded-xl shadow-md cursor-pointer transition-colors"
            >
              Checkout
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        orderDetails={orderDetails}
        onProceedToPayment={handleProceedToPayment}
      />

      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        onBackToAddress={() => {
          setIsPaymentOpen(false);
          setIsCheckoutOpen(true);
        }}
        orderDetails={orderDetails}
        onOrderCompleted={handleOrderCompleted}
      />

      <OrderHistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        orders={orders}
        onClearHistory={handleClearHistory}
        onNewOrder={handleOpenCheckout}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <TermsModal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
      />

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        url={PERMANENT_SITE_URL}
      />

      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />

      <FloatingWhatsAppButton />
    </div>
  );
}
