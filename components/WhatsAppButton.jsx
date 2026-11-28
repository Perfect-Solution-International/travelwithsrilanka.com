'use client';

import { usePathname } from 'next/navigation';

const WHATSAPP_URL = 'https://wa.me/94702000606';

export default function WhatsAppButton() {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp-btn"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
    >
      <span className="floating-whatsapp-tooltip" aria-hidden="true">
        Chat on WhatsApp
      </span>
      <span className="floating-whatsapp-pulse" aria-hidden="true" />
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="floating-whatsapp-icon"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.07c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.26.62.88 2.15.96 2.31.08.16.13.34.03.54-.1.2-.15.33-.3.51-.15.18-.32.4-.46.54-.15.15-.31.31-.13.62.18.31.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.49 1.53.31.15.49.13.67-.08.18-.2.78-.91.99-1.22.21-.31.42-.26.7-.15.28.11 1.8.85 2.11 1 .31.15.52.23.6.36.08.13.08.75-.16 1.43z" />
      </svg>
    </a>
  );
}
