export type BookId = 'fin-sakhi' | 'cancer-kash-se-aas-ka-safar';

export interface OrderDetails {
  orderId?: string;
  bookId?: BookId;
  bookTitle?: string;
  isCombo?: boolean;
  comboBookId?: BookId;
  comboBookTitle?: string;
  comboPrice?: number;
  comboQuantity?: number;
  quantity: number;
  pricePerUnit: number;
  deliveryCharge: number;
  gst: number;
  total: number;
  customerName: string;
  phoneNumber: string;
  email: string;
  addressLine: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  notes?: string;
}

export interface BookSlide {
  id: string;
  title: string;
  hindiTitle: string;
  subtitle: string;
  imageUrl: string;
  badge: string;
  description: string;
}

export interface SavedOrder {
  orderId: string;
  bookId?: BookId;
  bookTitle?: string;
  isCombo?: boolean;
  comboBookId?: BookId;
  comboBookTitle?: string;
  comboPrice?: number;
  comboQuantity?: number;
  timestamp: string;
  quantity: number;
  total: number;
  customerName: string;
  phoneNumber: string;
  city: string;
  state: string;
  addressLine: string;
  landmark?: string;
  pincode: string;
  upiId: string;
  utr?: string;
  status: 'Pending Verification' | 'Payment Recorded' | 'Ready for Dispatch' | 'Dispatched';
}

export const PERMANENT_SITE_URL = 'https://finsakhi.ai.studio/';
export const PERMANENT_COVER_URL = 'https://finsakhi.ai.studio/og-cover.jpg';

export const OFFICIAL_UPI_ID = 'prakrish31-4@okaxis';
export const OFFICIAL_PAYEE_NAME = 'Pratima K';
export const OFFICIAL_GPAY_PHONE = '7020378984';
export const OFFICIAL_BANK_NAME = 'Axis Bank';

export const GOOGLE_FORM_ACTION_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfxBLGEBNcG-sa5ZdgrPPxIGLDxx4fKIeJNOXh48v6jtqSI2A/formResponse';

export const GOOGLE_FORM_FIELDS = {
  orderId: 'entry.1353424264',
  status: 'entry.735009991',
  fullName: 'entry.1589962087',
  phoneNumber: 'entry.277525899',
  fullAddress: 'entry.772860366',
  landmark: 'entry.121931998',
  city: 'entry.1724542600',
  pincode: 'entry.634299571',
  state: 'entry.1981349579',
  orderSummary: 'entry.425191501',
} as const;

export const generateUniqueOrderId = (): string => {
  const existingIds = new Set<string>();
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem('finsakhi_orders');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          parsed.forEach((item) => {
            if (item && typeof item.orderId === 'string') {
              existingIds.add(item.orderId);
            }
          });
        }
      }
    } catch {
      // Ignore storage read issues
    }
  }

  for (let attempt = 0; attempt < 50; attempt += 1) {
    const candidate = `FS-${Math.floor(1000 + Math.random() * 9000)}`;
    if (!existingIds.has(candidate)) {
      return candidate;
    }
  }

  return `FS-${String(Date.now()).slice(-4)}`;
};



