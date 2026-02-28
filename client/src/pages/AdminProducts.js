import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function AdminProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:6001/api/products"
      );

      // ✅ FIX: backend returns array directly
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setProducts([]); // safety fallback
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    try {
      await axios.delete(
        `http://localhost:6001/api/products/${id}`,
        {
          headers: {
            Authorization: `Bearer ${userInfo?.token}`,
          },
        }
      );

      fetchProducts(); // refresh after delete
    } catch (error) {
      console.error(error);
    }
  };

  return (
  <div className="max-w-6xl mx-auto p-6">
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-3xl font-bold">
        Manage Products (Admin)
      </h1>

      <button
        onClick={() => navigate("/admin/products/create")}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        + Add Product
      </button>
    </div>

    {products.length === 0 ? (
      <p>No products found.</p>
    ) : (
      products.map((product) => (
        <div
          key={product._id}
          className="bg-white shadow rounded-lg p-5 mb-4 flex justify-between items-center"
        >
          <div>
            <p className="font-semibold">{product.name}</p>
            <p className="text-gray-600">₹ {product.price}</p>
          </div>

          <button
            onClick={() => deleteProduct(product._id)}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      ))
    )}
  </div>
);

}

export default AdminProducts;
