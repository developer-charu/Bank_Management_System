import React, { useEffect, useState } from "react";
import Sidebar from "../Sidebar";
import { useAuthContext } from "../../context/AuthContext";
import GetAllUsers from "./GetAllUsers";
import RecentUserTable from "./RecentUserTable";
import QuickAdminActions from "./QuickAdminActions";
import TotalUserCard from "./TotalUserCard";
import { Doughnut } from "react-chartjs-2";
import AccDistribution from "../AccDistribution";
import axios from "axios";
import { toast } from "react-toastify";

const AdminDashboard = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [accounts, setaccounts] = useState([]);
  const [linkedAccounts,setlinkedAccounts]=useState()
   useEffect(() => {
  // if (!userId) return;

  const fetchAllAccount = async () => {
    try {
      // setloading(true);
    
      const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/admin/all-account`,{ withCredentials: true });
      setaccounts(res.data.accounts); 
      setlinkedAccounts(res.data.linkaccounts)
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
      console.log(error);
    } 
  };
      fetchAllAccount();

}, []);


  const savings = accounts?.filter(a => a.accountType === "SAVINGS").length;
  const current = accounts?.filter(a => a.accountType === "CURRENT").length;
  const linked = linkedAccounts?.length;

  const data = {
    labels: ["Savings", "Current", "Linked"],
    datasets: [
      {
        data: [savings, current, linked],
        backgroundColor: ["#FFB900", "#1F4167", "#94a3b8"],
        cutout: "65%"
      }
    ]
  };
   const options = {
    plugins: {
      legend: {
        position: "bottom"
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            let total = context.dataset.data.reduce((a, b) => a + b, 0);
            let value = context.raw;
            let percentage = ((value / total) * 100).toFixed(1);
            return `${context.label}: ${value} (${percentage}%)`;
            }
        }
      }
    }
  };

   return (
      <div className="flex h-screen bg-gray-100">
        
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
  
        <div className="flex-1 flex flex-col overflow-hidden">
  
          <main className="flex-1 overflow-y-auto p-4 md:p-6">
            <h1 className="text-2xl md:text-3xl font-bold mb-6">
              Admin Dashboard
            </h1>
  
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 mb-2 gap-4 sm:gap-6">
              <QuickAdminActions/>
               <div className="bg-white p-5 rounded-xl shadow-md">
                <h2 className="font-semibold mb-4">Accounts Overview</h2>
                <Doughnut data={data} options={options} />
                </div>
             </div>

            <div className="mt-8">
              <RecentUserTable />
            </div>
          </main>
        </div>
      </div>
    );
};

export default AdminDashboard;
