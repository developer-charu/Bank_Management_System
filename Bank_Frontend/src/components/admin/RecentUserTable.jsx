import axios from "axios";
import React, { useEffect, useState } from "react";
import { useAuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const RecentUserTable = () => {

    const { adminUser } = useAuthContext()
    // console.log(adminUser);
    const navigate=useNavigate()
  
    return (
      <div className="bg-white shadow-md rounded-xl p-6 overflow-x-auto">
      <h2 className="text-lg font-semibold mb-4">Recent Users</h2>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b">
            <th className="p-2">User</th>
            <th className="p-2">Email</th>
            <th className="p-2">Role</th>
            <th className="p-2">isActive</th>
          </tr>
        </thead>
        <tbody>
          {adminUser?.user?.length > 0 ? (
            adminUser?.user?.slice(0,3).map((item) => (
              <tr onClick={()=>navigate("/admin/all-user")} key={item._id} className="border-b hover:bg-gray-100">
                <td className="p-2">{item.username}</td>
                <td className="p-2">{item.email}</td>
                <td className={`p-2 ${item.role !== "admin" ? 'text-green-600' : 'text-amber-400'}`}>{item.role}</td>
                <td className={`p-2 ${item.isActive !== true ? 'text-red-600' : 'text-green-600'}`}>{item.isActive===true?"Active":"Deactive"}</td>
              </tr>
            ))
          ):(
              <tr  className="border-b hover:bg-gray-100">
                <td className="p-2">-</td>
                <td className="p-2">-</td>
                <td className="p-2 text-green-600">-</td>
                <td className="p-2">-</td>
              </tr>
          )
          }
            
        </tbody>
      </table>
    </div>
  );
};

export default RecentUserTable;
