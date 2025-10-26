import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { registerUser } from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    gender: "",
    rollNo: "",
  });

  const handleChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user.name || !user.email || !user.password) {
      toast.error("❗ Please fill all required fields");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(user.phone)) {
      toast.error("📞 Please enter a valid 10-digit phone number");
      return;
    }

    if (!/^\d{9}$/.test(user.rollNo)) {
      toast.error("Please enter a valid 9-digit Roll Number");
      return;
    }

  if (/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(user.password)) {
    //password is write ,so doing nothing
} else {
    
    toast.error("Password must be at least 8 characters and contain letters and numbers");
    return;
}

    try {
      const res = await registerUser(user);
      if (res.status === 201) {
        toast.success("✅ User registered successfully!");
        setTimeout(() => navigate("/login"), 1000);
      } else if (res.status === 200) {
        toast.error(res.message || "User already exists 😢");
      }
    } catch (error) {
      toast.error("🚨 Registration failed. Try again!");
      console.error("Registration Error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-cyan-100 flex items-center justify-center p-4">
      <div className="grid md:grid-cols-2 w-full max-w-4xl bg-gradient-to-br from-indigo-100 via-white to-cyan-100 rounded-2xl shadow-2xl overflow-hidden">

        {/* Left Image */}
        <div className="hidden md:flex justify-center items-center bg-gradient-to-br from-indigo-600 via-blue-500 to-cyan-400">
          <img
            src="https://cdn.pixabay.com/photo/2022/11/01/09/52/wife-7561838_1280.png"
            alt="register"
            className="w-3/4 object-contain"
          />
        </div>

        {/* Right Form */}
        <div className="p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 text-center">
            Create Your SmartMart Account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {["name","email","password","rollNo","phone","address"].map((field) => (
              <input
                key={field}
                name={field}
                type={field === "password" ? "password" : "text"}
                placeholder={field === "rollNo" ? "Roll Number" : field.charAt(0).toUpperCase() + field.slice(1)}
                value={user[field]}
                onChange={handleChange}
                className="w-full text-sm text-slate-900 bg-gray-100 px-4 py-3 rounded-xl border border-gray-300 focus:border-indigo-500 outline-none"
              />
            ))}

            <select
              name="gender"
              value={user.gender}
              onChange={handleChange}
              className="w-full text-sm text-slate-900 bg-gray-100 px-4 py-3 rounded-xl border border-gray-300 focus:border-indigo-500 outline-none"
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 hover:opacity-90 text-white py-3 rounded-xl font-medium transition-all"
            >
              Create Account
            </button>

            <p className="text-center text-sm text-slate-600 mt-4">
              Already have an account?{" "}
              <a href="/login" className="text-indigo-600 hover:underline font-medium">
                Login
              </a>
            </p>
          </form>
        </div>
      </div>

      <ToastContainer position="top-center" />
    </div>
  );
}

export default Register;
