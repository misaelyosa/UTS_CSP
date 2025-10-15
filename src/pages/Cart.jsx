import React from "react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { state, dispatch } = useCart();
  const total = state.items.reduce((s, i) => s + i.price * i.qty, 0);

  if (state.items.length === 0)
    return <p className="text-center text-gray-600 mt-10">Keranjang kosong 🛒</p>;

  return (
    <section className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Keranjang Belanja</h1>
      <div className="space-y-4">
        {state.items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white p-4 rounded shadow"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-16 h-16 object-cover rounded"
              />
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-gray-600 text-sm">
                  {item.qty} × ${item.price}
                </p>
              </div>
            </div>
            <button
              onClick={() => dispatch({ type: "REMOVE_ITEM", payload: item.id })}
              className="text-red-500 hover:text-red-700 font-semibold"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-6 items-center">
        <p className="text-xl font-semibold">
          Total: <span className="text-green-600">${total.toFixed(2)}</span>
        </p>
        <button
          onClick={() => dispatch({ type: "CLEAR_CART" })}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Kosongkan Keranjang
        </button>
      </div>
    </section>
  );
}
