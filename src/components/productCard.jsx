import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { BiCartAlt } from "react-icons/bi";

export default function ProductCard({ product }) {
  return (
    <div className="group relative w-[300px] h-[420px] flex flex-col shrink-0 shadow-lg rounded-2xl overflow-hidden bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      
      {/* Product Image */}
      <Link to={"/overview/" + product.productId} className="relative">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-[260px] object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Discount Badge */}
        {product.labelledPrice > product.price && (
          <span className="absolute top-3 left-3 bg-pink-600 text-white text-xs font-bold px-2 py-1 rounded-lg shadow">
            Sale
          </span>
        )}
      </Link>

      {/* Product Info */}
      <div className="flex flex-col justify-between flex-1 p-4">
        <div>
          <h1 className="text-lg font-bold text-gray-800 line-clamp-1">
            {product.name}
          </h1>
          <span className="text-gray-500 text-sm">{product.category}</span>

          {/* Ratings (demo static for now) */}
          <div className="flex mt-1 text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} size={14} />
            ))}
          </div>
        </div>

        {/* Price Section */}
        <div className="mt-2">
          {product.labelledPrice > product.price ? (
            <p className="text-gray-700">
              <span className="line-through mr-2 text-gray-400">
                {product.labelledPrice.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
              <span className="text-pink-600 font-bold text-lg">
                {product.price.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </p>
          ) : (
            <span className="text-pink-600 font-bold text-lg">
              {product.price.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          )}
        </div>
      </div>

      {/* Add to Cart Button */}
      <button className="absolute bottom-4 right-4 bg-pink-500 hover:bg-pink-600 text-white p-3 rounded-full shadow-md transition">
        <BiCartAlt size={22} />
      </button>
    </div>
  );
}
