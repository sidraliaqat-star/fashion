import { notFound } from 'next/navigation';
import { getProductById } from '../../../lib/products';
import Button from '../../../components/Button';
import { useCart } from '../../../context/CartContext';

interface Props { params: { id: string } }

export default function ProductPage({ params }: Props) {
  const product = getProductById(params.id);
  if (!product) return notFound();
  const { addToCart } = useCart();

  return (
    <div className="grid gap-8 md:grid-cols-2 items-start">
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <img src={product.image ?? '/products/dress.jpg'} alt={product.title} className="w-full h-96 object-contain" />
      </div>
      <div>
        <h1 className="text-3xl font-bold">{product.title}</h1>
        <p className="mt-4 text-2xl font-semibold">${product.price.toFixed(2)}</p>
        <p className="mt-6 text-gray-600">{product.description}</p>
        <div className="mt-8">
          <Button onClick={() => addToCart(product)}>Add to Cart</Button>
        </div>
      </div>
    </div>
  );
}
