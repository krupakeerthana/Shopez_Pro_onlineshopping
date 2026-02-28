import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminCreateProduct from "./pages/AdminCreateProduct";
import AdminProducts from "./pages/AdminProducts";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import MyOrders from "./pages/MyOrders";
import ProductDetail from "./pages/ProductDetail";

import AdminDashboard from "./pages/AdminDashboard";
import OrdersAdmin from "./pages/OrdersAdmin";
import AdminRoute from "./components/AdminRoute";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="min-h-screen bg-gray-100">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/product/:id" element={<ProductDetail />} />

          {/* ADMIN ROUTES */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/orders"
            element={
              <AdminRoute>
                <OrdersAdmin />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/products"
            element={
             <AdminRoute>
               <AdminProducts />
             </AdminRoute>
            }
          />
          <Route
            path="/admin/products/create"
            element={
             <AdminRoute>
              <AdminCreateProduct />
             </AdminRoute>
            }
         />

        </Routes>
      </div>
    </Router>
  );
}

export default App;
