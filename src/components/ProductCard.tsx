'use client';
import Link from 'next/link';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <Link href={`/products/${product.id}`} className="block">
        <div className="h-44 bg-gray-100 flex items-center justify-center">
          {product.image ? <img src={product.image} alt={product.title} className="object-contain h-full" /> : <div className="text-gray-400">No image</div>}
        </div>
      </Link>

      <div className="p-4">
        <h3 className="font-medium">{product.title}</h3>
        <p className="mt-2 font-semibold">${product.price.toFixed(2)}</p>
        <div className="mt-4 flex items-center justify-between">
          <Link href={`/products/${product.id}`} className="text-sm text-indigo-600">View</Link>
          <button onClick={() => addToCart(product)} className="rounded-lg bg-indigo-600 text-white px-3 py-1 text-sm">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
