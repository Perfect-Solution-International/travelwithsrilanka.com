import './globals.css';
import { Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import WhatsAppButton from '@/components/WhatsAppButton';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata = {
  title: 'Travel with Sri Lanka | by Hobby & Tours | Luxury Expeditions',
  description: 'Experience Ceylon with Travel with Sri Lanka by Hobby & Tours. Curated private tours, misty tea trails, luxury wildlife safaris, and secluded coastal retreats in breathtaking liquid glass elegance.',
  keywords: 'Travel with Sri Lanka, Hobby & Tours, Sri Lanka tours, luxury travel, private driver Sri Lanka, Ella, Sigiriya, Yala safari',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" className={`${outfit.variable} ${jakarta.variable}`}>
      <head>
        <link rel="icon" href="/api/logo" type="image/png" />
      </head>
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
