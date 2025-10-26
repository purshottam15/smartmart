import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getCart, deleteCart, updateCart } from "../services/api";
import { createOrder } from "../services/api";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Tilt from "react-parallax-tilt";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

 
  const fetchCart = async () => {
    try {
      const res = await getCart();
      setCartItems(res.data.items);
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const removeItem = async (id) => {
    try {
      const res = await deleteCart(id);
      if (res.status === 200) {
        setCartItems(cartItems.filter((item) => item.product._id !== id));
      }
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

 
  const increaseQty = async (id, currentQty) => {
    try {
      const res = await updateCart({ productId: id, quantity: currentQty + 1 });
      if (res.status === 200) fetchCart();
    } catch (error) {
      console.error("Error increasing quantity:", error);
    }
  };


  const decreaseQty = async (id, currentQty) => {
    if (currentQty <= 1) return;
    try {
      const res = await updateCart({ productId: id, quantity: currentQty - 1 });
      if (res.status === 200) fetchCart();
    } catch (error) {
      console.error("Error decreasing quantity:", error);
    }
  };


  const makeOrder = async () => {
    try {
      if (cartItems.length === 0) {
        toast.info("Your cart is empty!");
        return;
      }

      const orderData = {
        products: cartItems.map((item) => ({
          productId: item.product._id,
          quantity: item.quantity,
        })),
      };
        if(!confirm("Are you sure want to confirm order")){
          return;
        }
      const res = await createOrder(orderData);
      if (res.status === 201) {
        toast.success("✅ Order successfully placed");
        setTimeout(() => {
          navigate(`/orderConfirm/${res.data.order._id}`);
        }, 2000);
      } else {
        toast.error("❌ Failed to place order!");
      }
    } catch (error) {
      console.error("Error placing order:", error);
      toast.error("⚠️ Something went wrong!");
    }
  };


  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const total = subtotal + 10;

  return (
    <div className="bg-brandDark min-h-screen text-white">
      <Navbar />
<div className="bg-green-600 text-white text-center py-2 px-4 rounded-md max-w-5xl mx-auto mt-4">
  ⏰ Pick your order from SmartMart after 1 hour
</div>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="border-b border-gray-700 pb-4">
          <h2 className="text-2xl font-semibold text-white">Shopping Cart</h2>
          <p className="text-sm text-gray-400 mt-2">
            Review the items in your cart before checkout.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10 mt-12">
          <div className="lg:col-span-2 space-y-6">
            {cartItems.length === 0 ? (
              <p className="text-center text-gray-400">Your cart is empty 😢</p>
            ) : (
              cartItems.map((item) => (
                <Tilt
                  key={item.product._id}
                  glareEnable={true}
                  glareMaxOpacity={0.3}
                  scale={1.03}
                  transitionSpeed={300}
                  className="w-full"
                >
                  <div className="grid grid-cols-2 sm:grid-cols-3 items-start sm:gap-4 gap-6 bg-brandGray rounded-2xl p-4 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-300">
                    <div className="col-span-2 flex items-start gap-4">
                      <div className="w-28 h-28 bg-gradient-smartmart p-[2px] rounded-lg">
                        <div className="bg-brandDark rounded-lg h-full w-full flex items-center justify-center">
                          <img
                            src={item.product.imageUrl}
                            alt={item.product.name}
                            className="w-full h-full object-contain rounded-lg p-2"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col">
                        <h3 className="text-base font-semibold text-white">
                          {item.product.name}
                        </h3>
                        <p className="text-sm font-medium text-gray-400 mt-2">
                          Price: ₹{item.product.price}
                        </p>
                        <button
                          onClick={() => removeItem(item.product._id)}
                          className="mt-4 font-semibold text-red-500 text-xs flex items-center gap-2 cursor-pointer hover:underline"
                        >
                          REMOVE
                        </button>
                      </div>
                    </div>

                    <div className="sm:ml-auto flex flex-col items-end">
                      <h4 className="text-base font-semibold text-white mb-2">
                        ₹{item.product.price * item.quantity}
                      </h4>
                      <div className="flex items-center border border-gray-600 text-white text-xs font-medium rounded-md overflow-hidden">
                        <button
                          onClick={() =>
                            decreaseQty(item.product._id, item.quantity)
                          }
                          className="px-3 py-1 bg-brandGray hover:bg-gray-700 transition-all duration-200 cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-4 select-none">{item.quantity}</span>
                        <button
                          onClick={() =>
                            increaseQty(item.product._id, item.quantity)
                          }
                          className="px-3 py-1 bg-brandGray hover:bg-gray-700 transition-all duration-200 cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </Tilt>
              ))
            )}
          </div>

          
          <div className="bg-brandGray rounded-2xl p-6 space-y-6 shadow-md">
            <h3 className="text-base font-semibold text-white mb-4">
              Order Summary
            </h3>
            <ul className="text-gray-400 text-sm space-y-3">
              <li className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-white">₹{subtotal}</span>
              </li>
              <li className="flex justify-between">
                <span>CarryBag Fee</span>
                <span className="font-semibold text-white">₹10</span>
              </li>
              <hr className="border-gray-600" />
              <li className="flex justify-between text-white font-semibold">
                <span>Total</span>
                <span>₹{total}</span>
              </li>
            </ul>

            <div className="space-y-3">
              <button
                onClick={makeOrder}
                className="w-full border border-gray-600 rounded-full text-white font-medium rounded-full text-sm px-5 py-2.5 
                           bg-gradient-smartmart hover:opacity-90 transition-all"
              >
                Checkout
              </button>
              <button
                onClick={() => navigate("/")}
                className="w-full text-sm px-4 py-2.5 font-medium tracking-wide text-white border border-gray-600 rounded-full hover:bg-gray-700 transition-all"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer position="top-center" />
    </div>
  );
};

export default Cart;
