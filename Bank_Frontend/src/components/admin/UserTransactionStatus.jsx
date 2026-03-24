import axios from "axios";
import React, { useEffect, useState } from "react";
import Sidebar from "../Sidebar";
import { toast } from "react-toastify";
import { useAuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const UserTransactionsStatus = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

 const { adminUser } = useAuthContext()
    const [transaction, settransaction] = useState([]);
    const [userId, setuserId] = useState();
    const [userAccounts, setUserAccounts] = useState([]);
    const [accountId, setAccountId] = useState();
    
    useEffect(() => {
    if (!userId) {
        setUserAccounts([]);
        return;
    }

    const fetchAccounts = async () => {
        try {
        const res = await axios.get(
            `${import.meta.env.VITE_BASE_URL}/account/user/${userId}`,
            { withCredentials: true }
        );

        setUserAccounts(res.data.accounts);
        } catch (error) {
        console.error("Error fetching user accounts:", error);
        }
    };

        fetchAccounts();
        }, [userId]);

    useEffect(() => {
        if (!accountId) return;
            const getTransaction = async () => {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/admin/transaction/${accountId}`,{ withCredentials: true })           
                // console.log(res.data.transaction);
                settransaction(res.data.transactions)
                
            }
    
            if (accountId) {
                getTransaction()
            }
    
        },[accountId])


  return (
     <div className="flex h-screen bg-gray-100">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <div className="bg-white mt-15 shadow-md rounded-xl p-6 overflow-x-auto">
                    <h2 className="text-lg font-semibold mb-4">User Transaction </h2>
                        <div className="flex flex-col w-full sm:w-1/2">
                            <label className="font-medium mb-1">Select User</label>
                            <select value={userId}
                                onChange={(e) => {setuserId(e.target.value); setAccountId(""); settransaction([]);}}
                                className="border p-2 rounded">
                                <option value="">Select user</option>
                                {adminUser?.user?.map((user) => (
                                <option key={user._id} value={user._id}>{user.username}</option>))}
                            </select>
                            </div>
                        <div className="flex flex-col w-full sm:w-1/2 my-3">
                          <label className="mr-2 font-medium">Select Account:</label>
        
                        <select value={accountId} onChange={(e) => setAccountId(e.target.value)}
                            className="border p-2 rounded" disabled={!userId}>
                        <option value="">Select account</option>

                        {userAccounts?.map((account) => (
                            <option key={account._id} value={account._id}>
                            {account.accountType} 
                            </option>
                        ))}
                        </select>
                          </div>
                    <table className="w-full text-left border-collapse">
                        <thead>
                           <tr className="border-b">
                               <th className="py-2">Amount</th>
                                <th className="py-2">Type</th>
                                <th className="py-2">Status</th>
                                <th className="py-2">Date</th>
                           </tr>
                          </thead>
                        <tbody>
                            {transaction?.length > 0 ? (
                                transaction?.map((item) => (
                                 <tr key={item._id} className="border-b hover:bg-gray-50">
                <td className="py-2">₹{item.amount}</td>
                <td className={`p-2 ${item.transactionType === "DEPOSIT" ? "text-green-600" :
                item.transactionType === "WITHDRAW" ? "text-red-500" :
                item.transactionType === "TRANSFER" ? "text-blue-500" : "text-gray-600"}`}>{item.transactionType}</td>
                <td className="py-2">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${item.status==='COMPLETED'?"text-green-600" : 
                        item.status==='PENDING'? 'text-amber-400' : item.status==='FAILED' ?'text-red-600' : 'text-gray-600'
                     }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="py-2">
                  {new Date(item.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))):(
                <tr className="border-b hover:bg-gray-100">
                    <td className="p-2">-</td>
                    <td className="p-2">-</td>
                    <td className="p-2 text-green-600">-</td>
                    <td className="p-2">-</td>
                </tr>
            )}
                          </tbody>
                          </table>
                      </div>
                  
                  </div>
        </div>
  );
};

export default UserTransactionsStatus;