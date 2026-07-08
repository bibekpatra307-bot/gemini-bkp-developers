import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
});

export const metadata: Metadata = {
  title: {
    default: 'BKP Developers | Innovate. Develop. Deliver.',
    template: '%s | BKP Developers'
  },
  description: 'BKP Developers is a leading software company providing premium website development, mobile apps, UI/UX design, AI solutions, and digital marketing.',
  keywords: ['Software Company', 'Website Development', 'Mobile App Development', 'UI/UX Design', 'AI Solutions', 'BKP Developers', 'Surat', 'India'],
  authors: [{ name: 'BKP Developers' }],
  creator: 'BKP Developers',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bkpdevelopers.com',
    title: 'BKP Developers | Innovate. Develop. Deliver.',
    description: 'Leading digital transformation partner delivering innovative digital solutions.',
    siteName: 'BKP Developers',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BKP Developers | Innovate. Develop. Deliver.',
    description: 'Leading digital transformation partner delivering innovative digital solutions.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#020617] text-white selection:bg-blue-500/30 flex flex-col min-h-screen overflow-x-hidden">
        <Navbar />
        <main className="flex-grow pt-24">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
