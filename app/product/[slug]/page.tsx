import { products } from '@/data/products';
import { notFound } from 'next/navigation';
import { AddToCartButton } from '@/components/ProductCard';

type Props = {
  params: { slug: string };
};

export default function ProductPage({ params }: Props) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return notFound();

  return (
    <div style={{ padding: '24px 0' }}>
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <img
            src={product.image}
            alt={product.title}
            style={{ width: 360, maxWidth: '100%', borderRadius: 12, border: '1px solid #1f2937' }}
          />
          <div style={{ flex: 1, minWidth: 260 }}>
            <h2 style={{ marginTop: 0 }}>{product.title}</h2>
            <div className="price" style={{ fontSize: 22 }}>{product.price.toFixed(2)} ?.?</div>
            <p className="muted" style={{ marginTop: 8 }}>{product.description}</p>
            <div style={{ marginTop: 16 }}>
              <AddToCartButton product={product} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

