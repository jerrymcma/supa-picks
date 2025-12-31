import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Supa Picks - AI-Powered Sports Game Predictions',
  description: 'Get winning sports predictions with 90%+ accuracy using cutting-edge AI technology. MLB, NBA, NFL, PGA, NASCAR, and more.',
  keywords: 'sports picks, game predictions, AI predictions, MLB picks, NBA picks, NFL picks, sports analytics',
  authors: [{ name: 'Supa Picks' }],
  openGraph: {
    title: 'Supa Picks - AI-Powered Sports Game Predictions',
    description: 'Get winning sports predictions with 90%+ accuracy using cutting-edge AI technology.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Supa Picks - AI-Powered Sports Game Predictions',
    description: 'Get winning sports predictions with 90%+ accuracy using cutting-edge AI technology.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#fff',
              color: '#374151',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            },
            success: {
              iconTheme: {
                primary: '#22c55e',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </body>
    </html>
  );
}
