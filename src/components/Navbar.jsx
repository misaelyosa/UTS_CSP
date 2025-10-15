import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { state } = useCart();
  const totalQty = state.items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center shadow">
      <div className="flex items-center gap-6">
        <Link to="/" className="font-semibold hover:text-yellow-200 transition">
          Home
        </Link>
        <Link to="/products" className="font-semibold hover:text-yellow-200 transition">
          Products
        </Link>
      </div>
      <Link to="/cart" className="relative">
        <span className="font-semibold hover:text-yellow-200 transition">Cart</span>
        {totalQty > 0 && (
          <span className="absolute -top-2 -right-3 bg-yellow-400 text-black text-xs font-bold px-1.5 py-0.5 rounded-full">
            {totalQty}
          </span>
        )}
      </Link>
    </nav>
  );
}
