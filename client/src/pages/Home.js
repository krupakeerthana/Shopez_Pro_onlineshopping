import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState("");

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:6001/api/products?keyword=${keyword}`
      );

      // If backend returns { products: [...] }
      if (data.products) {
        setProducts(data.products);
      } else {
        setProducts(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [keyword]);

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <div
        className="relative min-h-[75vh] flex items-center justify-center bg-cover bg-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        <div className="bg-black/60 p-10 rounded-xl text-center max-w-2xl">
          <h1 className="text-5xl font-bold mb-4">
            🎀 ShopEZ
          </h1>

          <p className="italic text-lg mb-4">
            "Because every gift tells a story — make yours unforgettable."
          </p>

          <p className="mb-6 text-gray-200">
            Discover elegant products, seamless checkout, and a shopping
            experience designed with love.
          </p>

          <a
            href="#products"
            className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
          >
            Start Shopping
          </a>
        </div>
      </div>

      {/* ================= PRODUCTS SECTION ================= */}
      <div
        id="products"
        className="max-w-6xl mx-auto px-6 py-12"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">
          Explore Products
        </h2>

        {/* Search Bar */}
        <div className="flex justify-center mb-8">
          <input
            type="text"
            placeholder="Search products..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="border px-4 py-2 w-80 rounded-l-lg focus:outline-none"
          />
          <button
            onClick={fetchProducts}
            className="bg-black text-white px-6 py-2 rounded-r-lg"
          >
            Search
          </button>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <p className="text-center text-gray-500">
            No products found.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-white shadow-lg rounded-xl p-4 hover:shadow-2xl transition"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-52 w-full object-cover rounded-lg"
                />

                <h3 className="text-lg font-semibold mt-4">
                  {product.name}
                </h3>

                <p className="text-gray-600 mb-2">
                  ₹ {product.price}
                </p>

                <Link
                  to={`/product/${product._id}`}
                  className="inline-block mt-2 bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Home;
