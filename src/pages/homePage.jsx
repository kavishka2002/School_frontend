import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section
      className="relative h-screen flex items-center justify-center text-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 text-white px-6 max-w-3xl">
        {/* Company Name */}
        <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">
          GlowBeauty
        </h1>

        {/* Tagline */}
        <p className="text-lg md:text-xl mb-8 drop-shadow-md">
          Redefining beauty with elegance and care ✨
        </p>

        {/* Shop Now Button */}
        <Link
          to="/products"
          className="inline-block bg-gradient-to-r from-pink-500 to-purple-500 text-white text-lg font-semibold px-8 py-3 rounded-full shadow-lg transform hover:scale-105 hover:shadow-2xl transition duration-300"
        >
          🛍️ Shop Now
        </Link>

        {/* Contact Details */}
        <div className="mt-10 space-y-3 text-left bg-white/20 backdrop-blur-md rounded-2xl p-6 shadow-lg">
          <div className="flex items-center space-x-3">
            <FaPhoneAlt className="text-pink-300" />
            <span className="text-sm md:text-base">+94 71 234 5678</span>
          </div>
          <div className="flex items-center space-x-3">
            <FaEnvelope className="text-pink-300" />
            <span className="text-sm md:text-base">info@glowbeauty.com</span>
          </div>
          <div className="flex items-center space-x-3">
            <FaMapMarkerAlt className="text-pink-300" />
            <span className="text-sm md:text-base">
              123 Glow Street, Colombo, Sri Lanka
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
