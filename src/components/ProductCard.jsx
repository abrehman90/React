// ProductCard.jsx
import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  const { name, price, category } = product;

  return (
    <div className="flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div>
        <span className="inline-block bg-indigo-50 text-indigo-700 text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2">
          {category}
        </span>
        <h3 className="text-lg font-bold text-slate-800 leading-snug">{name}</h3>
        <p className="text-xl font-extrabold text-slate-900 mt-2">Rs. {price.toLocaleString()}</p>
      </div>

      <button
        onClick={() => onAddToCart(product)}
        className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-150 active:scale-95"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;