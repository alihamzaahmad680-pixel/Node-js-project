import axios from "axios";
import React, { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Axios } from "axios";

const Users = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:5000/get-users")
      .then((result) => {
        setUsers(result.data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);
  return (
    <div className="flex h-screen bg-gradient-to-r from-blue-400 to-blue-600 justify-center items-center">
      <div className="w-[550px] bg-white rounded-2xl shadow-2xl p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-semibold text-gray-800">Users List</h2>

          <Link
            to="/create"
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm shadow"
          >
            + Add User
          </Link>
        </div>

        {/* Table */}
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100 text-gray-600 text-sm uppercase">
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Age</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr key={index} className="border-t hover:bg-gray-50">
                <td className="p-3">{user.name}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3">{user.age}</td>
                <td className="p-3">
                  <div className="flex justify-center items-center gap-2 whitespace-nowrap">
                    <Link
                      to="/update"
                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs inline-block"
                    >
                      Update
                    </Link>

                    <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs inline-block">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
