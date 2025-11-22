'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/data/products';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="card">
      <Link href={`/product/${product.slug}`}>
        <img
          src={product.image}
          alt={product.title}
          style={{ width: '100%', height: 220, objectFit: 'cover' }}
        />
      </Link>
      <div style={{ padding: 12 }}>
        <Link href={`/product/${product.slug}`} style={{ fontWeight: 700 }}>
          {product.title}
        </Link>
        <div className="muted" style={{ marginTop: 6, minHeight: 40, fontSize: 14 }}>
          {product.short}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
          <div className="price">{product.price.toFixed(2)} ?.?</div>
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}

export function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();
  return (
    <button
      className="btn"
      onClick={() => addToCart(product)}
      aria-label={`????? ${product.title} ??? ?????`}
    >
      ????? ?????
    </button>
  );
}

