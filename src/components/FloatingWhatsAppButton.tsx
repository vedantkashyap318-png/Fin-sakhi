import React from 'react';
import { OFFICIAL_GPAY_PHONE } from '../types';

const DEFAULT_WHATSAPP_ORDER_MESSAGE =
  "Namaste! I want to order the book 'Fin सखी' by author pratima k. Please guide me.";

interface FloatingWhatsAppButtonProps {
  message?: string;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({
  message = DEFAULT_WHATSAPP_ORDER_MESSAGE,
}) => {
  const whatsappUrl = `https://wa.me/91${OFFICIAL_GPAY_PHONE}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order Fin सखी on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed right-4 bottom-20 lg:bottom-5 lg:right-5 z-40 w-11 h-11 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] active:bg-[#189f4e] text-white shadow-lg hover:shadow-xl flex items-center justify-center transition-transform duration-150 hover:scale-105 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-5 h-5 fill-current"
        aria-hidden="true"
      >
        <path d="M16.002 3.2C8.943 3.2 3.2 8.943 3.2 16.002c0 2.259.59 4.462 1.71 6.404L3.1 28.9l6.654-1.745a12.74 12.74 0 0 0 6.248 1.635h.005c7.058 0 12.793-5.743 12.793-12.798 0-3.418-1.331-6.631-3.748-9.048A12.712 12.712 0 0 0 16.002 3.2zm0 23.428h-.004a10.59 10.59 0 0 1-5.398-1.477l-.387-.23-3.949 1.036 1.054-3.85-.252-.402a10.585 10.585 0 0 1-1.622-5.64c0-5.853 4.763-10.615 10.62-10.615 2.835 0 5.5 1.105 7.504 3.11a10.547 10.547 0 0 1 3.106 7.508c0 5.855-4.763 10.618-10.672 10.56zm5.822-7.954c-.319-.16-1.889-.932-2.182-1.038-.292-.106-.505-.16-.718.16-.213.319-.824 1.038-1.01 1.251-.186.213-.372.24-.691.08-.319-.16-1.347-.497-2.566-1.584-.949-.846-1.59-1.891-1.776-2.21-.186-.319-.02-.491.14-.65.144-.143.319-.372.479-.558.16-.186.213-.319.319-.532.106-.213.053-.399-.027-.558-.08-.16-.718-1.73-.984-2.369-.259-.622-.523-.538-.718-.548-.186-.009-.399-.011-.612-.011s-.558.08-.851.399c-.292.319-1.117 1.091-1.117 2.661s1.144 3.087 1.304 3.3c.16.213 2.25 3.436 5.451 4.819.761.329 1.356.525 1.819.672.765.243 1.461.209 2.011.127.613-.092 1.889-.772 2.155-1.518.266-.745.266-1.384.186-1.518-.08-.133-.292-.213-.612-.372z" />
      </svg>
    </a>
  );
};
