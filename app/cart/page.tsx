import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import { useMemo } from 'react';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart } = useCart();
  const total = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items]
  );

  if (items.length === 0) {
    return (
      <div style={{ padding: '32px 0' }}>
        <h2 style={{ marginTop: 0 }}>????? ?????</h2>
        <p className="muted">??? ??? ???????? ???????? ??? ?????.</p>
        <div style={{ marginTop: 16 }}>
          <Link className="btn" href="/">?????? ??????</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px 0' }}>
      <h2 style={{ marginTop: 0 }}>??? ?????????</h2>
      <div className="card" style={{ padding: 16 }}>
        {items.map((item) => (
          <div key={item.slug} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #1f2937' }}>
            <div>
              <div style={{ fontWeight: 700 }}>{item.title}</div>
              <div className="muted" style={{ fontSize: 14 }}>{item.price.toFixed(2)} ?.?</div>
            </div>
            <div className="qty">
              <button className="btn" onClick={() => updateQuantity(item.slug, Math.max(1, item.quantity - 1))}>?</button>
              <span>{item.quantity}</span>
              <button className="btn" onClick={() => updateQuantity(item.slug, item.quantity + 1)}>+</button>
              <button className="btn" onClick={() => removeFromCart(item.slug)}>???</button>
            </div>
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
          <div className="price">????????: {total.toFixed(2)} ?.?</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn" onClick={clearCart}>????? ?????</button>
            <Link className="btn" href="/checkout">???????? ??? ?????</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

