import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { addProduct, getProductById, updateProduct } from "../services/api";
import { toast } from "react-toastify";

function AddProduct() {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const [productData, setProductData] = useState({
    name: "",
    price: "",
    description: "",
    brand: "",
    uniqueCode: "",
    imageUrl: "",
    quantity: "",
  });

  
  useEffect(() => {
    if (!id) return; 

    const fetchProduct = async () => {
      try {
        const res = await getProductById(id);
        setProductData(res.data);
      } catch (error) {
        toast.error("Failed to fetch product data");
        console.error(error);
      }
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setProductData({ ...productData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !productData.name ||
      !productData.price ||
      !productData.description ||
      !productData.brand ||
      !productData.imageUrl ||
      !productData.quantity
    ) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      if (id) {
        await updateProduct(id, productData); 
        toast.success("Product updated successfully!");
      } else {
        await addProduct(productData);
        toast.success("Product added successfully!");
      }

      navigate("/admin/products");
    } catch (error) {
      toast.error("Failed to save product");
      console.error(error);
    }
  };

  return (
    <div className="bg-brandDark min-h-screen text-white px-5 py-10">
      <div className="max-w-3xl mx-auto bg-gray-900 rounded-2xl p-8 shadow-lg">
        <h2 className="text-2xl font-bold mb-6">
          {id ? "Edit Product" : "Add New Product"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={productData.name}
            onChange={handleChange}
            className="w-full p-2 rounded-md bg-gray-800 border border-gray-700 text-white"
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={productData.price}
            onChange={handleChange}
            className="w-full p-2 rounded-md bg-gray-800 border border-gray-700 text-white"
          />
          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={productData.quantity}
            onChange={handleChange}
            className="w-full p-2 rounded-md bg-gray-800 border border-gray-700 text-white"
          />
          <input
            type="text"
            name="brand"
            placeholder="Brand"
            value={productData.brand}
            onChange={handleChange}
            className="w-full p-2 rounded-md bg-gray-800 border border-gray-700 text-white"
          />
          <input
            type="text"
            name="uniqueCode"
            placeholder="Unique Code"
            value={productData.uniqueCode}
            onChange={handleChange}
            className="w-full p-2 rounded-md bg-gray-800 border border-gray-700 text-white"
          />
          <input
            type="text"
            name="imageUrl"
            placeholder="Image URL"
            value={productData.imageUrl}
            onChange={handleChange}
            className="w-full p-2 rounded-md bg-gray-800 border border-gray-700 text-white"
          />
          <textarea
            name="description"
            placeholder="Description"
            value={productData.description}
            onChange={handleChange}
            className="w-full p-2 rounded-md bg-gray-800 border border-gray-700 text-white"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 py-2 rounded-full text-white font-semibold transition-all"
          >
            {id ? "Update Product" : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;
