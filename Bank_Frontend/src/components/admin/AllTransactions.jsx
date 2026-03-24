import React, { useEffect, useState } from "react";
import Sidebar from "../Sidebar";
import axios from "axios";
import { useAuthContext } from "../../context/AuthContext";

const AllTransactions = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
        
    const { adminUser } = useAuthContext()
    const [history, sethistory] = useState([]);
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
            const getHistory = async () => {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/account/all-transaction/history/${accountId}`,
                    { withCredentials: true })           
                // console.log(res.data.transaction);
                sethistory(res.data.transaction)
                
            }
    
            if (accountId) {
                getHistory()
            }
    
        },[accountId])

    return (
      <div className="flex h-screen bg-gray-100">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <div className="bg-white mt-15 shadow-md rounded-xl p-6 overflow-x-auto">
                    <h2 className="text-lg font-semibold mb-4">Transaction History</h2>
                        <div className="flex flex-col w-full sm:w-1/2">
                            <label className="font-medium mb-1">Select User</label>
                            <select value={userId}
                                onChange={(e) => {setuserId(e.target.value); setAccountId(""); sethistory([]);}}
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
                              <th className="p-2">From</th>
                              <th className="p-2">To</th>
                              <th className="p-2">Type</th>
                              <th className="p-2">Amount</th>
                              <th className="p-2">Status</th>
                              <th className="p-2">Date</th>
                           </tr>
                          </thead>
                        <tbody>
                            {history?.length > 0 ? (
                                history?.map((item) => (
                                <tr key={item._id} className="border-b hover:bg-gray-100">
                                    <td className="p-2">{item.fromAccount?.user?.username}</td>
                                    <td className="p-2">{item.toAccount?.user?.username}</td>
                                    <td className="p-2">{item.transactionType}</td>
                                        <td className={`p-2 ${item.transactionType === "DEPOSIT" ? "text-green-600" :
                                        item.transactionType === "WITHDRAW" ? "text-red-500" :
                                        item.transactionType === "TRANSFER" ? "text-blue-500" : "text-gray-600"}`}
                                        >₹{item.amount}</td>
                                        <td className="p-2">{item.status}</td>
                                        <td className="py-2">
                                            {new Date(item.createdAt).toLocaleDateString()}
                                        </td>
                                  </tr>
                                      ))
                                  ):(
                                   <tr className="border-b hover:bg-gray-100">
                                    <td className="p-2">-</td>
                                    <td className="p-2">-</td>
                                    <td className="p-2 text-green-600">-</td>
                                    <td className="p-2">-</td>
                                    <td className="p-2">-</td>
                                  </tr>
                                  )
                              }
                          </tbody>
                          </table>
                      </div>
                  
                  </div>
        </div>
  );
};

export default AllTransactions;
