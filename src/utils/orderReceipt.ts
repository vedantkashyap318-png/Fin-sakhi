import { jsPDF } from 'jspdf';
import {
  OFFICIAL_BANK_NAME,
  OFFICIAL_GPAY_PHONE,
  OFFICIAL_PAYEE_NAME,
  OFFICIAL_UPI_ID,
  SavedOrder,
} from '../types';
import { BOOKS_CATALOG, BookConfig } from '../data/books';

export const PUBLISHER_RECEIPT_BRANDING = {
  name: 'VED SHAILI PUBLICATION',
  hindiName: 'वेद शैली पब्लिकेशन्स',
  tagline: 'Where Ideas Become Books.',
  logoUrl: '/assets/aistudio/InShot_20261126_225650444_b5531661.jpg',
  address:
    'Shop No. 6, Ground Floor, Bhaveshwar Callista 3, Kalamboli, Sector 16E, Plot No. 10 C, Navi Mumbai – 410218, Maharashtra, India',
  phone: '+91 81699 03748',
  email: 'vedshailipublication@gmail.com',
  authorSupportPhone: `+91 ${OFFICIAL_GPAY_PHONE.slice(0, 5)} ${OFFICIAL_GPAY_PHONE.slice(5)}`,
} as const;

export interface ResolvedOrderReceiptData {
  orderId: string;
  orderDate: string;
  book: BookConfig;
  bookTitle: string;
  primaryBookTitle: string;
  isCombo: boolean;
  comboBook?: BookConfig;
  comboBookTitle?: string;
  comboPrice: number;
  comboQuantity: number;
  comboSubtotal: number;
  quantity: number;
  unitPrice: number;
  bookSubtotal: number;
  deliveryFee: number;
  totalAmount: number;
  customerName: string;
  phoneNumber: string;
  addressLine: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  upiId: string;
  payeeName: string;
  bankName: string;
  utr: string;
  hasUtr: boolean;
  paymentStatus: 'Pending Verification' | 'Ready for Dispatch' | 'Dispatched';
  isVerified: boolean;
}

const resolveBookForOrder = (order: SavedOrder): BookConfig => {
  if (order.bookId && BOOKS_CATALOG[order.bookId]) {
    return BOOKS_CATALOG[order.bookId];
  }
  const titleLower = (order.bookTitle || '').toLowerCase();
  if (
    titleLower.includes('कैंसर') ||
    titleLower.includes('cancer') ||
    titleLower.includes('kash se aas')
  ) {
    return BOOKS_CATALOG['cancer-kash-se-aas-ka-safar'];
  }
  return BOOKS_CATALOG['fin-sakhi'];
};

export const getOrderDisplayStatus = (
  status: SavedOrder['status']
): 'Pending Verification' | 'Ready for Dispatch' | 'Dispatched' => {
  if (status === 'Dispatched') return 'Dispatched';
  if (status === 'Ready for Dispatch') return 'Ready for Dispatch';
  return 'Pending Verification';
};

export const resolveOrderReceiptData = (order: SavedOrder): ResolvedOrderReceiptData => {
  const book = resolveBookForOrder(order);
  const safeQty = Math.max(1, Math.floor(order.quantity || 1));
  const safeTotal = Math.max(0, Number(order.total) || book.pricePerUnit * safeQty + book.deliveryCharge);
  const deliveryFee = safeTotal >= book.deliveryCharge ? book.deliveryCharge : 0;

  const comboBook = order.comboBookId ? BOOKS_CATALOG[order.comboBookId] : undefined;
  const isCombo = Boolean(order.isCombo && order.comboBookTitle && order.comboPrice);
  const comboQuantity = isCombo ? Math.max(1, Math.floor(order.comboQuantity || 1)) : 0;
  const comboPrice = isCombo ? Number(order.comboPrice) || comboBook?.pricePerUnit || 0 : 0;
  const comboSubtotal = comboPrice * comboQuantity;

  const bookSubtotal = Math.max(0, safeTotal - deliveryFee - comboSubtotal);
  const unitPrice = Math.round(bookSubtotal / safeQty);
  const paymentStatus = getOrderDisplayStatus(order.status);
  const cleanUtr = (order.utr || '').trim();

  return {
    orderId: order.orderId,
    orderDate: order.timestamp,
    book,
    bookTitle: order.bookTitle || book.hindiDisplayTitle,
    primaryBookTitle: book.title,
    isCombo,
    comboBook,
    comboBookTitle: isCombo ? order.comboBookTitle : undefined,
    comboPrice,
    comboQuantity,
    comboSubtotal,
    quantity: safeQty,
    unitPrice,
    bookSubtotal,
    deliveryFee,
    totalAmount: safeTotal,
    customerName: order.customerName || 'Valued Reader',
    phoneNumber: order.phoneNumber || '—',
    addressLine: order.addressLine || '—',
    landmark: order.landmark?.trim() || undefined,
    city: order.city || '',
    state: order.state || '',
    pincode: order.pincode || '',
    upiId: order.upiId || OFFICIAL_UPI_ID,
    payeeName: OFFICIAL_PAYEE_NAME,
    bankName: OFFICIAL_BANK_NAME,
    utr: cleanUtr || 'Not Entered (Optional)',
    hasUtr: cleanUtr.length > 0,
    paymentStatus,
    isVerified: paymentStatus === 'Ready for Dispatch' || paymentStatus === 'Dispatched',
  };
};

