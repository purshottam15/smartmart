import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getProduct, addCart } from "../services/api";
import { useParams, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Tilt from "react-parallax-tilt";

function Product() {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const addToCart = async (id) => {
    try {
      const data = { productId: id, quantity: 1 };
      const res = await addCart(data);
      if (res.status === 200) toast.success("✅ Product added to cart!");
      else toast.error("❗Unable to add product");
    } catch (error) {
      console.log(error);
      toast.error("⚠️ Something went wrong!");
    }
  };

  useEffect(() => {
    
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await getProduct(category);
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category,navigate]);

  const search = async (e) => {
    const query = e.target.value.trim();
    const res = await getProduct(query === "" ? category : query);
    setProducts(res.data);
  };

  
  const categories = [
    "All",
    "Snacks",
    "Beverages",
    "Daily Use",
    "Stationery",
    "Personal Care",
    "Dairy",
    "Fruits",
    "Vegetables",
    "Household",
    "Electronics",
    "Bakery",
    "Cereals",
    "Biscuits",
    "Cleaning",
    "Dry Fruits",
    "Toiletries",
    "Baby Care",
    "Frozen Food",
    "Cooking Essentials",
  ];

  const handleCategoryClick = (cat) => {
    if (cat === "All") navigate("/products/all");
    else{
      
    navigate(`/products/${cat}`);

    } 
      
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-brandDark py-10 px-4">
        {/* 🔍 Search Bar */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex rounded-full overflow-hidden border border-gray-600 w-full max-w-md bg-brandGray">
            <input
              onChange={search}
              type="text"
              placeholder="🔍 Search something..."
              className="w-full outline-none bg-transparent text-white text-sm px-4 py-3"
            />
            <button
              type="button"
              className="flex items-center justify-center bg-gradient-smartmart px-5 hover:opacity-90 transition-all"
            >
              🔍
            </button>
          </div>
        </div>

       
<div className="flex overflow-x-auto space-x-3 pb-3 mb-8 no-scrollbar px-2">
  {categories.map((cat) => (
    <a href={`/products/${cat}`}>
    <button
      key={cat}
      onClick={() => handleCategoryClick(cat)}
      className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium border 
        ${
          category === cat
            ? "bg-gradient-smartmart text-white border-none"
            : "border-gray-500 text-gray-300 hover:bg-gray-700 hover:text-white"
        }
        transition-all whitespace-nowrap`}
    >
      {cat}
    </button>
    </a>
  ))}
</div>


        {/* 🛍️ Products Section */}
        {loading ? (
          <p className="text-center text-brandText mt-6">Loading products...</p>
        ) : products.length === 0 ? (
          <p className="text-center text-brandText mt-6">
            No products found for this category.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center">
            {products.map((ele) => (
              <Tilt
                key={ele._id}
                glareEnable={true}
                glareMaxOpacity={0.3}
                scale={1.05}
                transitionSpeed={300}
                className="w-56"
              >
                <div
                  className="flex flex-col border border-indigo-200 bg-brandGray rounded-2xl shadow-md hover:shadow-[0_0_15px_rgba(59,130,246,0.5)]
                             hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  {/* 🖼️ Image */}
                  <div className="aspect-square rounded-xl overflow-hidden mx-auto bg-gradient-smartmart p-[2px]">
                    <div className="bg-brandDark rounded-xl h-full w-full flex items-center justify-center">
                      <img
                        src={ele.imageUrl}
                        alt={ele.name}
                        className="h-30 w-30 object-contain p-2"
                      />
                    </div>
                  </div>

                  {/* ℹ️ Info */}
                  <div className="flex flex-col px-3 py-4 flex-1 text-center">
                    <h6 className="text-white text-base font-semibold line-clamp-2">
                      {ele.name}
                    </h6>
                    <p className="text-gradient-smartmart font-semibold text-sm mt-1">
                      ₹{ele.price}
                    </p>
                    <p className="text-brandText text-xs mt-1">{ele.category}</p>
                  </div>

                  {/* 🛒 Button */}
                  <div className="px-3 pb-4">
                    <button
                      onClick={() => addToCart(ele._id)}
                      type="button"
                      className="w-full text-white font-medium rounded-full text-sm px-5 py-2.5 
                                 bg-gradient-smartmart hover:opacity-90 focus:ring-4 focus:outline-none focus:ring-blue-300 transition-all"
                    >
                      🛒 Add to Bag
                    </button>
                  </div>
                </div>
              </Tilt>
            ))}
          </div>
        )}
      </div>

      <ToastContainer position="top-center" />
    </>
  );
}

export default Product;
