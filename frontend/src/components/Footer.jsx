import React from "react";
import shopping from "../shopping.png";

function Footer() {
  return (
    <footer className=" mt-8 bg-gray-900 pt-12 pb-8 px-10 tracking-wide text-white">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

         
          <div>
            <a href="/" className="flex items-center space-x-2">
              <img
                src={shopping} 
                alt="SmartMart Logo"
                className="w-10 h-auto"
              />
              <span className="text-2xl font-semibold text-white">SmartMart NIT</span>
            </a>
            <p className="text-slate-400 mt-3 text-sm">
              Your campus DMart – order smart, pick up faster.
            </p>
          </div>

          {/* --- Social Media --- */}
          <div>
            <h4 className="text-lg mb-4 font-semibold text-white">Follow Us</h4>
            <ul className="flex space-x-6">
              <li>
                <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="fill-blue-600 w-7 h-7 hover:scale-110 transition-transform"
                    viewBox="0 0 49.652 49.652"
                  >
                    <path d="M24.826 0C11.137 0 0 11.137 0 24.826c0 13.688 11.137 24.826 24.826 24.826 13.688 0 24.826-11.138 24.826-24.826C49.652 11.137 38.516 0 24.826 0zM31 25.7h-4.039v14.396h-5.985V25.7h-2.845v-5.088h2.845v-3.291c0-2.357 1.12-6.04 6.04-6.04l4.435.017v4.939h-3.219c-.524 0-1.269.262-1.269 1.386v2.99h4.56z" />
                  </svg>
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-7 h-7 hover:scale-110 transition-transform"
                    viewBox="0 0 152 152"
                  >
                    <defs>
                      <linearGradient id="insta" x1="22.26" x2="129.74" y1="22.26" y2="129.74">
                        <stop offset="0" stopColor="#fae100" />
                        <stop offset=".15" stopColor="#fcb720" />
                        <stop offset=".3" stopColor="#ff7950" />
                        <stop offset=".5" stopColor="#ff1c74" />
                        <stop offset="1" stopColor="#6c1cd1" />
                      </linearGradient>
                    </defs>
                    <rect width="152" height="152" fill="url(#insta)" rx="76" />
                    <g fill="#fff">
                      <path d="M94 36H58a22 22 0 0 0-22 22v36a22 22 0 0 0 22 22h36a22 22 0 0 0 22-22V58a22 22 0 0 0-22-22zm15 54.84A18.16 18.16 0 0 1 90.84 109H61.16A18.16 18.16 0 0 1 43 90.84V61.16A18.16 18.16 0 0 1 61.16 43h29.68A18.16 18.16 0 0 1 109 61.16z" />
                      <circle cx="76" cy="76" r="13.56" />
                      <circle cx="103" cy="49" r="5" />
                    </g>
                  </svg>
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-7 h-7 hover:scale-110 transition-transform"
                    viewBox="0 0 112.196 112.196"
                  >
                    <circle cx="56.098" cy="56.097" r="56.098" fill="#007ab9" />
                    <path
                      fill="#fff"
                      d="M89.616 60.611v23.128H76.207V62.161c0-5.418-1.936-9.118-6.791-9.118-3.705 0-5.906 2.491-6.878 4.903-.353.862-.444 2.059-.444 3.268v22.524h-13.41v-40.33h13.411v5.715c1.782-2.742 4.96-6.662 12.085-6.662 8.822 0 15.436 5.764 15.436 18.149zm-54.96-36.642c-4.587 0-7.588 3.011-7.588 6.967 0 3.872 2.914 6.97 7.412 6.97h.087c4.677 0 7.585-3.098 7.585-6.97-.089-3.956-2.908-6.967-7.496-6.967zm-6.791 59.77H41.27v-40.33H27.865v40.33z"
                    />
                  </svg>
                </a>
              </li>
            </ul>
          </div>

   
          <div>
            <h4 className="text-lg mb-4 font-semibold">Quick Links</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><a href="/products/all" className="hover:text-white">Shop</a></li>
              <li><a href="/comingSoon" className="hover:text-white">Offers & Deals</a></li>
              <li><a href="/myorder" className="hover:text-white">My Orders</a></li>
              <li><a href="/" className="hover:text-white">Contact Us</a></li>
            </ul>
          </div>

        
          <div>
            <h4 className="text-lg mb-4 font-semibold">Information</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><a href="/comingSoon" className="hover:text-white">About SmartMart</a></li>
              <li><a href="/comingSoon" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="/comingSoon" className="hover:text-white">Terms & Conditions</a></li>
              <li><a href="/comingSoon" className="hover:text-white">FAQs</a></li>
              <li><a href="/comingSoon" className="hover:text-white">Support</a></li>
            </ul>
          </div>
        </div>

      
        <p className="text-slate-500 text-sm mt-10 text-center border-t border-gray-700 pt-6">
          © {new Date().getFullYear()} SmartMart NIT — All Rights Reserved | Built with ❤️ by purshottam for ACM
        </p>
      </div>
    </footer>
  );
}

export default Footer;
