// App.jsx
import React, { useState } from 'react';
import ProductCard from './components/ProductCard';
import CheckoutForm from './components/CheckoutForm';

const INITIAL_PRODUCTS = [
  { id: 1, name: 'Wireless Headphones', price: 3500, category: 'Audio' },
  { id: 2, name: 'Smart Fitness Watch', price: 5000, category: 'Wearables' },
  { id: 3, name: 'Mechanical Keyboard', price: 4200, category: 'Accessories' },
  { id: 4, name: 'Ergonomic Gaming Mouse', price: 2100, category: 'Accessories' }
];

export default function App() {
  const [products] = useState(INITIAL_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Cart operations
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => (item.id === productId ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleOrderSubmit = (customerDetails) => {
    console.log('Order:', { customer: customerDetails, items: cart, total: totalAmount });
    setOrderPlaced(true);
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 p-6 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-8 border-b border-slate-300 pb-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">PeakSolution PK</h1>
          <span className="bg-indigo-600 text-white text-sm font-semibold px-3 py-1 rounded-full">
            Cart ({totalItems})
          </span>
        </header>

        {/* Success Alert */}
        {orderPlaced && (
          <div className="mb-6 p-4 bg-emerald-100 border border-emerald-300 text-emerald-800 rounded-xl flex items-center justify-between">
            <p className="font-medium">Shukriya! Aapka order successfully place ho gaya hai.</p>
            <button onClick={() => setOrderPlaced(false)} className="text-emerald-900 font-bold ml-4">✕</button>
          </div>
        )}

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Products List (Left: 2 Columns) */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-bold text-slate-800">Available Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
              ))}
            </div>
          </div>

          {/* Cart & Checkout (Right: 1 Column) */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-fit">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Your Cart</h2>

            {cart.length === 0 ? (
              <p className="text-slate-500 text-sm py-8 text-center border border-dashed border-slate-200 rounded-lg">
                Aapka cart khali hai.
              </p>
            ) : (
              <div className="space-y-4">
                <ul className="divide-y divide-slate-100">
                  {cart.map((item) => (
                    <li key={item.id} className="py-3 flex justify-between items-center">
                      <div>
                        <p className="font-medium text-slate-900 text-sm">{item.name}</p>
                        <p className="text-xs text-slate-500">
                          Rs. {item.price.toLocaleString()} × {item.quantity}
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleUpdateQuantity(item.id, -1)}
                          className="w-7 h-7 flex items-center justify-center rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                        >
                          -
                        </button>
                        <span className="text-sm font-semibold w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => handleUpdateQuantity(item.id, 1)}
                          className="w-7 h-7 flex items-center justify-center rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                        >
                          +
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Subtotal */}
                <div className="pt-4 border-t border-slate-200 flex justify-between items-center">
                  <span className="font-medium text-slate-600">Total Bill:</span>
                  <span className="text-xl font-extrabold text-slate-900">
                    Rs. {totalAmount.toLocaleString()}
                  </span>
                </div>

                {/* Checkout Form Component */}
                <CheckoutForm totalAmount={totalAmount} onOrderSubmit={handleOrderSubmit} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}