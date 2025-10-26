import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    uniqueCode: { type: String, required: true, unique: true },
    brand: { type: String },
    quantity: { type: Number, required: true, default: 0 },
    description: { type: String },
    color: { type: String },
    image: { type: String }, 
    category: { type: String },
  },
  { timestamps: true }
);

const Product = mongoose.models.Product || mongoose.model("Product", productSchema);;
export default Product;
