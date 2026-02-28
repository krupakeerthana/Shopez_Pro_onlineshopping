import { useState } from "react";
import axios from "axios";

function AdminCreateProduct() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [countInStock, setCountInStock] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:6001/api/products",
        {
          name,
          price,
          description,
          image,
          category,
          countInStock,
        },
        {
          headers: {
            Authorization: `Bearer ${userInfo?.token}`,
          },
        }
      );

      alert("Product created successfully 🎉");
      window.location.href = "/admin/products";

    } catch (error) {
      console.error(error);
      alert("Product creation failed");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Create Product
      </h1>

      <form
        onSubmit={submitHandler}
        className="bg-white p-6 shadow rounded"
      >
        <input
          type="text"
          placeholder="Product Name"
          className="w-full border p-2 mb-4"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Price"
          className="w-full border p-2 mb-4"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Image URL"
          className="w-full border p-2 mb-4"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Category"
          className="w-full border p-2 mb-4"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Stock Count"
          className="w-full border p-2 mb-4"
          value={countInStock}
          onChange={(e) => setCountInStock(e.target.value)}
          required
        />

        <textarea
          placeholder="Description"
          className="w-full border p-2 mb-4"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-2 rounded"
        >
          Create Product
        </button>
      </form>
    </div>
  );
}

export default AdminCreateProduct;
