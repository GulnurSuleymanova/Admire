import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "../components/ProductCard";

const SHEET_JSON_URL =
  "https://docs.google.com/spreadsheets/d/1jFr3EbP_5Em8BqzlstenL8UiwTZ1eMv4kc31ahkev3o/gviz/tq?tqx=out:json";

const Shop = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const heroCategories = [
    { id: 1, name: "Bileziklər", image: "https://adena.wpbingosite.com/wp-content/uploads/2024/04/cate-2.jpg" },
    { id: 2, name: "Sırğalar", image: "https://adena.wpbingosite.com/wp-content/uploads/2024/04/cate-5.jpg" },
    { id: 3, name: "Qızıl Zinət Əşyaları", image: "https://adena.wpbingosite.com/wp-content/uploads/2024/04/cate-4.jpg" },
    { id: 4, name: "Boyunbağılar", image: "https://adena.wpbingosite.com/wp-content/uploads/2024/04/cate-6.jpg" },
    { id: 5, name: "Kolye Ucları", image: "https://adena.wpbingosite.com/wp-content/uploads/2024/04/cate-7.jpg" },
    { id: 6, name: "Platin Zinət Əşyaları", image: "https://adena.wpbingosite.com/wp-content/uploads/2024/04/cate-3.jpg" },
    { id: 7, name: "Üzüklər", image: "https://adena.wpbingosite.com/wp-content/uploads/2024/04/cate.png.jpg" },
  ];

  useEffect(() => {
    setLoading(true);
    fetch(SHEET_JSON_URL)
      .then((res) => res.text())
      .then((text) => {
        const jsonText = text.match(
          /google\.visualization\.Query\.setResponse\((.*)\)/s
        )[1];
        const json = JSON.parse(jsonText);

        const rows = json.table.rows
          .map((r) => ({
            id: r.c[0]?.v,
            name: r.c[1]?.v,
            price: r.c[2]?.v,
            category: r.c[3]?.v,
            image_url: r.c[4]?.v,
            phone: r.c[5]?.v,
          }))
          .filter((p) => p.id && p.name);

        setProducts(rows);
        setFilteredProducts(rows);

        // Unikal kategoriyalar
        const uniqueCategories = [
          ...new Set(rows.map((p) => p.category).filter(Boolean)),
        ];
        setCategories(uniqueCategories);

        setLoading(false);
      })
      .catch((err) => {
        console.error("Sheet JSON fetch error:", err);
        setError("Məhsullar yüklənmədi. Sheet linkini yoxlayın.");
        setLoading(false);
      });
  }, []);

  const handleFilter = (category) => {
    setActiveCategory(category);
    if (category === "all") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((p) => p.category === category));
    }
  };

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % heroCategories.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + heroCategories.length) % heroCategories.length);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero + Slider */}
      <div
        className="relative bg-cover bg-center bg-no-repeat py-20 px-4"
        style={{
          backgroundImage:
            "url('https://adena.wpbingosite.com/wp-content/uploads/2024/04/bg-breadcrumb.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold mt-2 mb-8 text-center text-white">
            Shop
          </h1>
          <div className="relative">
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 text-white transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 text-white transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="overflow-hidden mx-12">
              <div
                className="flex transition-transform duration-500 ease-in-out gap-6"
                style={{
                  transform: `translateX(-${
                    currentSlide * (100 / heroCategories.length)
                  }%)`,
                  width: `${(heroCategories.length * 100) / 4}%`,
                }}
              >
                {heroCategories.map((category, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 group cursor-pointer"
                    style={{ width: `${100 / heroCategories.length}%` }}
                  >
                    <div className="block">
                      <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg group-hover:shadow-2xl transition-all duration-500">
                        <div className="aspect-square relative">
                          <img
                            src={category.image}
                            alt={category.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            loading="lazy"
                          />
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h2 className="text-white font-semibold text-lg text-center drop-shadow-lg">
                            {category.name}
                          </h2>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content (Filter + Products) */}
      <div className="max-w-6xl mx-auto py-16 px-6 flex gap-8">
        {/* Sol filter paneli */}
        <aside className="w-64 bg-white shadow-md p-6 hidden md:block">
          <h2 className="text-xl font-bold mb-4">Kategoriyalar</h2>
          <ul className="space-y-2">
            <li>
              <button
                onClick={() => handleFilter("all")}
                className={`w-full text-left px-3 py-2 rounded-md ${
                  activeCategory === "all"
                    ? "bg-yellow-600 text-white"
                    : "hover:bg-gray-100"
                }`}
              >
                Hamısı
              </button>
            </li>
            {categories.map((cat, index) => (
              <li key={index}>
                <button
                  onClick={() => handleFilter(cat)}
                  className={`w-full text-left px-3 py-2 rounded-md capitalize ${
                    activeCategory === cat
                      ? "bg-yellow-600 text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Məhsullar */}
        <main className="flex-1">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-600"></div>
              <span className="ml-3 text-gray-600">Məhsullar yüklənir...</span>
            </div>
          ) : error ? (
            <p className="text-red-500 text-center py-6">{error}</p>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Heç bir məhsul tapılmadı.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Shop;
