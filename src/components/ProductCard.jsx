import React from "react";

const ProductCard = ({ product }) => {
  if (!product) return null;

  const phone = product.phone;
  const message = `Salam! ${product.name} almaq istəyirəm. Qiymət: ${product.price} AZN.`;
  const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <div className="rounded-3xl shadow-lg overflow-hidden group hover:shadow-2xl transition-shadow duration-300 flex flex-col">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden rounded-t-3xl">
        <img
          src={product.image_url || "https://via.placeholder.com/300"}
          alt={product.name || "Product"}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            console.warn("Şəkil yüklənmədi:", product.image_url);
            e.target.src = "https://via.placeholder.com/300";
          }}
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
      </div>

      {/* Info */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-2 mb-2">{product.name}</h3>
        {product.description && (
          <p className="text-gray-500 text-sm line-clamp-3 mb-3">{product.description}</p>
        )}
        <span className="text-lg font-bold mb-3">{product.price ? `${product.price} AZN` : "Qiymət yoxdur"}</span>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-2xl text-sm font-semibold transition-colors duration-200 text-center"
        >
          WhatsApp ilə Al
        </a>
      </div>
    </div>
  );
};

export default ProductCard;
