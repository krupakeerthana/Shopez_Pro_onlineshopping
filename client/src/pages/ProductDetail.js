import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  useEffect(() => {
    axios
      .get(`http://localhost:6001/api/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  const addToCartHandler = async () => {
    if (!userInfo) {
      navigate("/login");
      return;
    }

    try {
      await axios.post(
        "http://localhost:6001/api/cart",
        {
          productId: product._id,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      navigate("/cart");
    } catch (error) {
      console.log(error);
      alert("Failed to add to cart");
    }
  };

  if (!product)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* Product Image */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full rounded-lg shadow-sm"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-between">

          <div>
            <h1 className="text-3xl font-semibold text-slate-900">
              {product.name}
            </h1>

            <p className="text-gray-500 mt-3">
              {product.description}
            </p>

            <p className="text-2xl font-bold text-slate-900 mt-6">
              ₹ {product.price}
            </p>

            <p className="mt-4 text-sm">
              Status:{" "}
              <span className={product.countInStock > 0 ? "text-green-600" : "text-red-600"}>
                {product.countInStock > 0 ? "In Stock" : "Out of Stock"}
              </span>
            </p>
          </div>

          {product.countInStock > 0 && (
            <button
              onClick={addToCartHandler}
              className="mt-8 bg-slate-900 text-white py-3 rounded-md hover:bg-slate-800 transition"
            >
              Add to Cart
            </button>
          )}

        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
