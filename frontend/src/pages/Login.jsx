import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { loginUser, getUser } from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ email: "", password: "" });

 
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getUser();

        if (res.status !== 200) {
          navigate("/login");
          return;
        }

        if (res.data?.isAdmin) {
          navigate("/admin");
          return;
        }

        navigate("/");
      } catch (error) {
        console.error("User fetch failed:", error);
      }
    };

    if (localStorage.getItem("token")) {
      fetchUser();
    }
  }, [navigate]);


  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user.email || !user.password) {
      toast.error("❗ Please fill in all fields");
      return;
    }

    try {
      const res = await loginUser(user);

      if (res.status === 200) {
        toast.success("✅ Login successful!");
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));

        if (res.data.user.isAdmin) {
          navigate("/admin");
        } else {
          navigate("/");
        }
      } else {
        toast.error(res.data?.message || "❌ Invalid credentials");
      }
    } catch (err) {
      console.error("Login error:", err);
      toast.error("🚨 Login failed! Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-cyan-100 flex items-center justify-center p-4">
      <div className="grid md:grid-cols-2 w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden">
        
      
        <div className="hidden md:flex justify-center items-center bg-gradient-to-br from-indigo-600 via-blue-500 to-cyan-400">
          <img
            src="https://cdn.pixabay.com/photo/2022/11/01/09/52/wife-7561838_1280.png"
            alt="login"
            className="w-3/4 object-contain"
          />
        </div>

        
        <div className="p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 text-center">
            Welcome Back to SmartMart
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={user.email}
              onChange={handleChange}
              className="w-full text-sm text-slate-900 bg-gray-100 px-4 py-3 rounded-xl border border-gray-300 focus:border-indigo-500 outline-none"
            />
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={user.password}
              onChange={handleChange}
              className="w-full text-sm text-slate-900 bg-gray-100 px-4 py-3 rounded-xl border border-gray-300 focus:border-indigo-500 outline-none"
            />

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 hover:opacity-90 text-white py-3 rounded-xl font-medium transition-all"
            >
              Login
            </button>

            <p className="text-center text-sm text-slate-600 mt-2">
              Don’t have an account?{" "}
              <a href="/register" className="text-indigo-600 hover:underline font-medium">
                Register
              </a>
            </p>
          </form>
        </div>
      </div>

      <ToastContainer position="top-center" />
    </div>
  );
}

export default Login;
