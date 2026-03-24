import { useEffect, useState } from "react";
import Sidebar from "../Sidebar";
import BalanceCard from "./BalanceCard";
import QuickActions from "./QuickActions";
import TransactionTable from "./TransactionTable";
import { useAuthContext } from "../../context/AuthContext";
import AccDistribution from "../AccDistribution";

const UserDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const {accountData } = useAuthContext()

  return (
    <div className="flex h-screen bg-gray-100">
      
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="flex-1 flex flex-col overflow-hidden">

        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <h1 className="text-2xl md:text-3xl font-semibold mt-12 ">
            Welcome Back 🖐
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
            <BalanceCard />
            <QuickActions />
            <AccDistribution />
          </div>

          <div className="mt-5">
            {accountData?.map((account) => (
              <div key={account._id}>
                <p>{account.accountType}</p>

                <TransactionTable accountId={account._id} />
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default UserDashboard;