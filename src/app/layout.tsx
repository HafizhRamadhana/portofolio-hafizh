import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://hafizh-ramadhana.vercel.app'),
  title: 'Hafizh Ramadhana — Rekayasa Jaringan, IoT & Aplikasi',
  description:
    'Portofolio editorial Hafizh Ramadhana (S.Tr.Kom., IPK 3,76 Cum Laude). Fokus Jaringan, IoT, dan Pengembangan Aplikasi.',
  authors: [{ name: 'Hafizh Ramadhana' }],
  openGraph: {
    title: 'Hafizh Ramadhana — Network, IoT & Applications',
    description: 'Sarjana Terapan Teknologi Rekayasa Komputer Jaringan (Cum Laude).',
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
