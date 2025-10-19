import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function ImageSlider({ images }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const prevImage = () => {
    setActiveImageIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setActiveImageIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="w-[400px] h-[500px] flex flex-col items-center gap-3">
      {/* Main Image Container */}
      <div className="relative w-full h-[400px] rounded-xl overflow-hidden shadow-lg group">
        <img
          src={images[activeImageIndex]}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          alt="product"
        />

        {/* Navigation Arrows */}
        <button
          onClick={prevImage}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 p-2 rounded-full shadow-md transition"
        >
          <FaChevronLeft />
        </button>
        <button
          onClick={nextImage}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 p-2 rounded-full shadow-md transition"
        >
          <FaChevronRight />
        </button>

        {/* Dot Indicators */}
        <div className="absolute bottom-3 w-full flex justify-center gap-2">
          {images.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full cursor-pointer transition ${
                activeImageIndex === index
                  ? "bg-pink-600 scale-110"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
              onClick={() => setActiveImageIndex(index)}
            />
          ))}
        </div>
      </div>

      {/* Thumbnail Row */}
      <div className="w-full h-[90px] flex flex-row items-center justify-center gap-3 overflow-x-auto scrollbar-hide">
        {images.map((image, index) => (
          <img
            src={image}
            key={index}
            alt="thumbnail"
            className={`w-[80px] h-[80px] object-cover rounded-lg cursor-pointer border-2 transition ${
              activeImageIndex === index
                ? "border-pink-600 scale-105"
                : "border-gray-200 hover:border-pink-400"
            }`}
            onClick={() => setActiveImageIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}
