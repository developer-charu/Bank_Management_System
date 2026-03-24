import axios from "axios";
import React, { useEffect, useState } from "react";
import { useAuthContext } from "../../context/AuthContext";
import Sidebar from "../Sidebar";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const UserAccountStatus = () => {

        const [sidebarOpen, setSidebarOpen] = useState(false);
            
        const { adminUser } = useAuthContext()
        const [userId, setuserId] = useState();
        const [userAccounts, setUserAccounts] = useState([]);
        const [accountId, setAccountId] = useState();
        const [changestatus, setchangestatus] = useState("");
        const statusOptions = ["ACTIVE", "FROZEN", "CLOSED"];
        
        const navigate=useNavigate()
        
        useEffect(() => {
        if (!userId) {
            setUserAccounts([]);
            return;
        }
    
        const fetchAccounts = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/account/user/${userId}`, { withCredentials: true });
                setUserAccounts(res.data.accounts);
            } catch (error) {
            console.error("Error fetching user accounts:", error);
            }
        };
            fetchAccounts();
            }, [userId]);
    
        useEffect(() => {
            if (!accountId) return;
                const updateAccount = async () => {
                const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/admin/accounts/status/${accountId}`,
                    { status:changestatus}, { withCredentials: true })           
                }
        
                if (changestatus) {
                    updateAccount()
                }
        
            },[changestatus])


    return (
        <div className="flex h-screen bg-gray-100">
              <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
                  <div className="flex-1 flex flex-col overflow-hidden">
                      <div className="bg-white mt-15 shadow-md rounded-xl p-6 overflow-x-auto">
                          <h2 className="text-lg font-semibold mb-4">Change Account Status</h2>
                              <div className="flex flex-col w-full sm:w-1/2">
                                  <label className="font-medium mb-1">Select User</label>
                                  <select value={userId}
                                    onChange={(e) => { setuserId(e.target.value); setAccountId(""); setchangestatus(" ")}}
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
                                <div className="flex flex-col w-full sm:w-1/2 my-3">
                                <label className="mr-2 font-medium">Select Account Status:</label>
              
                              <select value={changestatus} onChange={(e) => setchangestatus(e.target.value)}
                                  className="border p-2 rounded" disabled={!accountId}>
                              <option value="">Select account status</option>
      
                              {statusOptions?.map((status) => (
                                  <option key={status} value={status}>
                                  {status} 
                                  </option>
                              ))}
                              </select>
                              
                                </div>   
                                <button onClick={()=>{navigate("/admin/all-account")
                                    toast.success("Account status changed Successfully")}}
                                    className="mt-4 w-full sm:w-1/2 bg-[#1F4167] hover:bg-[#27507E] text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out disabled:bg-gray-400"
                                >Change</button>                          
                            </div>
                        
                        </div>
              </div>
  );
};

export default UserAccountStatus;
