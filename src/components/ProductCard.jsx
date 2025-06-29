import React from "react";
import { FaStar } from "react-icons/fa";

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg border border-gray-200 overflow-hidden transition-all duration-300">
      <img
        src={product.image}
        alt={product.name}
        className="w-100 h-48 object-cover"
      />
      <div className="p-4 flex flex-col justify-between h-56">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-1">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 mb-2">{product.description}</p>
          <div className="flex items-center text-yellow-500 text-sm mb-3">
            {Array(Math.floor(product.rating))
              .fill()
              .map((_, i) => (
                <FaStar key={i} />
              ))}
            <span className="ml-1 text-gray-600 text-sm">
              ({product.rating})
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-orange-600">
            ${product.price}
          </span>
          <button className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transition duration-300 focus:outline-none focus:ring-2 focus:ring-red-300 dark:focus:ring-red-800">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
