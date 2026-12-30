import { useState } from 'react';
import { Check, Copy, MessageCircle, X } from 'lucide-react';
import { useShowroom } from '../context/ShowroomContext';
import type { PageRoute } from '../types';

interface WhatsAppWidgetProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function formatWhatsAppUrl(rawNumber: string, message: string): string | null {
  const digits = rawNumber.replace(/[^0-9]/g, '');
  if (digits.length < 10) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppWidget({ onNavigate }: WhatsAppWidgetProps) {
  const { siteSettings } = useShowroom();
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const prefilledMessage =
    'Hello REFLECTION Kanpur, I would like to book a consultation for a bespoke modular kitchen / wardrobe.';
  const whatsappUrl = formatWhatsAppUrl(siteSettings.whatsappNumber, prefilledMessage);

  const handleClick = () => {
    if (whatsappUrl) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setModalOpen(true);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(prefilledMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label="WhatsApp REFLECTION Showroom"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 bg-[#20211F] text-[#F5F2EC] border border-[#B89B68]/60 shadow-lg hover:bg-[#B89B68] hover:text-[#20211F] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89B68]"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline text-xs uppercase tracking-[0.14em] font-medium whitespace-nowrap">
          WhatsApp Us
        </span>
      </button>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#20211F]/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="WhatsApp Showroom Configuration Notice"
        >
          <div className="bg-[#F5F2EC] text-[#20211F] border border-[#DCD3C5] max-w-md w-full p-7 relative">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close dialog"
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center text-[#20211F]/70 hover:text-[#20211F]"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-xs uppercase tracking-[0.18em] text-[#B89B68] mb-2">
              Direct WhatsApp Enquiry
            </p>
            <h3 className="font-serif text-2xl mb-3">Showroom WhatsApp Setup</h3>
            <p className="text-sm text-[#20211F]/75 leading-relaxed mb-5">
              Our showroom WhatsApp number has not been entered in the administrator console yet.
              You can book your consultation immediately using our enquiry form below, or copy your
              message for later.
            </p>

            <div className="bg-white border border-[#DCD3C5] p-3.5 text-xs text-[#20211F]/80 mb-5 leading-relaxed">
              “{prefilledMessage}”
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  onNavigate('/contact-us', 'enquiry-form');
                }}
                className="flex-1 py-3 px-4 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#B89B68] hover:text-[#20211F] transition-colors"
              >
                Book Consultation Form
              </button>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="py-3 px-4 border border-[#20211F]/30 text-xs uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 hover:border-[#20211F] transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy Note'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
