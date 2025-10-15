import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const location = useLocation();
  const [product, setProduct] = useState(location.state?.product || null);
  const [loading, setLoading] = useState(!product);
  const { dispatch } = useCart();

  useEffect(() => {
    if (!product) {
      axios.get(`https://dummyjson.com/products/${id}`).then((res) => {
        setProduct(res.data);
        setLoading(false);
      });
    }
  }, [id, product]);

  const addToCart = () => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
      },
    });
  };

  if (loading)
    return <div className="flex justify-center items-center h-64">Loading...</div>;

  return (
    <section className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full max-h-96 object-cover rounded-lg mb-4"
      />
      <p className="text-gray-700 mb-4">{product.description}</p>
      <p className="text-xl font-semibold mb-6">${product.price}</p>
      <button
        onClick={addToCart}
        className="bg-yellow-400 px-6 py-2 rounded font-semibold hover:bg-yellow-500"
      >
        Add to Cart
      </button>
    </section>
  );
}
