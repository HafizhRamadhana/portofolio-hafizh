import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://portofolio-hafizh-pied.vercel.app'),
  title: 'Hafizh Ramadhana — Jaringan, IoT & Pengembangan Aplikasi',
  description:
    'Portofolio Hafizh Ramadhana (S.Tr.Kom., IPK 3,76 Cum Laude). Lulusan Teknologi Rekayasa Komputer Jaringan dengan fokus Jaringan, IoT, dan Pengembangan Aplikasi.',
  authors: [{ name: 'Hafizh Ramadhana' }],
  openGraph: {
    url: 'https://portofolio-hafizh-pied.vercel.app',
    siteName: 'Portofolio Hafizh Ramadhana',
    type: 'website',
    title: 'Hafizh Ramadhana — Jaringan, IoT & Pengembangan Aplikasi',
    description: 'Sarjana Terapan Teknologi Rekayasa Komputer Jaringan (IPK 3,76 Cum Laude).',
    images: ['/foto-hafizh.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-[#F4F1EA] text-[#111111] antialiased min-h-screen selection:bg-[#FF4D00] selection:text-white">
        {children}
      </body>
    </html>
  );
}
