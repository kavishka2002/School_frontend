import { BiCart } from "react-icons/bi";
import { Link, useLocation } from "react-router-dom";
import { FaSpa } from "react-icons/fa"; // Cosmetic/beauty icon

export default function Header() {
  const location = useLocation();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Products" },
    { to: "/reviews", label: "Reviews" },
    { to: "/about-us", label: "About Us" },
    { to: "/contact-us", label: "Contact Us" },
  ];

  return (
    <header className="h-[90px] bg-gradient-to-r from-pink-500 via-purple-500 to-pink-400 shadow-lg flex items-center justify-between px-12 rounded-b-3xl">
      
      {/* Brand Logo + Name */}
      <Link to="/" className="flex items-center space-x-2">
        <FaSpa className="text-white text-4xl drop-shadow-lg" />
        <span className="text-2xl font-bold tracking-wide text-white font-serif">
          GlowBeauty
        </span>
      </Link>

      {/* Navigation Links */}
      <nav className="flex space-x-6">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`relative text-lg font-medium transition duration-300 ${
              location.pathname === link.to
                ? "text-white after:w-full"
                : "text-white/80 hover:text-white"
            } after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:bg-white after:transition-all after:duration-300 after:w-0 hover:after:w-full`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Cart Icon */}
      <Link
        to="/cart"
        className="relative flex items-center justify-center p-2 rounded-full bg-white/30 hover:bg-white/40 transition"
      >
        <BiCart className="text-white text-3xl" />
        <span className="absolute -top-1 -right-1 bg-pink-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
          2
        </span>
      </Link>
    </header>
  );
}
