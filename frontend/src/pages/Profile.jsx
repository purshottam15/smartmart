import React, { useEffect, useState } from "react";
import { getUser, updateUser } from "../services/api";
import Navbar from "../components/Navbar";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Tilt from "react-parallax-tilt";

function Profile() {
  const [user, setUser] = useState({
    name: "",
    address: "",
    rollNo: "",
    phone: "",
    email: "",
    gender: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getUser();
        if (res.status === 200) setUser(res.data);
      } catch (error) {
        console.error("Error fetching user:", error);
        toast.error("There is some error");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      const res = await updateUser(user);
      if (res.status === 200) {
        toast.success("✅ Profile Updated!");
      }
    } catch (error) {
      console.error("Error updating user:", error);
      toast.error("Unable to update");
    }
  };

  if (loading) {
    return <div className="text-center mt-20 text-lg text-white">Loading profile...</div>;
  }

  return (
    <div className="bg-brandDark min-h-screen text-white">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-700 via-blue-600 to-cyan-500 min-h-[180px] flex items-center justify-center sm:p-6 p-4">
        <h1 className="sm:text-3xl text-2xl font-bold text-white">My Profile</h1>
      </div>

      {/* Form Card */}
      <div className="mx-4 -mt-20 mb-10">
      
          <form className="max-w-4xl mx-auto bg-brandGray p-8 rounded-2xl shadow-lg">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="text-white text-sm font-medium mb-2 block">Name</label>
                <input
                  name="name"
                  type="text"
                  value={user.name}
                  onChange={handleChange}
                  className="bg-brandDark/50 focus:bg-transparent w-full text-black text-sm px-4 py-2.5 rounded-md border border-gray-600 focus:border-cyan-400 outline-0"
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Roll Number</label>
                <input
                  name="rollNo"
                  type="text"
                  value={user.rollNo}
                  onChange={handleChange}
                  className="bg-brandDark/50 focus:bg-transparent w-full text-black text-sm px-4 py-2.5 rounded-md border border-gray-600 focus:border-cyan-400 outline-0"
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Email</label>
                <input
                  name="email"
                  type="email"
                  value={user.email}
                  disabled
                  className="bg-brandDark/50 w-full text-black text-sm px-4 py-2.5 rounded-md border border-gray-600 cursor-not-allowed outline-0"
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Phone</label>
                <input
                  name="phone"
                  type="text"
                  value={user.phone}
                  onChange={handleChange}
                  className="bg-brandDark/50 focus:bg-transparent w-full text-black text-sm px-4 py-2.5 rounded-md border border-gray-600 focus:border-cyan-400 outline-0"
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Gender</label>
                <select
                  name="gender"
                  value={user.gender}
                  onChange={handleChange}
                  className="bg-brandDark/50 focus:bg-transparent w-full text-black text-sm px-4 py-2.5 rounded-md border border-gray-600 focus:border-cyan-400 outline-0"
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="text-white text-sm font-medium mb-2 block">Address</label>
                <textarea
                  name="address"
                  rows="3"
                  value={user.address}
                  onChange={handleChange}
                  className="bg-brandDark/50 focus:bg-transparent w-full text-black text-sm px-4 py-2.5 rounded-md border border-gray-600 focus:border-cyan-400 outline-0"
                ></textarea>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleUpdate}
                className="w-full py-2.5 px-5 text-sm font-medium rounded-full bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 hover:opacity-90 transition-all"
              >
                Update Profile
              </button>
            </div>
          </form>
       
      </div>

      <ToastContainer position="top-center" />
    </div>
  );
}

export default Profile;
