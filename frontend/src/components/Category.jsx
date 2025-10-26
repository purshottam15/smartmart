import React from 'react';
import { useNavigate } from 'react-router-dom';
import Tilt from "react-parallax-tilt";

function Category() {
  const navigate = useNavigate();

  const categories = [
    { name: "Fruits & Vegetables", img: "https://cdn.pixabay.com/photo/2017/01/31/22/11/food-2027645_1280.png", offer: "Fresh & Healthy" },
    { name: "Beverages", img: "https://cdn.pixabay.com/photo/2013/07/13/09/51/drink-156144_1280.png", offer: "Up To 20% OFF" },
    { name: "Snacks", img: "https://cdn.pixabay.com/photo/2018/06/29/08/15/doodle-3505459_1280.png", offer: "Tasty Deals" },
    { name: "Dairy Products", img: "https://cdn.pixabay.com/photo/2021/08/01/22/56/milk-6515491_1280.png", offer: "Fresh Daily" },
    { name: "Personal Care", img: "https://cdn.pixabay.com/photo/2022/03/07/18/43/daily-activities-7054297_1280.png", offer: "Up To 30% OFF" },
    { name: "Household Items", img: "https://cdn.pixabay.com/photo/2014/04/02/10/15/bucket-303265_1280.png", offer: "Best Deals" },
    { name: "Bakery & Breads", img: "https://cdn.pixabay.com/photo/2018/05/02/02/02/bread-3367582_1280.png", offer: "Freshly Baked" },
    { name: "Cereals & Grains", img: "https://cdn.pixabay.com/photo/2023/10/16/12/09/oatmeal-8319100_1280.jpg", offer: "Healthy Start" },
    { name: "Meat & Seafood", img: "https://cdn.pixabay.com/photo/2012/04/13/11/30/steak-31979_1280.png", offer: "Protein Power" },
    { name: "Frozen Foods", img: "https://cdn.pixabay.com/photo/2023/05/30/16/56/food-8029158_1280.png", offer: "Quick & Easy" },
    { name: "Spices & Masalas", img: "https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTA4L3Jhd3BpeGVsb2ZmaWNlMV9waG90b19vZl9mbG9hdGluZ19ncm91cF9vZl9zcGljZXNfbmF0dXJhbF9tb3ZlbV9lNTJlMjI4OS02ODM2LTQyYjAtOTY3OS1lMGUxMmMwMzRiZWQucG5n.png", offer: "Taste Enhancers" },
    { name: "Baby Care", img: "https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/company/2930/applications/66d6a9db5e131399907c7a66/theme/pictures/free/resize-w:360/theme-image-1733471337977.png", offer: "Gentle Essentials" },
  ];

  const searchCategory = (categoryName) => {
    navigate(`/products/${categoryName}`);
  };

  return (
    <div className="py-10 px-6 bg-brandDark text-white">
      <div className="max-w-screen-xl mx-auto">
        <h2 className="text-3xl font-bold mb-10 bg-gradient-smartmart bg-clip-text text-transparent text-center">
          Top Categories
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {categories.map((category, index) => (
            <Tilt
              key={index}
              glareEnable={true}
              glareMaxOpacity={0.3}
              scale={1.05}
              transitionSpeed={300}
              className="cursor-pointer"
            >
              <div
                onClick={() => searchCategory(category.name)}
                className="bg-brandGray border border-gray-700 p-4 rounded-xl shadow-md text-center 
                           hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] hover:-translate-y-1 
                           transition-all duration-300"
              >
                <div className="aspect-square rounded-full overflow-hidden mx-auto bg-gradient-smartmart p-[2px]">
                  <div className="bg-brandDark rounded-full h-full w-full flex items-center justify-center">
                    <img
                      src={category.img}
                      alt={category.name}
                      className="h-30 w-30 object-contain p-2"
                    />
                  </div>
                </div>

                <div className="mt-3">
                  <h4 className="text-white text-sm font-semibold">{category.name}</h4>
                  <p className="text-brandText text-xs">{category.offer}</p>
                </div>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Category;
