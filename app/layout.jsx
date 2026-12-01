import { Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import WhatsAppButton from '@/components/WhatsAppButton';

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
  preload: true,
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-plus-jakarta',
  preload: true,
});

export const metadata = {
  title: 'Travel with Sri Lanka | by Hobby & Tours | Luxury Expeditions',
  description: 'Experience Ceylon with Travel with Sri Lanka by Hobby & Tours. Curated private tours, misty tea trails, luxury wildlife safaris, and secluded coastal retreats in breathtaking liquid glass elegance.',
  keywords: 'Travel with Sri Lanka, Hobby & Tours, Sri Lanka tours, luxury travel, private driver Sri Lanka, Ella, Sigiriya, Yala safari',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" className={`${outfit.variable} ${plusJakartaSans.variable}`}>
      <head>
        <link rel="icon" href="/logo-optimized.png" type="image/png" />
        <link rel="preload" as="image" href="/images/hero-bg-mobile.webp" media="(max-width: 768px)" type="image/webp" fetchPriority="high" />
        <link rel="preload" as="image" href="/images/hero-bg-desktop.webp" media="(min-width: 769px)" type="image/webp" fetchPriority="high" />
      </head>
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
