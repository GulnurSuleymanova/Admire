import { useState } from "react";
import slider1 from "../assets/slider-7.jpg";
import slider2 from "../assets/slider-8.jpg";
import slider3 from "../assets/slider-9.jpg";

const slides = [
  {
    id: 1,
    image: slider1,
    title: "Discover the\nEssence of Fine Jewelry",
    description: "Gold jewelry is luxurious and stylish with every fashion...",
  },
  {
    id: 2,
    image: slider2,
    title: "Your Style with\nPlayful yet Elegant Jewelry",
    description: "Luxurious earrings for parties, genuine products...",
  },
  {
    id: 3,
    image: slider3,
    title: "Bold Impression\nwith Striking Accessories",
    description: "Meet fashion trends with discounts up to 30%...",
  },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <div className="relative w-full overflow-hidden group">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}vw)` }}
        >
          {slides.map(({ id, image, title, description }) => (
            <div key={id} className="w-screen flex-shrink-0 relative">
              <img
                src={image}
                alt={`Slide ${id}`}
                className="w-full h-[60vh] md:h-[80vh] object-cover "
              />
              <div className="absolute inset-0 flex flex-col justify-end md:justify-center items-center text-center text-white p-6 mt-44 md:p-12 whitespace-pre-line bg-gradient-to-t from-black/70 to-transparent">
                <h2 className="font-serif text-3xl md:text-5xl  mb-2">
                  {title}
                </h2>
                <p className="text-xs md:text-base max-w-xl">{description}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white bg-opacity-50 rounded-full p-3 transition z-10 opacity-0 group-hover:opacity-100"
          aria-label="Previous Slide"
        >
          &#10094;
        </button>

        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white bg-opacity-50 rounded-full p-3 transition z-10 opacity-0 group-hover:opacity-100"
          aria-label="Next Slide"
        >
          &#10095;
        </button>
      </div>
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {/* Item 1 */}
          <div className="relative overflow-hidden  shadow-md">
            <a href="https://adena.wpbingosite.com/product-category/rings/">
              <img
                src="https://adena.wpbingosite.com/wp-content/uploads/2024/04/banner-11.jpg"
                alt="Rings"
                className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
              />
            </a>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
              <h2 className="text-xl font-semibold text-white hover:text-gray-600 font-serif ">
                <a href="https://adena.wpbingosite.com/product-category/rings/">
                  Rings
                </a>
              </h2>
            </div>
          </div>

          {/* Item 2 */}
          <div className="relative overflow-hidden  shadow-md">
            <a href="https://adena.wpbingosite.com/product-category/necklaces/">
              <img
                src="https://adena.wpbingosite.com/wp-content/uploads/2024/04/banner-12.png"
                alt="Necklaces"
                className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
              />
            </a>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
              <h2 className="text-xl font-semibold text-white hover:text-gray-600 font-serif ">
                <a href="https://adena.wpbingosite.com/product-category/necklaces/">
                  Necklace
                </a>
              </h2>
            </div>
          </div>

          {/* Item 3 */}
          <div className="relative overflow-hidden  shadow-md">
            <a href="https://adena.wpbingosite.com/product-category/bracelets/">
              <img
                src="https://adena.wpbingosite.com/wp-content/uploads/2024/04/banner-13.jpg"
                alt="Bracelets"
                className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
              />
            </a>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
              <h2 className="text-xl font-semibold text-white hover:text-gray-600 font-serif ">
                <a href="https://adena.wpbingosite.com/product-category/bracelets/">
                  Bracelet
                </a>
              </h2>
            </div>
          </div>

          {/* Item 4 */}
          <div className="relative overflow-hidden  shadow-md">
            <a href="https://adena.wpbingosite.com/product-category/earrings/">
              <img
                src="https://adena.wpbingosite.com/wp-content/uploads/2024/04/banner-10.jpg"
                alt="Earrings"
                className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
              />
            </a>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
              <h2 className="text-xl font-semibold text-white hover:text-gray-600 font-serif ">
                <a href="https://adena.wpbingosite.com/product-category/earrings/">
                  Earring
                </a>
              </h2>
            </div>
          </div>
        </div>

      </section>
      <section className="container mx-auto px-6 py-12 lg:flex lg:items-center lg:gap-12">
        <div className="lg:w-1/2 flex flex-col gap-6">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800">
            Chic Petal Perfection
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed">
            Jewelry is favored by both men and women because it shows luxury & own aesthetic taste, affirming position…
          </p>

        </div>

        <div className="lg:w-1/2 mt-8 lg:mt-0">
          <a
            href="https://adena.wpbingosite.com/shop/"
            className="block overflow-hidden rounded-xl shadow-xl hover:scale-105 transform transition duration-500"
          >
            <img
              src="https://adena.wpbingosite.com/wp-content/uploads/2024/04/banner-9.jpg"
              alt="Banner Image"
              className="w-full h-auto object-cover"
            />
          </a>
        </div>
      </section>

    </>

  );
};

export default Home;
