import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios"
import { toast } from "react-toastify";
import { useContext } from "react";
import { useAuthContext }  from "../../context/AuthContext";

const CreateAccount = () => {

    const navigate=useNavigate()
    const [accountDetails, setaccountDetails] = useState(
        {
            username:"",
            accountType: "",
            currency: "",    
        }
    );
    const { adminUser } = useAuthContext()
    
    const handler = (e) => {
        setaccountDetails((prevState) => ({
            ...prevState,
            [e.target.name]:e.target.value
        }))
    }

    const submitHandler = async (e) => {
        e.preventDefault()
        try {
          const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/account/create-account`,
            accountDetails ,
                { withCredentials: true }
            )
        
            if (response.data.success) {
                toast.success('Account Created successfully!')
            
            } else {
                toast.error(response.data.message)
            }

            setaccountDetails({
                username: "",
                accountType: "",
                currency: "",
            })

            navigate("/admin")
        }catch (error) {
            toast.error(error.message)
            console.log(error);
            
        }   
    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-l bg-[#27507E] from-[#1F4167]  px-4">
      <div className="w-full max-w-lg bg-white shadow-xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-amber-400 mb-8">
          Create Account
        </h2>

        <form onSubmit={submitHandler} className="flex flex-col space-y-6">
          {/* <select
            value={accountDetails.username}
            name="username"
            onChange={handler}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          >
            <option value="">Select User</option>
            {adminUser?.user.map((user) => (
              <option key={user._id} value={user._id}>
                {user.username}
              </option>
            ))}
          </select> */}

             <input type="text" name="username" value={accountDetails.username}
            onChange={handler}
            placeholder="Enter Username"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
            
          <select
            value={accountDetails.accountType}
            name="accountType"onChange={handler}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          >
            <option value="">Select Account Type</option>
            <option value="SAVINGS">SAVINGS</option>
            <option value="CURRENT">CURRENT</option>
          </select>

          
          <input type="text" name="currency" value={accountDetails.currency}
            onChange={handler}
            placeholder="Enter Currency (e.g., INR)"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />

          <button
            type="submit"
            className="w-full bg-[#1F4167] text-white font-semibold py-3 rounded-lg hover:bg-amber-400 active:scale-95 transition duration-300"
            >Create Account</button>
          </form>
      </div>
    </div>
    );
};

export default CreateAccount;

