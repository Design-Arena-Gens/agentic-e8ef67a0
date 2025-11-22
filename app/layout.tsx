import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '???? ????????',
  description: '???? ???????? ???? ?????? ????? ?????? ?? ?????? ??? ??????'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <CartProvider>
          <div className="navbar">
            <div className="container">
              <Navbar />
            </div>
          </div>
          <main className="container">{children}</main>
          <footer className="footer">
            <div className="container">
              <Footer />
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}

