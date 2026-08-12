import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Afflatus™ Autonomous Academy of Foreign Languages | Nagpur & Bhandara',
  description:
    'Premier foreign language institute since 2009. Master English, French, German, Japanese, Spanish, and Italian. Aligned with JLPT, Goethe-Zertifikat, DELF, and DELE exams.',
  keywords: [
    'Afflatus Academy',
    'Afflatus Autonomous Academy of Foreign Languages',
    'Foreign language classes Nagpur',
    'Foreign language institute Bhandara',
    'German classes Nagpur',
    'Japanese JLPT coaching Nagpur',
    'French DELF course Nagpur',
    'English spoken course Bhandara',
    'Spanish classes Nagpur',
    'Italian language course',
  ],
  authors: [{ name: 'Afflatus™ Autonomous Academy' }],
  openGraph: {
    title: 'Afflatus™ Autonomous Academy of Foreign Languages',
    description: 'Master Languages. Unlock Global Opportunities. Premier foreign language training in Nagpur & Bhandara.',
    url: 'https://afflatusacademy.org',
    siteName: 'Afflatus Autonomous Academy',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Afflatus™ Autonomous Academy of Foreign Languages',
    description: 'Master Languages. Unlock Global Opportunities. Premier foreign language training in Nagpur & Bhandara.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Afflatus Autonomous Academy of Foreign Languages',
    alternateName: 'AAFL',
    url: 'https://afflatusacademy.org',
    logo: 'https://afflatusacademy.org/logo.svg',
    sameAs: [
      'https://www.facebook.com/Afflatusacademy',
      'https://instagram.com/academyafflatus',
    ],
    foundingDate: '2009',
    description:
      'Leading autonomous academy offering comprehensive foreign language training in English, French, German, Japanese, Spanish, and Italian across Nagpur and Bhandara.',
    address: [
      {
        '@type': 'PostalAddress',
        streetAddress: 'Central Avenue Road',
        addressLocality: 'Nagpur',
        addressRegion: 'Maharashtra',
        postalCode: '440018',
        addressCountry: 'IN',
      },
      {
        '@type': 'PostalAddress',
        streetAddress: 'Main Road, Near Gandhi Chowk',
        addressLocality: 'Bhandara',
        addressRegion: 'Maharashtra',
        postalCode: '441904',
        addressCountry: 'IN',
      },
    ],
    telephone: '+91 93072 36932',
    email: 'afflatusacademy@gmail.com',
  };

  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${cormorant.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-[#FAF8F5] text-[#0C1E36] antialiased selection:bg-[#B89047] selection:text-white">
        {children}
      </body>
    </html>
  );
}
