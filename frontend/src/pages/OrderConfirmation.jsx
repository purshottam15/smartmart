import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getOrder } from "../services/api";
import { useRef } from "react";
import html2pdf from "html2pdf.js";

function OrderConfirmation() {
  const { id } = useParams(); // Get order ID from URL
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const pdfRef = useRef();
  const element = pdfRef.current;

// Replace unsupported color functions



   const downloadPDF = () => {
    const element = pdfRef.current;
    element.querySelectorAll("*").forEach((el) => {
  const style = getComputedStyle(el);
  if (style.color.includes("oklab")) {
    el.style.color = "#0f172a"; // fallback
  }
});

    html2pdf()
      .set({
        margin: 10,
        filename: "order-invoice.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      })
      .from(element)
      .save();
  };

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await getOrder(id);
        console.log(res.data)
        setOrder(res.data);
      } catch (error) {
        console.error("Error fetching order:", error);
      }
    };
    fetchOrder();
  }, [id]);

  if (!order) return <p className="text-center mt-10">Loading order details...</p>;

  // Optional: Calculate tax and total
  const tax = Math.round(order.totalAmount * 0.08); // 8% tax example
  const grandTotal = order.totalAmount + tax;

  return (
    <div>
      {/* <Navbar /> */}
      <div className="bg-gray-100 min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden w-full max-w-xl">
          
          {/* Header */}
          <div ref={pdfRef} className="pdf-safe" >

          <div className="bg-indigo-600 px-6 py-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-semibold text-white">Order Confirmation</h2>
              <span className="bg-white/20 text-white text-xs font-medium px-2.5 py-1 rounded-full">Paid</span>
            </div>
            <p className="text-slate-200 text-sm mt-2">Thank you for your order!</p>
          </div>

          {/* Order Info */}
          <div className="p-6">
            <div className="flex flex-wrap justify-between items-center gap-4">
              <div>
                <p className="text-slate-500 text-sm font-medium">Order Number</p>
                <p className="text-slate-900 text-sm font-medium mt-2">#{order._id}</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm font-medium">Date</p>
                <p className="text-slate-900 text-sm font-medium mt-2">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-slate-500 text-sm font-medium">Total</p>
                <p className="text-sm font-medium text-indigo-700 mt-2">₹{grandTotal}</p>
              </div>
            </div>

            {/* Shipping Info */}
            <div className="bg-gray-100 rounded-xl p-4 mt-8">
              <h3 className="text-base font-medium text-slate-900 mb-6">Shipping Information</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-500 text-sm font-medium">Customer</p>
                  <p className="text-slate-900 text-sm font-medium mt-2">{order.user.name}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-sm font-medium">Shipping Method</p>
                  <p className="text-slate-900 text-sm font-medium mt-2">Pickup</p>
                </div>
                <div>
                  <p className="text-slate-500 text-sm font-medium">Address</p>
                  <p className="text-slate-900 text-sm font-medium mt-2">{order.user.address || "Not provided"}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-sm font-medium">Phone</p>
                  <p className="text-slate-900 text-sm font-medium mt-2">{order.user.phone}</p>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="mt-8">
              <h3 className="text-base font-medium text-slate-900 mb-6">Order Items ({order.orderItems.length})</h3>
              <div className="space-y-4">
                {order.orderItems.map((item, index) => (
                  <div key={index} className="flex items-start gap-4 max-sm:flex-col max-sm:border-b max-sm:pb-4">
                    <div className="w-[70px] h-[70px] bg-gray-200 rounded-lg flex items-center justify-center shrink-0">
                      <img
                        src={item.productId.imageUrl}
                        alt={item.productId.name}
                        className="w-14 h-14 object-contain rounded-sm"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-slate-900">{item.productId.name}</h4>
                      <p className="text-slate-500 text-xs font-medium mt-2">Qty: {item.quantity}</p>
                     
                    </div>
                    <div className="text-right">
                      <p className="text-slate-900 text-sm font-semibold">₹{item.quantity * item.productId.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-gray-100 rounded-xl p-4 mt-8">
              <h3 className="text-base font-medium text-slate-900 mb-6">Order Summary</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <p className="text-sm text-slate-500 font-medium">Subtotal</p>
                  <p className="text-slate-900 text-sm font-semibold">₹{order.totalAmount}</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-sm text-slate-500 font-medium">Shipping</p>
                  <p className="text-slate-900 text-sm font-semibold">₹0</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-sm text-slate-500 font-medium">Tax</p>
                  <p className="text-slate-900 text-sm font-semibold">₹{tax}</p>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-300">
                  <p className="text-[15px] font-semibold text-slate-900">Total</p>
                  <p className="text-[15px] font-semibold text-indigo-700">₹{grandTotal}</p>
                </div>
              </div>
            </div>
            </div>
 </div>
            {/* Footer */}
            <div className="bg-gray-100 px-6 py-4">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-slate-500 text-sm font-medium">
                  continue shopping ?{" "}
                  <a href="/" className="text-indigo-700 hover:underline">
                    click
                  </a>
                </p>
                <button
                  onClick={downloadPDF}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-[15px] py-2 px-4 rounded-lg max-sm:-order-1 cursor-pointer transition duration-200"
                >
                  Download Invoice
                </button>
              </div>
            </div>

         
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;
