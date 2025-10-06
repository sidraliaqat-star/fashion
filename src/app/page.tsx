import Link from 'next/link';
import ProductCard from '../components/ProductCard';
import { products } from '../lib/products';

export default function Home() {
  const featured = products.slice(0,3);
  return (
    <>
      <section className="grid gap-8 md:grid-cols-2 items-center">
        <div>
          <h1 className="text-4xl font-bold leading-tight">SidraDesign</h1>
          <p className="mt-4 text-gray-600">Bringing bespoke fashion to life — handcrafted garments and accessories.</p>
          <div className="mt-6">
            <Link href="/products" className="inline-block rounded-lg bg-indigo-600 px-6 py-3 text-white shadow">View Collection</Link>
          </div>
        </div>
        <div className="rounded-lg bg-gradient-to-tr from-indigo-50 to-white p-6 shadow-sm">
          <img src="/hero.jpg" alt="hero" className="w-full h-72 object-cover rounded-lg" />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Featured</h2>
        <div className="mt-6 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </>
  );
}
