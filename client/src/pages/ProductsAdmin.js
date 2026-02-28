import { useEffect, useState } from "react";
import axios from "axios";

function ProductsAdmin() {
  const [products, setProducts] = useState([]);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await axios.get(
        "http://localhost:6001/api/products"
      );
      setProducts(data.products || data);
    };

    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    await axios.delete(
      `http://localhost:6001/api/products/${id}`,
      {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      }
    );

    setProducts(products.filter((p) => p._id !== id));
  };

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-6">
        Manage Products
      </h1>

      <div className="bg-white shadow rounded p-6">
        {products.map((product) => (
          <div
            key={product._id}
            className="flex justify-between border-b py-3"
          >
            <div>
              <p className="font-medium">{product.name}</p>
              <p className="text-gray-500">
                ₹ {product.price}
              </p>
            </div>

            <button
              onClick={() => deleteProduct(product._id)}
              className="text-red-600 hover:underline"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsAdmin;
