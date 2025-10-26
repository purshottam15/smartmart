import React, { useEffect, useState } from "react";
import Tilt from "react-parallax-tilt";
import { Link, useNavigate } from "react-router-dom";
import { getAllProducts, getAllUsers, getAllOrders, updateOrder } from "../services/api";
import { toast } from "react-toastify";

function AdminPage() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Handle status update
  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      const res = await updateOrder({ id: orderId, status: newStatus });
      toast.success(`Order marked as ${newStatus}`);

      // update order list in state (without reload)
      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId ? { ...order, status: newStatus } : order
        )
      );
    } catch (error) {
      toast.error("Failed to update status");
      console.error("Error:", error);
    }
  };

  const logout=()=>{
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  }
  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const [productRes, userRes, orderRes] = await Promise.all([
          getAllProducts(),
          getAllUsers(),
          getAllOrders(),
        ]);

        setProducts(productRes.data || []);
        setUsers(userRes.data || []);
        setOrders(orderRes.data || []);
      } catch (error) {
        console.error("Error fetching admin data:", error);
        // navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-900 text-white">
        Loading Admin Data...
      </div>
    );
  }

  const analyticsData = [
    {
      title: "Total Products",
      value: products.length,
      color: "from-cyan-500 to-blue-500",
      link: "/admin/products",
      icon: "📦",
      report: "View Details",
    },
    {
      title: "Total Users",
      value: users.length,
      color: "from-rose-500 to-red-500",
      link: "/admin/alluser",
      icon: "👥",
      report: "View Users",
    },
    {
      title: "Today’s Orders",
      value: orders.filter((o) => {
        const today = new Date().toDateString();
        return new Date(o.createdAt).toDateString() === today;
      }).length,
      color: "from-orange-500 to-yellow-500",
      link: "/admin/orders",
      icon: "🛒",
      report: "Get Report",
    },
    {
      title: "Pending Deliveries",
      value: orders.filter((o) => o.status === "pending").length,
      color: "from-violet-500 to-purple-500",
      link: "/admin/orders",
      icon: "🚚",
      report: "Track Orders",
    },
  ];

  const currentDate = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-5 py-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
          <div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-teal-400 to-cyan-500 bg-clip-text text-transparent">
              Admin Analytics Dashboard
            </h1>
            <p className="text-gray-400 mt-2 text-sm">{currentDate}</p>
          </div>
          <button onClick={logout} className="mt-4 md:mt-0 bg-gradient-to-r from-teal-500 to-blue-500 px-5 py-2 rounded-xl shadow-md hover:opacity-90 transition-all font-semibold">
            Logout ⬇️
          </button>
        </div>

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {analyticsData.map((item, index) => (
            <Tilt key={index} className="w-full">
              <Link to={item.link}>
                <div
                  className={`p-[2px] rounded-2xl bg-gradient-to-br ${item.color} hover:scale-[1.02] transition-transform duration-300`}
                >
                  <div className="bg-gray-900 rounded-2xl p-6 flex flex-col gap-4 h-full justify-between shadow-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-4xl">{item.icon}</span>
                      <h2 className="text-lg font-semibold tracking-wide text-gray-300">
                        {item.title}
                      </h2>
                    </div>
                    <div>
                      <h3 className="text-4xl font-bold text-white drop-shadow-sm">
                        {item.value}
                      </h3>
                      <p className="text-sm text-gray-400 mt-2">
                        {item.report} →
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </Tilt>
          ))}
        </div>

        {/* Today Orders */}
        <div className="mt-12 bg-gray-900/60 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-700">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Today Orders</h2>
            <Link
              to="/admin/orders"
              className="text-sm text-cyan-400 hover:underline"
            >
              View all →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="text-gray-400 border-b border-gray-700">
                  <th className="pb-3 px-1">Order ID</th>
                  <th className="pb-3 px-1">User</th>
                  <th className="pb-3 px-1">Amount</th>
                  <th className="pb-3 px-1">Status</th>
                  <th className="pb-3 px-1">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders
                  .filter((order) => {
                    const orderDate = new Date(order.createdAt).toDateString();
                    const today = new Date().toDateString();
                    return orderDate === today;
                  })
                  .map((order, i) => (
                    <tr
                      key={i}
                      className="border-b border-gray-800 hover:bg-gray-800/40 transition-all"
                    >
                      <td className="py-3 px-2">{order._id}</td>
                      <td className="py-3 px-2">
                        {order.user?.name || "Unknown"}
                      </td>
                      <td className="py-3 px-2 font-semibold">
                        ₹{order.totalAmount}
                      </td>
                      <td className="py-3 px-2">
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${
                            order.status === "Delivered"
                              ? "bg-green-500/20 text-green-400"
                              : order.status === "Cancelled"
                              ? "bg-red-500/20 text-red-400"
                              : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="flex gap-2 py-3">
                        <button
                          onClick={() =>
                            handleStatusUpdate(order._id, "Delivered")
                          }
                          disabled={order.status === "Delivered"}
                          className={`px-5 py-2 cursor-pointer rounded-full text-sm font-medium transition-all ${
                            order.status === "Delivered"
                              ? "bg-green-700 opacity-60 cursor-not-allowed"
                              : "bg-green-600 hover:opacity-90"
                          }`}
                        >
                          Complete
                        </button>

                        <button
                          onClick={() =>
                            handleStatusUpdate(order._id, "Cancelled")
                          }
                          disabled={order.status === "Cancelled"}
                          className={`px-5 py-2 cursor-pointer rounded-full text-sm font-medium transition-all ${
                            order.status === "Cancelled"
                              ? "bg-red-800 opacity-60 cursor-not-allowed"
                              : "bg-red-700 hover:opacity-90"
                          }`}
                        >
                          Cancel
                        </button>
                      </td>
                      <td><Link  to={`/orderConfirm/${order._id}`}  className="px-4 py-2 rounded-full border border-amber-50 text-sm font-medium bg-gradient-smartmart hover:opacity-90 transition-all">Detail</Link></td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} SmartMart NIT | Built with ❤️ by purshottam
        </div>
      </div>
    </div>
  );
}

export default AdminPage;
