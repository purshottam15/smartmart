import React, { useEffect, useState } from "react";
import { getAllProducts } from "../services/api";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

function AdminProducts() {
  const [products, setProducts] = useState([]);

  // fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getAllProducts();
        setProducts(res.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  // Delete product
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this product?")) return;

//     try {
//       await deleteProduct(id);
//       toast.success("Product deleted successfully");
//       setProducts((prev) => prev.filter((p) => p._id !== id));
//     } catch (error) {
//       toast.error("Failed to delete product");
//       console.error("Error deleting product:", error);
//     }
//   };

  return (
    <div className="bg-brandDark min-h-screen text-white px-5 py-10">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-white">Product Management</h2>
          <Link
            to="/admin/add-product/"
            className="px-4 py-2 bg-green-600 rounded-lg hover:bg-green-700 transition-all"
          >
            Add Product
          </Link>
         
         
        </div>
       

      
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.length === 0 ? (
            <p className="text-gray-400 col-span-full text-center mt-10">
              No products available 😢
            </p>
          ) : (
            products.map((product) => (
              <div
                key={product._id}
                className="bg-brandGray p-4 rounded-2xl shadow-lg hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-300"
              >
                <div className="w-full h-48 bg-gray-800 rounded-lg overflow-hidden mb-4">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-400 mb-2">{product.description}</p>
                <p className="text-white font-bold mb-4">₹{product.price}</p>

                <div className="flex gap-2 flex-wrap">
                 {/* <Link disabled
  to={`/admin/add-product/${product._id}`}
  className="px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium"
>
  Edit
</Link> */}
                  <button
                    onClick={() => handleDelete(product._id)}
                    className="px-4 py-2 bg-red-600 rounded-full text-sm hover:bg-red-700 transition-all"
                  >
                    Delete
                  </button>
                  {/* <Link
                    to={`/product/${product._id}`}
                    className="px-4 py-2 bg-gray-600 rounded-full text-sm hover:bg-gray-700 transition-all"
                  >
                    View
                  </Link> */}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminProducts;
