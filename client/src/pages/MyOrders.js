import { useEffect, useState } from "react";
import axios from "axios";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:6001/api/orders/myorders",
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

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="bg-white shadow rounded p-6 mb-4"
          >
            <p className="font-medium">Order ID: {order._id}</p>
            <p>Status: {order.status}</p>
            <p>Total: ₹ {order.totalPrice}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;
