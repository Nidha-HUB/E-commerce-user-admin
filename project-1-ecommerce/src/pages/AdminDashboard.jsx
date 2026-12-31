import { useEffect } from "react";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { adminLogout } from "../slices/adminAuthSlice.js";
import { fetchProducts } from "../slices/productSlice.js";
import { fetchUsers } from "../slices/userSlices.js";
import { fetchOrders } from "../slices/orderSlice.js";

function AdminDashboard() {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { admin } = useSelector((state) => state.adminAuth);
  const { products } = useSelector((state) => state.products);
  const { users } = useSelector((state) => state.users);
  const { orders } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchUsers());
    dispatch(fetchOrders());
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(adminLogout());
    navigate("/admin/login", { replace: true });
  };

  // TOTAL REVENUE
  const totalRevenue = orders.reduce(
    (total, order) => total + Number(order.totalPrice || 0),
    0
  );

  // RECENT ORDERS
  const recentOrders = [...orders]
    .sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    )
    .slice(0, 5);

  // FORMAT PRICE
  const formatPrice = (price) => {
    return `₹${Number(price).toLocaleString("en-IN")}`;
  };

  // FORMAT DATE
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN");
  };

  const linkStyle = ({ isActive }) =>
    `block px-4 py-3 rounded-lg ${
      isActive
        ? "bg-[#b9877d] text-white"
        : "text-[#493832] hover:bg-[#f5ebe5]"
    }`;

  const isDashboard = location.pathname === "/admin";

  return (

    <div className="min-h-screen flex bg-[#faf6f1]">

      {/* SIDEBAR */}

      <aside className="w-64 bg-white border-r border-[#e4d5c9] p-6">

        <h1 className="text-2xl font-semibold text-[#332823] mb-2">
          Avenza
        </h1>

        <p className="text-sm text-[#b9877d] mb-10">
          Admin Panel
        </p>

        <nav className="space-y-3">

          <NavLink to="/admin" end className={linkStyle}>
            Dashboard
          </NavLink>

          <NavLink to="/admin/products" className={linkStyle}>
            Products
          </NavLink>

          <NavLink to="/admin/users" className={linkStyle}>
            Users
          </NavLink>

          <NavLink to="/admin/orders" className={linkStyle}>
            Orders
          </NavLink>

        </nav>

      </aside>


      {/* MAIN CONTENT */}

      <div className="flex-1 min-w-0">

        {/* HEADER */}

        <header className="bg-white border-b border-[#e4d5c9] px-8 py-5 flex justify-between items-center">

          <h2 className="text-xl font-semibold text-[#332823]">
            Admin Dashboard
          </h2>

          <div className="flex items-center gap-5">

            <span className="text-[#493832]">
              {admin?.name}
            </span>

            <button
              onClick={handleLogout}
              className="bg-[#b9877d] text-white px-4 py-2 rounded-lg hover:bg-[#a8756b]"
            >
              Logout
            </button>

          </div>

        </header>


        {/* PAGE CONTENT */}

        <main className="p-6 md:p-8">

          {isDashboard ? (

            <>

              <h1 className="text-2xl font-semibold text-[#332823]">
                Welcome to Avenza Admin Panel
              </h1>

              <p className="text-[#765149] mt-2 mb-8">
                Manage your store from here.
              </p>


              {/*cards ahn*/}

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <p className="text-gray-500">Total Products</p>
                  <h2 className="text-2xl font-semibold text-[#332823] mt-2">
                    {products.length}
                  </h2>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <p className="text-gray-500">Total Users</p>
                  <h2 className="text-2xl font-semibold text-[#332823] mt-2">
                    {users.length}
                  </h2>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <p className="text-gray-500">Total Orders</p>
                  <h2 className="text-2xl font-semibold text-[#332823] mt-2">
                    {orders.length}
                  </h2>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <p className="text-gray-500">Total Revenue</p>
                  <h2 className="text-2xl font-semibold text-[#332823] mt-2">
                    {formatPrice(totalRevenue)}
                  </h2>
                </div>

              </div>


              {/* RECENT ORDERS */}

              <div className="bg-white rounded-xl shadow-sm mt-8 overflow-x-auto">

                <div className="p-5 border-b border-[#e4d5c9]">

                  <h2 className="text-xl font-semibold text-[#332823]">
                    Recent Orders
                  </h2>

                </div>

                <table className="w-full text-left">

                  <thead className="bg-[#f7f1e9]">

                    <tr>
                      <th className="p-4">Customer</th>
                      <th className="p-4">Date</th>
                      <th className="p-4">Amount</th>
                      <th className="p-4">Status</th>
                    </tr>

                  </thead>

                  <tbody>

                    {recentOrders.map((order) => (

                      <tr key={order.id} className="border-b">

                        <td className="p-4">
                          {order.customerName}
                        </td>

                        <td className="p-4">
                          {formatDate(order.createdAt)}
                        </td>

                        <td className="p-4">
                          {formatPrice(order.totalPrice)}
                        </td>

                        <td className="p-4">
                          {order.status}
                        </td>

                      </tr>

                    ))}

                    {recentOrders.length === 0 && (
                      <tr>
                        <td colSpan="4" className="text-center p-6 text-gray-500">
                          No orders found.
                        </td>
                      </tr>
                    )}

                  </tbody>

                </table>

              </div>

            </>

          ) : (

            <Outlet />

          )}

        </main>

      </div>

    </div>

  );
}

export default AdminDashboard;