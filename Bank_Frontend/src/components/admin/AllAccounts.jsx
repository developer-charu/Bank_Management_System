import React, { useEffect, useState } from "react";
import Sidebar from "../Sidebar";
import { useAuthContext } from "../../context/AuthContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AllAccounts = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { adminUser } = useAuthContext()
  const [userId, setuserId] = useState();
  const [accountData, setaccountData] = useState();
  const [loading, setloading] = useState(false);
  const navigate=useNavigate()
  
  useEffect(() => {
  if (!userId) return;

  const fetchAccount = async () => {
    try {
      setloading(true);
    
      const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/account/user/${userId}`,{ withCredentials: true });

      setaccountData(res.data.accounts); 
      setloading(false)
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
      console.log(error);
    } 
  };

    if (userId) {
      fetchAccount();
    
  }

}, [userId]);
  

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">
          
          <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
    
          <div className="flex-1 flex flex-col overflow-auto p-4 md:p-6">
            <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-800">
              User Accounts
            </h2>
            <div className="flex flex-col w-full sm:w-1/2">
                <label className="font-medium mb-1">Select User</label>
                  <select value={userId} onChange={(e) => {setuserId(e.target.value);}}
                    className="border p-2 rounded">
                    <option value="">Select user</option>
                      {adminUser?.user?.map((user) => (
                      <option key={user._id} value={user._id}>{user.username}</option>))}
                    </select>
                </div>          
            
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 mt-4">
              {accountData && accountData?.length > 0 ? (
                accountData?.map((account) => (
                  <div onClick={()=>navigate("/admin/change/account-status")}
                    key={account._id}
                    className="bg-white border rounded-xl p-5 shadow hover:shadow-lg transition-shadow"
                  >
                    <p className="text-gray-700">
                      <span className="font-semibold my-2">Account Holder's Name:</span>{" "}
                      {account.user.username}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-semibold">Account Number:</span>{" "}
                      {account.accountNumber}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-semibold">Type:</span>{" "}
                      {account.accountType}
                    </p>
                     <p className="text-gray-700">
                      <span className="font-semibold">Status:</span>{" "}
                      {account.status}
                    </p>
                    <p className="text-green-600 font-bold mt-2 text-lg">
                      Balance: ₹{account.balance}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 col-span-full">No User Selected</p>
              )}
            </div>
          </div>
        </div>
  );
};

export default AllAccounts;
