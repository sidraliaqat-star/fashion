'use client';
import { useCart } from '../../context/CartContext';

export default function CartPage() {
  const { items, updateQty, removeItem, total, clear } = useCart();

  if (items.length === 0) return <div><h1 className="text-2xl font-bold">Your cart is empty</h1></div>;

  return (
    <div>
      <h1 className="text-2xl font-bold">Cart</h1>
      <div className="mt-6 space-y-4">
        {items.map(i => (
          <div key={i.product.id} className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm">
            <img src={i.product.image} alt={i.product.title} className="w-20 h-20 object-contain" />
            <div className="flex-1">
              <div className="font-medium">{i.product.title}</div>
              <div className="text-sm text-gray-600">${i.product.price.toFixed(2)}</div>
            </div>
            <div className="flex items-center gap-2">
              <input type="number" value={i.quantity} min={1} onChange={(e) => updateQty(i.product.id, Number(e.target.value))} className="w-20 rounded-md border px-2 py-1" />
              <button onClick={() => removeItem(i.product.id)} className="text-sm text-red-600">Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between bg-white p-4 rounded-lg shadow-sm">
        <div>
          <div className="text-sm text-gray-600">Total</div>
          <div className="text-xl font-semibold">${total.toFixed(2)}</div>
        </div>
        <div className="flex gap-3">
          <button onClick={() => clear()} className="px-4 py-2 rounded-lg border">Clear</button>
          <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white">Checkout</button>
        </div>
      </div>
    </div>
  );
}
