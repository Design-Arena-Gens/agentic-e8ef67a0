import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function HomePage() {
  return (
    <div>
      <section className="hero">
        <h1 className="logo" style={{ fontSize: 28, margin: 0 }}>???? ????????</h1>
        <p className="muted" style={{ marginTop: 6 }}>
          ????? ?????? ?????? ?????? ?? ????? ???? ????.
        </p>
      </section>
      <section style={{ marginTop: 24 }}>
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

