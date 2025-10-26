import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getAllOrders, updateOrder } from "../services/api";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function AdminOrder() {
  const [orders, setOrders] = useState([]);


  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await updateOrder({ id: orderId, status: newStatus });
      toast.success(`Order marked as ${newStatus}`);

     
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

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await getAllOrders();
        setOrders(res.data);
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    };

    fetchOrder();
  }, []);

  return (
    <div className="bg-brandDark min-h-screen text-white">
       
      <div className="px-4 py-10 max-w-screen-xl mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-6 mb-8">
         
          <div>
            <div className="flex ">
            
            <h2 className="text-2xl mx-5 font-bold text-white mb-2">
              Order History
            </h2>
            
            </div>
          
            <p className="text-gray-400 text-sm">
              View and manage your past orders
            </p>
          </div>
            <Link
                  to="/admin"
                  className="text-sm px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-all"
                >
                  Back to Dashboard
                </Link>
        </div>

        <div className="space-y-6">
          {orders.length === 0 ? (
            <p className="text-gray-400 text-center mt-10">
              You have no past orders 😢
            </p>
          ) : (
            orders.map((order) => (
              <div
                key={order._id}
                className="border border-indigo-200 bg-brandGray rounded-2xl p-6 shadow-lg hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-300"
              >
                <div className="flex flex-wrap justify-between gap-6">
                  <div className="max-w-96">
                    <div className="flex items-center gap-4 mb-2">
                      <span className="text-sm font-semibold text-gray-400">
                        Order ID: #{order._id.slice(-6)}
                      </span>
                      <span
                        className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                          order.status === "Delivered"
                            ? "bg-green-600 text-white"
                            : order.status === "Cancelled"
                            ? "bg-red-600 text-white"
                            : "bg-yellow-500 text-white"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">
                      Placed on{" "}
                      {new Date(order.createdAt).toLocaleDateString()} at{" "}
                      {new Date(order.createdAt).toLocaleTimeString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-white">
                      ₹{order.totalAmount}
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                      {order.orderItems.length} items
                    </p>
                  </div>
                </div>

                <hr className="border-gray-600 my-6" />

                <div className="flex flex-wrap gap-6">
                  {order.orderItems.map((item, i) => {
                    const product = item.productId;
                    if (!product) return null;
                    return (
                      <div key={i} className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-brandDark p-1 rounded-md overflow-hidden border border-gray-600">
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">
                            {product.name}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            Qty: {item.quantity}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap gap-4">
                  <button
                    onClick={() =>
                      handleStatusUpdate(order._id, "Delivered")
                    }
                    disabled={order.status === "Delivered"}
                    className={`px-10 py-2 cursor-pointer rounded-full text-sm font-medium transition-all ${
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
                    className={`px-10 py-2 cursor-pointer rounded-full text-sm font-medium transition-all ${
                      order.status === "Cancelled"
                        ? "bg-red-800 opacity-60 cursor-not-allowed"
                        : "bg-red-700 hover:opacity-90"
                    }`}
                  >
                    Cancel
                  </button>

                  <Link
                    to={`/orderConfirm/${order._id}`}
                    className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-smartmart hover:opacity-90 transition-all"
                  >
                    Invoice
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminOrder;
