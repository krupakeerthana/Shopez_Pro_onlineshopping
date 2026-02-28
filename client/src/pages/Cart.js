import { useEffect, useState } from "react";
import axios from "axios";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  useEffect(() => {
    if (!userInfo) return;

    axios.get("http://localhost:6001/api/cart", {
      headers: {
        Authorization: `Bearer ${userInfo.token}`
      }
    })
    .then(res => setCartItems(res.data))
    .catch(err => console.log(err));

  }, []);

  const removeHandler = async (id) => {
    try {
      await axios.delete(
        `http://localhost:6001/api/cart/${id}`,
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`
          }
        }
      );

      setCartItems(cartItems.filter(item => item._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const checkoutHandler = async () => {
    try {
      await axios.post(
        "http://localhost:6001/api/orders",
        {},
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`
          }
        }
      );

      alert("Order placed successfully 🎉");
      setCartItems([]);
    } catch (error) {
      console.log(error);
      alert("Checkout failed");
    }
  };

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  if (!userInfo)
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Please login to view your cart
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-100 via-blue-100 to-cyan-100">
      <div className="max-w-6xl mx-auto p-6">
        
        <h1 className="text-3xl font-bold mb-6 text-indigo-700">
          🛒 Your Cart
        </h1>

        {cartItems.length === 0 ? (
          <p className="text-lg">No items in cart</p>
        ) : (
          <div className="space-y-6">

            {cartItems.map(item => (
              <div
                key={item._id}
                className="bg-white p-4 rounded-xl shadow-md flex justify-between items-center"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div>
                    <h2 className="font-semibold text-lg">
                      {item.product.name}
                    </h2>
                    <p className="text-gray-600">
                      ₹ {item.product.price}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => removeHandler(item._id)}
                  className="bg-red-500 text-white px-4 py-1 rounded-full hover:bg-red-600 transition"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="flex justify-between items-center mt-8 bg-white p-4 rounded-xl shadow-lg">
              
              <div className="text-xl font-bold text-indigo-700">
                Total: ₹ {totalPrice}
              </div>

              <button
                onClick={checkoutHandler}
                className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-2 rounded-full hover:scale-105 transition duration-300 shadow-md"
              >
                💳 Checkout
              </button>

            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
