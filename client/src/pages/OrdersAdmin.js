import { useEffect, useState } from "react";
import axios from "axios";

function OrdersAdmin() {
  const [orders, setOrders] = useState([]);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:6001/api/orders",
          {
            headers: {
              Authorization: `Bearer ${userInfo?.token}`,
            },
          }
        );

        setOrders(data);
      } catch (error) {
        console.error(error);
      }
    };

    if (userInfo?.token) {
      fetchOrders();
    }
  }, [userInfo?.token]);

  const markDelivered = async (id) => {
    try {
      await axios.put(
        `http://localhost:6001/api/orders/${id}/deliver`,
        {},
        {
          headers: {
            Authorization: `Bearer ${userInfo?.token}`,
          },
        }
      );

      // refresh orders
      const { data } = await axios.get(
        "http://localhost:6001/api/orders",
        {
          headers: {
            Authorization: `Bearer ${userInfo?.token}`,
          },
        }
      );

      setOrders(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        All Users Orders (Admin)
      </h1>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="bg-white shadow rounded-lg p-5 mb-4 flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">
                Order ID: {order._id}
              </p>
              <p className="text-gray-600">
                ₹ {order.totalPrice}
              </p>
              <p className="text-sm text-gray-500">
                User: {order.user?.name} ({order.user?.email})
              </p>
            </div>

            <div>
              {order.status === "Delivered" ? (
                <span className="bg-green-100 text-green-700 px-4 py-2 rounded">
                  Delivered
                </span>
              ) : (
                <button
                  onClick={() => markDelivered(order._id)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Mark Delivered
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default OrdersAdmin;
