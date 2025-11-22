import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import { useEffect } from 'react';

export default function CheckoutPage() {
  const { items, clearCart } = useCart();
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  useEffect(() => {
    // Simulate success after entering payment details
    // In real app, integrate with payment provider
  }, []);

  if (items.length === 0) {
    return (
      <div style={{ padding: '32px 0' }}>
        <h2 style={{ marginTop: 0 }}>?? ???? ????? ?????</h2>
        <Link className="btn" href="/">?????? ??????</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px 0' }}>
      <h2 style={{ marginTop: 0 }}>?????</h2>
      <div className="card" style={{ padding: 16 }}>
        <p className="muted">??? ???? ??? ???????.</p>
        <p>???????? ???????: <span className="price">{total.toFixed(2)} ?.?</span></p>
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button
            className="btn"
            onClick={() => {
              clearCart();
              alert('??? ????? ?????? ?????! ????? ??.');
            }}
          >
            ????? ?????
          </button>
          <Link className="btn" href="/cart">?????? ?????</Link>
        </div>
      </div>
    </div>
  );
}

