import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BookSwitcherBar } from './components/BookSwitcherBar';
import { RightNavigationDrawer } from './components/RightNavigationDrawer';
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
import { BookId, OrderDetails, SavedOrder, PERMANENT_SITE_URL } from './types';
import { BOOKS_CATALOG, resolveBookFromQuery } from './data/books';
import { Sparkles, QrCode, History } from 'lucide-react';

export default function App() {
  const [activeBookId, setActiveBookId] = useState<BookId>(() => {
    if (typeof window === 'undefined') return 'fin-sakhi';
    return resolveBookFromQuery(window.location.search);
  });

  const activeBook = BOOKS_CATALOG[activeBookId];
  const { theme } = activeBook;

  const [quantity, setQuantity] = useState(1);
  const pricePerUnit = activeBook.pricePerUnit;
  const deliveryCharge = activeBook.deliveryCharge;
  const gst = 0;

  const orderTotal = pricePerUnit * quantity + deliveryCharge;

  const [orderDetails, setOrderDetails] = useState<OrderDetails>({
    bookId: activeBook.id,
    bookTitle: activeBook.title,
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

  // Modal & drawer visibility states
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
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
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== toast.id));
    }, 9000);
  };

  // Keep browser popstate and document title synced with active book
  useEffect(() => {
    document.title = `${activeBook.title} - ${activeBook.subtitle} | Pratima Author Store`;
  }, [activeBook]);

  useEffect(() => {
    const handlePopState = () => {
      const bookFromUrl = resolveBookFromQuery(window.location.search);
      const nextBook = BOOKS_CATALOG[bookFromUrl];
      setActiveBookId(bookFromUrl);
      setQuantity(1);
      setOrderDetails((prev) => ({
        ...prev,
        orderId: undefined,
        bookId: nextBook.id,
        bookTitle: nextBook.title,
        quantity: 1,
        pricePerUnit: nextBook.pricePerUnit,
        deliveryCharge: nextBook.deliveryCharge,
        total: nextBook.pricePerUnit + nextBook.deliveryCharge,
      }));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync orders to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('finsakhi_orders', JSON.stringify(orders));
    } catch (e) {
      console.error('Error saving orders to localStorage:', e);
    }
  }, [orders]);

  const handleSelectBook = (nextBookId: BookId) => {
    if (nextBookId === activeBookId) return;
    const nextBook = BOOKS_CATALOG[nextBookId];
    setActiveBookId(nextBookId);
    setQuantity(1);
    setOrderDetails((prev) => ({
      ...prev,
      orderId: undefined,
      bookId: nextBook.id,
      bookTitle: nextBook.title,
      isCombo: false,
      comboBookId: undefined,
      comboBookTitle: undefined,
      comboPrice: undefined,
      comboQuantity: undefined,
      quantity: 1,
      pricePerUnit: nextBook.pricePerUnit,
      deliveryCharge: nextBook.deliveryCharge,
      total: nextBook.pricePerUnit + nextBook.deliveryCharge,
    }));

    if (typeof window !== 'undefined') {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('book', nextBook.slug);
      window.history.pushState({}, '', nextUrl.toString());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleShareClick = async () => {
    const shareUrl =
      activeBook.id === 'fin-sakhi'
        ? PERMANENT_SITE_URL
        : `${PERMANENT_SITE_URL}?book=${activeBook.slug}`;
    const shareTitle = activeBook.shareTitle;
    const shareText = activeBook.shareText;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        let sharedFile: File | null = null;
        try {
          const response = await fetch(activeBook.coverImage);
          if (response.ok) {
            const blob = await response.blob();
            sharedFile = new File([blob], `${activeBook.slug}-cover.jpg`, {
              type: 'image/jpeg',
            });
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
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
      }
    }
    setIsShareOpen(true);
  };

  const handleQuantityChange = (newQty: number) => {
    const safeQty = Math.max(1, Math.floor(newQty || 1));
    setQuantity(safeQty);
    const updatedTotal = pricePerUnit * safeQty + deliveryCharge;
    setOrderDetails((prev) => ({
      ...prev,
      bookId: activeBook.id,
      bookTitle: activeBook.title,
      pricePerUnit,
      deliveryCharge,
      quantity: safeQty,
      total: updatedTotal,
    }));
  };

  const handleOpenCheckout = () => {
    setOrderDetails((prev) => ({
      ...prev,
      bookId: activeBook.id,
      bookTitle: activeBook.title,
      isCombo: false,
      comboBookId: undefined,
      comboBookTitle: undefined,
      comboPrice: undefined,
      comboQuantity: undefined,
      pricePerUnit,
      deliveryCharge,
      quantity,
      total: orderTotal,
    }));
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
      isCombo: false,
      comboBookId: undefined,
      comboBookTitle: undefined,
      comboPrice: undefined,
      comboQuantity: undefined,
      total: orderTotal,
    }));
    addToast({
      id: `order-toast-${Date.now()}`,
      type: 'order_success',
      title: 'ऑर्डर सफलतापूर्वक दर्ज हुआ! (Order Placed)',
      message: `${newOrder.customerName || 'Customer'} जी, आपका ऑर्डर #${newOrder.orderId} (${newOrder.bookTitle || activeBook.title} · ₹${newOrder.total}) दर्ज हो गया है।`,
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
    <div
      className={`min-h-screen ${theme.pageBg} text-slate-900 flex flex-col ${theme.pageSelection} transition-colors duration-200`}
    >
      {/* Top Author Announcement Banner */}
      <div className={`${theme.topBanner} text-white text-[11px] sm:text-xs py-2 px-4 text-center font-medium`}>
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <Sparkles className={`w-3.5 h-3.5 ${theme.topBannerSparkle} shrink-0`} />
          <span className="font-devanagari">
            आधिकारिक लेखक स्टोर · &ldquo;{activeBook.title}&rdquo; पुस्तक सीधे नवी मुंबई (महाराष्ट्र) से भारत भर में डिस्पैच
          </span>
          <span className={`hidden md:inline-block ${theme.topBannerDivider}`}>·</span>
          <span className="hidden md:inline-block">Dispatch within 1-2 business days</span>
        </div>
      </div>

      {/* Primary Top Bar */}
      <Header
        book={activeBook}
        onOrderClick={handleOpenCheckout}
        onContactClick={() => setIsContactOpen(true)}
        onOrderHistoryClick={() => setIsHistoryOpen(true)}
        onShareClick={handleShareClick}
        onOpenMenu={() => setIsDrawerOpen(true)}
        orderTotal={orderTotal}
        ordersCount={orders.length}
      />

      {/* Compact Book Switcher Bar Below Header */}
      <BookSwitcherBar
        activeBook={activeBook}
        onSelectBook={handleSelectBook}
        theme={theme}
      />

      {/* Right-Side Navigation & Multi-Book Drawer */}
      <RightNavigationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        activeBook={activeBook}
        onSelectBook={handleSelectBook}
        orderTotal={orderTotal}
        ordersCount={orders.length}
        onOrderClick={handleOpenCheckout}
        onOrderHistoryClick={() => setIsHistoryOpen(true)}
        onTermsClick={() => setIsTermsOpen(true)}
        onContactClick={() => setIsContactOpen(true)}
        onShareClick={handleShareClick}
      />

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 pb-24 lg:pb-12">
        {/* Main Hero Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column (7 cols): Interactive Book Slider */}
          <div className="lg:col-span-7">
            <BookSlider
              bookId={activeBook.id}
              slides={activeBook.slides}
              theme={theme}
              onPayNowClick={handleOpenCheckout}
              orderTotal={orderTotal}
            />
          </div>

          {/* Right Column (5 cols): Order Summary & Purchasing Card */}
          <div className="lg:col-span-5 sticky top-20">
            <OrderSummaryCard
              book={activeBook}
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

        {/* Bottom Detailed Sections: Book Synopsis, Highlights, Author Profile */}
        <BookDetailsSection book={activeBook} />

        {/* Publisher Imprint Card (Preserved across both books) */}
        <PublishedByCard />
      </main>

      {/* Footer */}
      <Footer
        book={activeBook}
        orderTotal={orderTotal}
        onContactClick={() => setIsContactOpen(true)}
        onTermsClick={() => setIsTermsOpen(true)}
        onPayClick={handleOpenCheckout}
        onOrderHistoryClick={() => setIsHistoryOpen(true)}
      />

      {/* Sticky Mobile Checkout Bar */}
      <div
        className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t ${theme.stickyBarBorder} px-4 py-3 shadow-lg`}
      >
        <div className="flex items-center justify-between gap-4 max-w-md mx-auto">
          <div>
            <div className="text-[11px] text-slate-500 leading-tight">Order Total</div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold text-slate-900 font-mono tabular-nums">
                ₹{orderTotal}
              </span>
              <button
                type="button"
                onClick={handleOpenCheckout}
                className={`text-[11px] ${theme.priceAccentText} font-medium underline underline-offset-2 cursor-pointer`}
              >
                Order Summary
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {orders.length > 0 && (
              <button
                type="button"
                onClick={() => setIsHistoryOpen(true)}
                aria-label="Order History"
                className="relative p-2.5 bg-slate-100 border border-slate-200 text-slate-700 rounded-xl cursor-pointer hover:bg-slate-200 transition-colors"
                title="View Order History"
              >
                <History className="w-5 h-5" />
                <span
                  className={`absolute -top-1 -right-1 w-4 h-4 text-[9px] font-bold rounded-full flex items-center justify-center ${theme.stickyCountDot}`}
                >
                  {orders.length}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={handleOpenCheckout}
              aria-label="Enter Delivery Address and Pay via QR"
              className={`p-2.5 border rounded-xl cursor-pointer transition-colors ${theme.quickPayBtn}`}
              title="Enter delivery address to open QR payment"
            >
              <QrCode className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handleOpenCheckout}
              className={`px-5 py-2.5 font-bold text-sm rounded-xl shadow-md cursor-pointer transition-colors ${theme.primaryBtn}`}
            >
              Checkout
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <CheckoutModal
        book={activeBook}
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        orderDetails={orderDetails}
        onProceedToPayment={handleProceedToPayment}
      />

      <PaymentModal
        book={activeBook}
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
        theme={theme}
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
        book={activeBook}
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
      />

      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />

      <FloatingWhatsAppButton message={activeBook.whatsappInquiryMessage} />
    </div>
  );
}
