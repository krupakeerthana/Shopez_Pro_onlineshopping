import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [stats, setStats] = useState({});
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:6001/api/admin/stats",
          {
            headers: {
              Authorization: `Bearer ${userInfo.token}`,
            },
          }
        );

        setStats(data);
      } catch (error) {
        console.error(error);
      }
    };

    if (userInfo?.token) {
      fetchStats();
    }
  }, [userInfo]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-6">

        <div className="bg-blue-500 text-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg">Users</h2>
          <p className="text-3xl font-bold">{stats.totalUsers}</p>
        </div>

        <div className="bg-green-500 text-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg">Products</h2>
          <p className="text-3xl font-bold">{stats.totalProducts}</p>
        </div>

        <div className="bg-purple-500 text-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg">Orders</h2>
          <p className="text-3xl font-bold">{stats.totalOrders}</p>
        </div>

        <div className="bg-rose-500 text-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg">Revenue</h2>
          <p className="text-3xl font-bold">
            ₹ {stats.totalRevenue}
          </p>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
