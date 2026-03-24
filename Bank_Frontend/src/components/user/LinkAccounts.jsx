import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const LinkAccounts = () => {

  const navigate=useNavigate()

  const [formData, setformData] = useState({
      bankname:"",
      accountno:"",
      ifsccode:"",
      balance: "",
      accountholder:"",
      accountType:"",
  });
  
  const handler = (e) => {
    setformData((prevState) => ({
      ...prevState,
      [e.target.name]:e.target.value
    }))
  }

  const submitHandler = async(e) => {
    e.preventDefault()
    try {
      const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/link/link-account`, formData, { withCredentials: true })
      if (res.data.success) {
        toast.success('User Account Linked successfully!')
        navigate('/user')
        } else{
          toast.error(res.data.message)
        }
      setformData({
          bankname:"",
          accountno:"",
          ifsccode:"",
          balance: "",
          accountholder:"",
          accountType:"",
        }
          
        )

    } catch (error) {
      console.log(error);
      
    }

  }



  return (
     <div className="min-h-screen flex items-center justify-center bg-[#1F4167] px-4">
            <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-center text-amber-400 mb-6">Link an Account</h2>
            <form onSubmit={submitHandler} className="space-y-4">
                <input onChange={handler} name="bankname" value={formData.bankname}
                    type="text" placeholder="Enter your Bank Name"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
                />
                <input onChange={handler} name="accountno" value={formData.accountno}
                    type="text" placeholder="Enter your Account Number"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
                />
                <input onChange={handler} name="accountType" value={formData.accountType}
                    type="text" placeholder="Enter your Account Type"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
                    />
                    <input onChange={handler} name="ifsccode" value={formData.ifsccode}
                    type="phone" placeholder="Enter your Balance"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
                />
                    <input onChange={handler} name="accountholder" value={formData.accountholder}
                    type="phone" placeholder="Enter your Account Holder"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
                />

                <input onChange={handler} name="balance" value={formData.balance}
                    type="phone" placeholder="Enter your Balance"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
                />

          
                <button className="w-full bg-amber-300 text-white py-2 rounded-lg font-semibold hover:bg-amber-400 active:scale-95 transition duration-300">Submit</button>

            </form>
            </div>
        </div>
  );
};

export default LinkAccounts;
