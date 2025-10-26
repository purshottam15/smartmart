import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAllUsers } from "../services/api";
import { toast } from "react-toastify";

function AdminUsers() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await getAllUsers();
        setUsers(res.data || []);
      } catch (error) {
        console.error("Error fetching users:", error);
        toast.error("Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-900 text-white">
        Loading Users...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-5 py-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-teal-400 to-cyan-500 bg-clip-text text-transparent">
            All Users
          </h1>
          <Link
            to="/admin"
            className="text-sm px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-all"
          >
            Back to Dashboard
          </Link>
        </div>

        {/* Users Table */}
        <div className="bg-gray-900/60 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-700 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="text-gray-400 border-b border-gray-700">
                <th className="pb-3 px-2">User ID</th>
                <th className="pb-3 px-2">Name</th>
                <th className="pb-3 px-2">Email</th>
                <th className="pb-3 px-2">Phone</th>
                <th className="pb-3 px-2">Gender</th>
                <th className="pb-3 px-2">Address</th>
                <th className="pb-3 px-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-800 hover:bg-gray-800/40 transition-all"
                >
                  <td className="py-3 px-2">{user._id}</td>
                  <td className="py-3 px-2">{user.name}</td>
                  <td className="py-3 px-2">{user.email}</td>
                  <td className="py-3 px-2">{user.phone || "-"}</td>
                  <td className="py-3 px-2">{user.gender || "-"}</td>
                  <td className="py-3 px-2">
                    {user.address ? user.address : "-"}
                  </td>
                 
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="mt-10 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} SmartMart NIT | Built with ❤️ by purshottam
        </div>
      </div>
    </div>
  );
}

export default AdminUsers;
