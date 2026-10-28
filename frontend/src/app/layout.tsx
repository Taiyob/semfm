import type { Metadata } from 'next';
import { Geist, Geist_Mono, Montserrat } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Providers } from '@/lib/store/Providers';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin'],
});


export const metadata: Metadata = {
  title: 'Hofman Horizon | Premium European Real Estate Data',
  description: 'Access transparent real estate data for investment decisions. High-fidelity yield analysis, regional metrics, and verified listings across Europe.',
  keywords: ['Hofman Horizon', 'European Real Estate Data', 'Investment Analytics', 'Property Yield Calculator', 'Market Portals'],
  icons: {
    icon: '/favicon.ico',
  },
};


import { LayoutWrapper } from '@/components/LayoutWrapper';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary/30">
        <Providers>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </Providers>
      </body>
    </html>
  );
}
