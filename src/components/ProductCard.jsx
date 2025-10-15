import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition flex flex-col p-4">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-40 w-full object-cover rounded-md mb-3"
      />
      <h3 className="font-semibold text-lg">{product.title}</h3>
      <p className="text-gray-500 mb-2">${product.price}</p>
      <div className="mt-auto flex gap-2">
        <Link
          to={`/products/${product.id}`}
          state={{ product }}
          className="flex-1 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 text-center"
        >
          View
        </Link>
        <button
          onClick={() => onAdd(product)}
          className="flex-1 bg-yellow-400 py-2 rounded hover:bg-yellow-500"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
