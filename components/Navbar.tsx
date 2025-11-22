'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const { items } = useCart();
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
      <Link href="/" className="logo" style={{ fontSize: 20 }}>??????</Link>
      <nav style={{ display: 'flex', gap: 16 }}>
        <Link href="/" className="muted">????????</Link>
        <Link href="/cart" className="btn">????? ({count})</Link>
      </nav>
    </div>
  );
}

