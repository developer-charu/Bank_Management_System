import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../Sidebar";
import { useAuthContext } from "../../context/AuthContext";

const LinkedAccShow = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const {linkedAccounts}=useAuthContext()

  return (
 <div className="flex h-screen">

  <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

  <div className="flex-1 p-4 sm:p-6 lg:p-8 transition-all duration-300">

    <div className="max-w-7xl mx-auto mb-8 sm:mb-10">
      <h1 className="text-2xl sm:text-3xl font-bold text-white">
        Linked Accounts
      </h1>
      <p className="text-gray-400 mt-1 sm:mt-2 text-sm sm:text-base">
        View and manage your connected bank accounts
      </p>
    </div>

    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">

      {linkedAccounts?.map((acc, i) => (
        <div
          key={i}
          className="relative bg-gradient-to-l bg-[#27507E] from-[#1F4167]  rounded-2xl p-5 sm:p-6 shadow-xl text-white hover:scale-[1.03] transition duration-300"
        >

          <div className="flex justify-between items-start">

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-amber-400 text-black font-bold flex items-center justify-center rounded-full">
                {acc.bankname?.charAt(0)}
              </div>

              <div>
                <h2 className="font-semibold text-base sm:text-lg">
                  {acc.bankname}
                </h2>
                <p className="text-xs sm:text-sm text-gray-200">
                  {acc.accountno}
                </p>
              </div>
            </div>

            <span className="bg-green-400/20 text-green-300 text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-full">
              {acc.status}
            </span>
          </div>

          <div className="mt-6 sm:mt-8">
            <p className="text-xs sm:text-sm text-gray-300">
              Available Balance
            </p>
            <h3 className="text-xl sm:text-2xl font-bold mt-1">
              ₹{acc.balance}
            </h3>
          </div>
        </div>
      ))}

      <div className="flex items-center justify-center border-2 border-dashed border-gray-500 rounded-2xl p-6 sm:p-8 cursor-pointer hover:border-amber-400 hover:bg-white/5 transition">
        <span className="text-gray-400 text-sm sm:text-lg">
          + Add Account
        </span>
      </div>

    </div>
  </div>
</div>
  );
};

export default LinkedAccShow;


    
