import ProductCard from '../../components/ProductCard';
import { products } from '../../lib/products';

export default function ProductsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Collection</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
