import axios from "axios";
import { useEffect, useState } from "react";
import Loader from "../../components/loader";
import ProductCard from "../../components/productCard";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (loading) {
      axios
        .get(import.meta.env.VITE_BACKEND_URL + "/api/products")
        .then((res) => {
          setProducts(res.data);
          setLoading(false);
        });
    }
  }, [loading]);

  return (
    <div
      className="min-h-screen w-full bg-gradient-to-br from-pink-500 via-purple-600 to-black flex flex-col items-center justify-center p-10"
    >
      {loading ? (
        <Loader />
      ) : (
        <div className="w-full max-w-7xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {products.map((product) => (
            <div
              key={product.productId}
              className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transform transition duration-300"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
