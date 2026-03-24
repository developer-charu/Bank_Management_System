import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuthContext } from "../../context/AuthContext";
import Sidebar from "../Sidebar";

const TransferMoney = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // const transferOptions = ["ACCOUNT", "PHONE NUMBER"]; 

  // const [transferType, settransferType] = useState("");

    const [data, setData] = useState({
      fromaccountId:"",
      username: "",
      // accountNumber:"",
      amount: "",
      idempotencyKey:""
      
    })
  
    const {accountData}=useAuthContext()
  
    const navigate=useNavigate()
  
    const handler = (e) => {
      setData((prevState) => ({
        ...prevState,
        [e.target.name]:e.target.value
      }))
    }
  
    const submitHandler = async (e) => {
      e.preventDefault()

       const selectedAccount = accountData?.find(
        (acc) => acc._id === data.fromaccountId
        )

      if (!selectedAccount) {
        return toast.error("Please select an account")
      }

      const transferAmount = Number(data.amount)

      if (!transferAmount || transferAmount <= 0) {
        return toast.error("Enter a valid amount")
      }

      if (transferAmount > selectedAccount.balance) {
        return toast.error("Insufficient balance")
      }

       const idempotencyKey = crypto.randomUUID();
  
      try {
        
        const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/transaction/transfer`,
          {
            fromAccountId: data.fromaccountId,
            username: data.username,
            // accountNumber:data.accountNumber,
            amount: Number(data.amount),
            idempotencyKey:idempotencyKey
          },
          { withCredentials: true })
          // console.log(res.data);
          // console.log(transferType);
        toast.success("Money Transfer Successfully!")
        
        setData(
          {
            fromAccountId: "",
            username: "",
            // accountNumber:"",
            amount: "",
          }
        )
          navigate("/user")
        }
        
     catch (error) {
        toast.error(error.response?.data?.message || "Transaction Failed");
        console.log(error);
      }

    }
  return  <div className="flex h-screen bg-gray-100">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden justify-center items-center">
          <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-center text-amber-400 mb-6">Transfer</h2>
            <form onSubmit={submitHandler} className="space-y-4">

                <select value={data.fromaccountId} name="fromaccountId" onChange={handler}>
                  <option value="">Select From Account</option>
                     {accountData?.map((account) => (
                  <option key={account._id} value={account._id}>
                    {account.accountType} - ₹{account.balance}
                </option>
                ))}
                </select>
                
                 <input onChange={handler} name="username" value={data.username}
                
                    type="text" placeholder="Enter the username to transfer "
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
                />
                
                {/* <input onChange={handler} name="accountNumber" value={data.accountNumber}
                    type="text" placeholder="Enter the Account number to transfer "
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
                /> */}
                  
                <input onChange={handler} name="amount" value={data.amount}
                    type="text" placeholder="Enter your Amount"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
                />
                  
                <button className="w-full bg-amber-300 text-white py-2 rounded-lg font-semibold hover:bg-amber-400 active:scale-95 transition duration-300">Submit</button>

            </form>
            </div>
          </div>
    </div>;
};

export default TransferMoney;
