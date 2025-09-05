const ProductCard = ({ product }) => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-xl"
      />
      <h3 className="text-lg font-medium mt-2">{product.name}</h3>
      <p className="text-gray-600">{product.price}</p>
      <a
        href={product.link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-600"
      >
        WhatsApp ilə sifariş et
      </a>
    </div>
  );
};

export default ProductCard;
