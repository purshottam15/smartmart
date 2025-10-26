import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Category from "../components/Category";
import main1 from "../main1.png";
import main2 from "../main2.png";
import main3 from "../main3.jpg";
import Footer from "../components/Footer";
import { getUser } from "../services/api";
import { Link } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser=async()=>{
      const res=await getUser();
      if(!res.status==200){
        navigate('/login');
        return;
      }
      if(res.data.isAdmin){
        navigate('/admin');
        return;
      }
    }
    
    if (!localStorage.getItem("token")) {
      navigate("/login");
    }
    fetchUser();
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-x-hidden">
      
      <Navbar />

   
      <section className="relative ">
        <div
          id="default-carousel"
          className="relative w-full"
          data-carousel="slide"
        >
        
          <div className="relative h-80 sm:h-96 md:h-[500px] overflow-hidden rounded-2xl mx-auto max-w-7xl shadow-2xl">
          
            
            <div className="duration-700 ease-in-out" data-carousel-item>
              <img
                src={main1}
                className="absolute block w-full h-full object-cover brightness-90 hover:brightness-100 transition-all"
                alt="SmartMart Banner 1"
              />
            </div>
           
            <div className="duration-700 ease-in-out" data-carousel-item>
              <img
                src={main2}
                className="absolute block w-full h-full object-cover brightness-90 hover:brightness-100 transition-all"
                alt="SmartMart Banner 2"
              />
            </div>
          
            <div className="duration-700 ease-in-out" data-carousel-item>
              <img
                src={main3}
                className="absolute block w-full h-full object-cover brightness-90 hover:brightness-100 transition-all"
                alt="SmartMart Banner 3"
              />
            </div>
          </div>

         
          <button
            type="button"
            className="absolute top-0 left-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
            data-carousel-prev
          >
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-white/60 transition-all">
              <svg
                className="w-4 h-4 text-white rtl:rotate-180"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 6 10"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 1 1 5l4 4"
                />
              </svg>
            </span>
          </button>

          <button
            type="button"
            className="absolute top-0 right-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
            data-carousel-next
          >
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-white/60 transition-all">
              <svg
                className="w-4 h-4 text-white rtl:rotate-180"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 6 10"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m1 9 4-4-4-4"
                />
              </svg>
            </span>
          </button>
        </div>

       
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center bg-black/40 backdrop-blur-[1px]">
          <h1 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
            Welcome to SmartMart NIT 🛒
          </h1>
          <p className="text-gray-300 mt-3 text-sm sm:text-base">
            Shop smart. Save time. Enjoy your campus shopping.
          </p>
          <Link to='/products/all'>
          <button className="mt-5 px-6 py-2 bg-gradient-to-r from-teal-500 to-blue-500 rounded-lg font-semibold hover:opacity-90 transition-all shadow-md">
            Start Shopping
          </button>
          </Link>
        </div>
      </section>

      {/* Category Section */}
      <section className="mt-20 max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-orange-400 bg-clip-text text-transparent">
            Explore Categories 🌈
          </h2>
          <p className="text-gray-400 mt-2">
            Find everything you need — from snacks to essentials — all in one
            place.
          </p>
        </div>
        <Category />
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto mt-16 px-4">
        <div className="bg-gradient-to-r from-teal-600 to-blue-600 p-8 rounded-2xl flex flex-col md:flex-row justify-between items-center shadow-lg text-white">
          <div>
            <h2 className="text-2xl font-bold">🔥 Special Offer for Students!</h2>
            <p className="text-gray-100 mt-2">
              Get 10% off on all orders this week. Use code <b>NITSMART10</b>
            </p>
          </div>
          <button className="mt-4 md:mt-0 px-6 py-2 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-all">
            Grab Deal →
          </button>
        </div>
      </section>

      
      <div className="mt-20">
        <Footer />
      </div>
    </div>
  );
}

export default Home;
