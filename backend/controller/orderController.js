import Order from "../models/Order.js";
import Product from "../models/product.js";
import Cart from "../models/cart.js"


export const createOrder = async (req, res) => {
  try {
    const { products } = req.body;
    console.log(products)

    // calculate total
    let totalAmount = 0;
    for (let item of products) {
      const product = await Product.findById(item.productId);
      if (!product) return res.status(404).json({ message: "Product not found" });
      totalAmount += product.price * item.quantity;
    }

    const order = new Order({
      user: req.user._id,
      "orderItems":products,
      totalAmount,
      
    });

    await Cart.findOneAndUpdate(
      { user: req.user._id },
      { items: [], totalAmount: 0 }
    );


    await order.save();
    res.status(201).json({ message: "Order placed successfully", order });
  } catch (error) {
    res.status(500).json({ message: "Error creating order", error });
  }
};


export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate("orderItems.productId");
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders", error });
  }
};


export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user")
      .populate("orderItems.productId")
      .sort({ createdAt: -1 }); // <-- Add this line to sort

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching all orders", error });
  }
};


export const getOrderById = async (req, res) => {
  try {
    console.log(req.params.id)
    const order = await Order.findById(req.params.id)
      .populate("orderItems.productId") // populate product details
      .populate("user"); // optional: populate user info
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: "Error fetching order", error });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    
    const { status,id } = req.body; 

   
    const validStatuses = ["Pending", "Processing", "Delivered", "Cancelled"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

  
    const updatedOrder = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true } // return the updated order
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json({
      message: "Order status updated successfully",
      order: updatedOrder,
    });
  } catch (error) {
    console.error("Error updating order status:", error);
    res.status(500).json({ message: "Error updating order status", error });
  }
};
