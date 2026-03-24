import React from "react";
import { Link } from "react-router-dom";
import TotalUserCard from "./TotalUserCard";

const QuickAdminActions = () => {
  return (
    <div className="bg-white shadow-md rounded-xl p-6">
      <TotalUserCard/>
      <h2 className="text-lg font-semibold mb-4 mt-3">Quick Actions</h2>

      <div className="grid grid-cols-2 gap-4">
        <Link to="/admin/all-user" className="border-2 border-blue-600 text-blue-600 p-3 rounded text-center">
          All Users
        </Link>
        <Link to="/admin/change/user-status" className="border-2 border-blue-600 text-blue-600 p-3 rounded text-center">
          Change User Status
        </Link>
        <Link to="/admin/change/account-status" className=" border-2 border-blue-600 text-blue-600 p-3 rounded text-center">
           Change Account Status
        </Link>
        <Link to="/admin/transactions-history" className=" border-2 border-blue-600 text-blue-600 p-3 rounded text-center">
          User Transaction History
        </Link>
        {/* <Link to="/admin/transactions-status" className=" border-2 border-blue-600 text-blue-600 p-3 rounded text-center">
         User Transaction Status
        </Link> */}
      </div>
    </div>

  );
};

export default QuickAdminActions;


  