import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getUserOrder } from "../services/api";
import { Link } from "react-router-dom";
import Tilt from "react-parallax-tilt";

function Order() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await getUserOrder();
        setOrders(res.data);
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    };

    fetchOrder();
  }, []);

  return (
    <div className="bg-brandDark min-h-screen text-white">
      <Navbar />
      <div className="px-4 py-10 max-w-screen-xl mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-6 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Order History</h2>
            <p className="text-gray-400 text-sm">
              View and manage your past orders
            </p>
          </div>
         
        </div>

        <div className="space-y-6">
          {orders.length === 0 ? (
            <p className="text-gray-400 text-center mt-10">
              You have no past orders 😢
            </p>
          ) : (
            orders.map((order) => (
              // <Tilt
              //   key={order._id}
              //   glareEnable={true}
              //   glareMaxOpacity={0.25}
              //   scale={1}
              //   transitionSpeed={100}
              // >
                <div className= "border border-indigo-200 bg-brandGray rounded-2xl p-6 shadow-lg hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-300">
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
                              : "bg-yellow-500 text-white"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm">
                        Placed on {new Date(order.createdAt).toLocaleDateString()}{" "}
                        at {new Date(order.createdAt).toLocaleTimeString()}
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
  const product = item.productId || {}; 
  return (
    <div key={i} className="flex items-center gap-4">
      <div className="w-16 h-16 bg-brandDark p-1 rounded-md overflow-hidden border border-gray-600">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name || "Product"}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-gray-500">
            No Image
          </div>
        )}
      </div>
      <div>
        <p className="text-sm font-medium text-white">
          {product.name || "Unknown Product"}
        </p>
        <p className="text-xs text-gray-400 mt-1">Qty: {item.quantity}</p>
      </div>
    </div>
  );
})}

                  </div>

                  <div className="mt-6 flex flex-wrap gap-4">
                    <Link
                      to="/comingSoon"
                      className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-smartmart hover:opacity-90 transition-all"
                    >
                      View Details
                    </Link>
                    <button className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-smartmart hover:opacity-90 transition-all">
                      Reorder
                    </button>
                    <Link
                      to={`/orderConfirm/${order._id}`}
                      className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-smartmart hover:opacity-90 transition-all"
                    >
                      Invoice
                    </Link>
                  </div>
                </div>
              // </Tilt>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Order;