const loadImage = (src: string): Promise<HTMLImageElement | null> =>
  new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const timer = setTimeout(() => resolve(null), 3500);
    img.onload = () => {
      clearTimeout(timer);
      resolve(img);
    };
    img.onerror = () => {
      clearTimeout(timer);
      resolve(null);
    };
    img.src = src;
  });

const drawRoundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  fillStyle?: string | CanvasGradient,
  strokeStyle?: string,
  lineWidth = 1.5
) => {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();

  if (fillStyle) {
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }
  if (strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
};

const wrapLines = (
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] => {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [''];
  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i += 1) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
};

const drawWrappedLines = (
  ctx: CanvasRenderingContext2D,
  lines: string[],
  x: number,
  startY: number,
  lineHeight: number
): number => {
  let y = startY;
  lines.forEach((line) => {
    ctx.fillText(line, x, y);
    y += lineHeight;
  });
  return y;
};

export const downloadOrderReceiptPdf = async (order: SavedOrder): Promise<void> => {
  if (typeof document === 'undefined') return;

  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font readiness issues and continue with system fallback
    }
  }

  const data = resolveOrderReceiptData(order);
  const logoImage = await loadImage(PUBLISHER_RECEIPT_BRANDING.logoUrl);

  // Crisp 150-DPI A4 canvas (210mm x 297mm proportion)
  const W = 1240;
  const H = 1754;
  const M = 76;
  const CW = W - M * 2;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize canvas context for PDF receipt.');
  }

  // Page Background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);

  // Top Maroon-Gold-Maroon Accent Ribbon
  const topGrad = ctx.createLinearGradient(0, 0, W, 0);
  topGrad.addColorStop(0, '#881337');
  topGrad.addColorStop(0.5, '#D97706');
  topGrad.addColorStop(1, '#881337');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, W, 18);

  // Header Masthead: Ved Shaili Logo + Branding & Contact
  let y = 56;
  const logoBoxW = 240;
  const logoBoxH = 152;
  drawRoundedRect(ctx, M, y, logoBoxW, logoBoxH, 16, '#FFFFFF', '#FECDD3', 2);

  if (logoImage) {
    const pad = 12;
    const availW = logoBoxW - pad * 2;
    const availH = logoBoxH - pad * 2;
    const scale = Math.min(availW / logoImage.width, availH / logoImage.height);
    const drawW = logoImage.width * scale;
    const drawH = logoImage.height * scale;
    ctx.drawImage(
      logoImage,
      M + (logoBoxW - drawW) / 2,
      y + (logoBoxH - drawH) / 2,
      drawW,
      drawH
    );
  } else {
    ctx.fillStyle = '#881337';
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('VED SHAILI', M + logoBoxW / 2, y + 72);
    ctx.font = '600 18px "Noto Serif Devanagari", sans-serif';
    ctx.fillText('वेद शैली पब्लिकेशन्स', M + logoBoxW / 2, y + 104);
    ctx.textAlign = 'left';
  }

  const brandX = M + logoBoxW + 32;
  const brandW = CW - logoBoxW - 32;

  ctx.textAlign = 'left';
  ctx.fillStyle = '#881337';
  ctx.font = '800 32px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(PUBLISHER_RECEIPT_BRANDING.name, brandX, y + 32);

  ctx.fillStyle = '#9F1239';
  ctx.font = '700 22px "Noto Serif Devanagari", sans-serif';
  ctx.fillText(PUBLISHER_RECEIPT_BRANDING.hindiName, brandX, y + 66);

  ctx.fillStyle = '#B45309';
  ctx.font = 'italic 600 18px "Playfair Display", Georgia, serif';
  ctx.fillText(PUBLISHER_RECEIPT_BRANDING.tagline, brandX, y + 96);

  ctx.fillStyle = '#475569';
  ctx.font = '400 15px "Plus Jakarta Sans", sans-serif';
  const addrLines = wrapLines(ctx, PUBLISHER_RECEIPT_BRANDING.address, brandW);
  let brandY = drawWrappedLines(ctx, addrLines, brandX, y + 124, 22);

  ctx.fillStyle = '#0F172A';
  ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `Phone: ${PUBLISHER_RECEIPT_BRANDING.phone}   |   Email: ${PUBLISHER_RECEIPT_BRANDING.email}`,
    brandX,
    brandY + 8
  );

  y = Math.max(y + logoBoxH, brandY + 18) + 28;

  // Hairline Divider
  ctx.strokeStyle = '#FECDD3';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(M, y);
  ctx.lineTo(W - M, y);
  ctx.stroke();

  y += 32;

  // Receipt Title + Order ID & Status Strip
  drawRoundedRect(ctx, M, y, CW, 122, 16, '#FCF9F9', '#FDE2E7', 2);

  ctx.fillStyle = '#881337';
  ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('OFFICIAL AUTHOR STORE RECEIPT', M + 28, y + 36);

  ctx.fillStyle = '#0F172A';
  ctx.font = '800 34px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('ORDER RECEIPT', M + 28, y + 76);

  ctx.fillStyle = '#64748B';
  ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Order Date: ${data.orderDate}`, M + 28, y + 104);

  // Right side: Order ID & Payment Status badge
  ctx.textAlign = 'right';
  ctx.fillStyle = '#64748B';
  ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('ORDER ID', W - M - 28, y + 34);

  ctx.fillStyle = '#881337';
  ctx.font = '800 28px monospace';
  ctx.fillText(data.orderId, W - M - 28, y + 66);

  const badgeText = data.paymentStatus.toUpperCase();
  ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
  const badgeTextW = ctx.measureText(badgeText).width;
  const badgeW = badgeTextW + 32;
  const badgeX = W - M - 28 - badgeW;
  const badgeY = y + 78;
  drawRoundedRect(
    ctx,
    badgeX,
    badgeY,
    badgeW,
    30,
    8,
    data.isVerified ? '#ECFDF5' : '#FEF3C7',
    data.isVerified ? '#A7F3D0' : '#FCD34D',
    1.5
  );
  ctx.fillStyle = data.isVerified ? '#047857' : '#92400E';
  ctx.textAlign = 'center';
  ctx.fillText(badgeText, badgeX + badgeW / 2, badgeY + 20);
  ctx.textAlign = 'left';

  y += 150;

  // Two-column Customer Address & Order Info
  const colGap = 24;
  const colW = (CW - colGap) / 2;

  ctx.font = '400 17px "Plus Jakarta Sans", sans-serif';
  const fullAddr = [
    data.addressLine,
    data.landmark ? `Landmark: ${data.landmark}` : '',
    `${data.city}, ${data.state} - PIN: ${data.pincode}`,
  ]
    .filter(Boolean)
    .join('\n');

  const addressParagraphs = fullAddr.split('\n');
  const wrappedAddrLines: string[] = [];
  addressParagraphs.forEach((p) => {
    wrappedAddrLines.push(...wrapLines(ctx, p, colW - 48));
  });

  const leftCardH = Math.max(220, 118 + wrappedAddrLines.length * 25 + 24);
  const rightCardH = leftCardH;

  // Left Card: Customer & Delivery Address
  drawRoundedRect(ctx, M, y, colW, leftCardH, 14, '#FFFFFF', '#E2E8F0', 1.5);
  ctx.fillStyle = '#881337';
  ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('DELIVERY ADDRESS / CUSTOMER DETAILS', M + 24, y + 34);

  ctx.fillStyle = '#0F172A';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(data.customerName, M + 24, y + 68);

  ctx.fillStyle = '#334155';
  ctx.font = '600 16px monospace';
  ctx.fillText(`Phone: ${data.phoneNumber}`, M + 24, y + 96);

  ctx.fillStyle = '#475569';
  ctx.font = '400 16px "Plus Jakarta Sans", sans-serif';
  drawWrappedLines(ctx, wrappedAddrLines, M + 24, y + 128, 25);

  // Right Card: Book & Dispatch Details
  const rightX = M + colW + colGap;
  drawRoundedRect(ctx, rightX, y, colW, rightCardH, 14, '#FFFFFF', '#E2E8F0', 1.5);
  ctx.fillStyle = '#881337';
  ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('BOOK & DISPATCH SUMMARY', rightX + 24, y + 34);

  const infoRows: [string, string][] = [
    ['Author', 'Pratima (प्रतिमा)'],
    ['Book Publisher', data.book.publisher],
    ['ISBN', data.book.isbn],
    ['Language', data.book.languageLabel],
    ['Dispatch Method', 'India Post Speed Post (Navi Mumbai)'],
  ];

  let ry = y + 70;
  infoRows.forEach(([label, val]) => {
    ctx.fillStyle = '#64748B';
    ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${label}:`, rightX + 24, ry);

    ctx.fillStyle = '#0F172A';
    ctx.font = '600 15px "Plus Jakarta Sans", "Noto Serif Devanagari", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(val, rightX + colW - 24, ry);
    ctx.textAlign = 'left';
    ry += 30;
  });

  y += leftCardH + 32;

  // Itemized Pricing Table
  drawRoundedRect(ctx, M, y, CW, 48, 10, '#881337');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('ITEM DESCRIPTION', M + 24, y + 30);
  ctx.textAlign = 'center';
  ctx.fillText('QTY', M + CW - 360, y + 30);
  ctx.textAlign = 'right';
  ctx.fillText('UNIT PRICE', M + CW - 180, y + 30);
  ctx.fillText('AMOUNT', M + CW - 24, y + 30);
  ctx.textAlign = 'left';

  y += 48;

  // Row 1: Primary Book
  const primaryTitleDisplay = data.isCombo ? data.primaryBookTitle : data.bookTitle;
  ctx.font = '700 19px "Plus Jakarta Sans", "Noto Serif Devanagari", sans-serif';
  const titleLines = wrapLines(ctx, primaryTitleDisplay, CW - 430);
  const row1H = Math.max(82, 34 + titleLines.length * 26 + 24);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(M, y, CW, row1H);
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1;
  ctx.strokeRect(M, y, CW, row1H);

  ctx.fillStyle = '#0F172A';
  const afterTitleY = drawWrappedLines(ctx, titleLines, M + 24, y + 32, 26);
  ctx.fillStyle = '#64748B';
  ctx.font = '400 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `${data.book.editionSpec} · ISBN: ${data.book.isbn}`,
    M + 24,
    afterTitleY + 2
  );

  ctx.fillStyle = '#0F172A';
  ctx.font = '600 17px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(String(data.quantity), M + CW - 360, y + 42);
  ctx.textAlign = 'right';
  ctx.fillText(`₹${data.unitPrice}.00`, M + CW - 180, y + 42);
  ctx.font = '700 17px monospace';
  ctx.fillText(`₹${data.bookSubtotal}.00`, M + CW - 24, y + 42);
  ctx.textAlign = 'left';

  y += row1H;

  // Optional Combo Book Row
  if (data.isCombo && data.comboBookTitle) {
    const comboRowH = 74;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(M, y, CW, comboRowH);
    ctx.strokeStyle = '#E2E8F0';
    ctx.strokeRect(M, y, CW, comboRowH);

    ctx.fillStyle = '#0F172A';
    ctx.font = '700 18px "Plus Jakarta Sans", "Noto Serif Devanagari", sans-serif';
    ctx.fillText(`${data.comboBookTitle} (Combo Book)`, M + 24, y + 30);

    ctx.fillStyle = '#64748B';
    ctx.font = '400 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(
      data.comboBook
        ? `${data.comboBook.editionSpec} · ISBN: ${data.comboBook.isbn}`
        : 'Added to Combo Order',
      M + 24,
      y + 54
    );

    ctx.fillStyle = '#0F172A';
    ctx.font = '600 17px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(String(data.comboQuantity), M + CW - 360, y + 42);
    ctx.textAlign = 'right';
    ctx.fillText(`₹${data.comboPrice}.00`, M + CW - 180, y + 42);
    ctx.font = '700 17px monospace';
    ctx.fillText(`₹${data.comboSubtotal}.00`, M + CW - 24, y + 42);
    ctx.textAlign = 'left';

    y += comboRowH;
  }

  // Row 2: Delivery Charges
  const row2H = 66;
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(M, y, CW, row2H);
  ctx.strokeStyle = '#E2E8F0';
  ctx.strokeRect(M, y, CW, row2H);

  ctx.fillStyle = '#0F172A';
  ctx.font = '600 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Delivery & Handling (India Post Speed Post)', M + 24, y + 40);

  ctx.fillStyle = '#475569';
  ctx.font = '600 17px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('1', M + CW - 360, y + 40);
  ctx.textAlign = 'right';
  ctx.fillText(`₹${data.deliveryFee}.00`, M + CW - 180, y + 40);
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 17px monospace';
  ctx.fillText(`₹${data.deliveryFee}.00`, M + CW - 24, y + 40);
  ctx.textAlign = 'left';

  y += row2H + 12;

  // Total Amount Banner
  drawRoundedRect(ctx, M, y, CW, 76, 12, '#FFF1F2', '#FECDD3', 2);
  ctx.fillStyle = '#881337';
  ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('TOTAL PAYABLE AMOUNT', M + 24, y + 46);

  ctx.textAlign = 'right';
  ctx.font = '800 30px monospace';
  ctx.fillText(`₹${data.totalAmount}.00`, M + CW - 24, y + 48);
  ctx.textAlign = 'left';

  y += 108;

  // Payment & Verification Details Box
  const payBoxH = 224;
  drawRoundedRect(ctx, M, y, CW, payBoxH, 14, '#F8FAFC', '#CBD5E1', 1.5);

  ctx.fillStyle = '#881337';
  ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PAYMENT & VERIFICATION DETAILS', M + 24, y + 34);

  const paymentRows: [string, string, string?][] = [
    ['Payment Method', 'UPI / Auto-Amount QR Code'],
    ['Official UPI ID', `${data.upiId}  (${data.payeeName} · ${data.bankName})`],
    ['12-Digit UPI UTR Ref', data.utr, data.hasUtr ? '#0F172A' : '#64748B'],
    [
      'Payment Status',
      data.isVerified
        ? data.paymentStatus
        : 'Pending Verification (Subject to manual UPI statement matching)',
      data.isVerified ? '#047857' : '#B45309',
    ],
  ];

  let py = y + 72;
  paymentRows.forEach(([label, value, color]) => {
    ctx.fillStyle = '#475569';
    ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${label}:`, M + 24, py);

    ctx.fillStyle = color || '#0F172A';
    ctx.font = label === 'Official UPI ID' || label === '12-Digit UPI UTR Ref'
      ? '700 16px monospace'
      : '700 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(value, M + 260, py);
    py += 36;
  });

  // Footer at bottom of A4 page
  const footerY = H - 140;
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(M, footerY);
  ctx.lineTo(W - M, footerY);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#881337';
  ctx.font = '700 18px "Playfair Display", Georgia, serif';
  ctx.fillText(
    'Thank you for ordering from Ved Shaili Publication & Author Pratima!',
    W / 2,
    footerY + 38
  );

  ctx.fillStyle = '#475569';
  ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `WhatsApp Dispatch & Order Support: ${PUBLISHER_RECEIPT_BRANDING.authorSupportPhone}   |   Publisher Email: ${PUBLISHER_RECEIPT_BRANDING.email}`,
    W / 2,
    footerY + 68
  );

  ctx.fillStyle = '#94A3B8';
  ctx.font = '400 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    'This is a computer-generated order receipt recorded on your device. Orders are dispatched via India Post Speed Post after UPI verification.',
    W / 2,
    footerY + 96
  );

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  pdf.addImage(imgData, 'PNG', 0, 0, 210, 297, undefined, 'FAST');
  const safeOrderId = data.orderId.replace(/[^A-Za-z0-9_-]/g, '');
  pdf.save(`Ved-Shaili-Receipt-${safeOrderId || 'Order'}.pdf`);
};
