import { Link } from "react-router-dom";

function Navbar() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-slate-800">
          ShopEZ
        </Link>

        <div className="flex items-center gap-6">

          {/* Cart */}
          <Link to="/cart" className="hover:text-blue-600">
            Cart
          </Link>

          {/* My Orders (All Logged Users) */}
          {userInfo && (
            <Link to="/my-orders" className="hover:text-blue-600">
              Orders
            </Link>
          )}

          {/* Admin Only Links */}
          {userInfo?.role === "admin" && (
            <>
              <Link
                to="/admin/products"
                className="text-purple-600 font-semibold hover:underline"
              >
                Manage Products
              </Link>

              <Link
                to="/admin/orders"
                className="text-blue-600 font-semibold hover:underline"
              >
                All Orders
              </Link>
            </>
          )}

          {/* User Info */}
          {userInfo ? (
            <>
              <span className="text-gray-700 font-medium">
                {userInfo.name}
              </span>

              <button
                onClick={() => {
                  localStorage.removeItem("userInfo");
                  window.location.href = "/";
                }}
                className="bg-black text-white px-4 py-1 rounded hover:bg-gray-800"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-600">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-black text-white px-4 py-1 rounded hover:bg-gray-800"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
