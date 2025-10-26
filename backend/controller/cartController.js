import Cart from "../models/cart.js";
import Product from "../models/product.js";


export const addToCart = async (req, res) => {
  try {
    const userId = req.user._id;

    const { productId, quantity } = req.body;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      // create a new cart
      cart = new Cart({
        user: userId,
        items: [{ product: productId, quantity }],
        totalAmount: product.price * quantity,
      });
    } else {
      // check if product already in cart
      const existingItem = cart.items.find(
        (item) => item.product.toString() === productId
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cart.items.push({ product: productId, quantity });
      }

      // recalc total
      cart.totalAmount = 0;
      for (let item of cart.items) {
        const prod = await Product.findById(item.product);
        cart.totalAmount += prod.price * item.quantity;
      }
    }

    await cart.save();
    res.status(200).json({ message: "Product added to cart", cart });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error adding to cart", error });
  }
};

// 🧾 Get user cart
export const getUserCart = async (req, res) => {
  try {
    console.log(req.user)
    const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
    if (!cart) return res.status(404).json({ message: "Cart is empty" });
    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: "Error fetching cart", error });
  }
};


export const removeFromCart = async (req, res) => {
  try {
    
    const { productId } = req.params;
    console.log(productId)
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    // recalc total
    cart.totalAmount = 0;
    for (let item of cart.items) {
      const prod = await Product.findById(item.product);
      cart.totalAmount += prod.price * item.quantity;
    }

    await cart.save();
    res.status(200).json({ message: "Item removed", cart });
  } catch (error) {
    res.status(500).json({ message: "Error removing item", error });
  }
};


export const updateCartQuantity = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId, quantity } = req.body;

    // Validate input
    if (!productId || quantity == null)
      return res.status(400).json({ message: "Product ID and quantity are required" });

    if (quantity <= 0)
      return res.status(400).json({ message: "Quantity must be greater than zero" });

    // Find user cart
    const cart = await Cart.findOne({ user: userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    // Find the product in the cart
    const item = cart.items.find(
      (i) => i.product.toString() === productId
    );

    if (!item)
      return res.status(404).json({ message: "Product not found in cart" });

    // Update quantity
    item.quantity = quantity;

    // Recalculate total
    cart.totalAmount = 0;
    for (let i of cart.items) {
      const prod = await Product.findById(i.product);
      if (prod) cart.totalAmount += prod.price * i.quantity;
    }

    await cart.save();
    res.status(200).json({ message: "Quantity updated successfully", cart });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating quantity", error });
  }
};
