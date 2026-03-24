import axios from "axios";
import React, { useEffect, useState } from "react";
import { useAuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import Sidebar from "../Sidebar";

const AccountDetails = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { accountData } = useAuthContext();


  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">
      
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

     
      <div className="flex-1 flex flex-col overflow-auto p-4 md:p-6">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-800">
          My Accounts
        </h2>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
          {accountData && accountData.length > 0 ? (
            accountData.map((account) => (
              <div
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
            <p className="text-gray-500 col-span-full">Loading...</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccountDetails;