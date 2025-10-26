import React from "react";
import { Link } from "react-router-dom";

function ComingSoon() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white text-center px-4">
      <h1 className="text-5xl sm:text-6xl font-extrabold mb-4">Coming Soon 🚀</h1>
      <p className="text-lg sm:text-xl mb-8 max-w-md">
        We're working hard to bring you something amazing. Stay tuned!
      </p>
      <button className="text-white bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">
    
      <Link to="/" className="text-lg text-white  sm:text-xl mb-8 max-w-md">
        Go to Home
      </Link>
      </button>

   
      <p className="mt-10 text-sm text-gray-100 opacity-80">
        © {new Date().getFullYear()} SmartMart NIT. All rights reserved.
      </p>
    </div>
  );
}

export default ComingSoon;
