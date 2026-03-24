import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios"
import { toast } from "react-toastify";

const SignupPage = () => {

    const navigate=useNavigate()

    const [user, setuser] = useState(
        {
            username:"",
            email: "",
            password: "",
            role:"",
        }
    );
    
    const handler = (e) => {
        setuser((prevState) => ({
            ...prevState,
            [e.target.name]:e.target.value
        }))
    }

    const submitHandler = async (e) => {
        try {
             e.preventDefault()
        // console.log(user);
        const response =await axios.post(`${import.meta.env.VITE_BASE_URL}/users/signup`,user,
            { withCredentials: true }
        )
        
        if (response.data.success) {
            toast.success('User Signed up successfully!')
            navigate('/signin')
        } else{
            toast.error(response.data.message)
        }

        setuser({
            username:"",
            email: "",
            password: "",
            role:"",
        })
        
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
            console.log(error);
            
        }
        
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-l bg-[#27507E] from-[#1F4167] px-4">
            <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-center text-amber-400 mb-6">Sign Up</h2>
            <form onSubmit={submitHandler} className="space-y-4">
                <input onChange={handler} name="username" value={user.username}
                    type="text" placeholder="Enter your Name"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
                />
                <input onChange={handler} name="email" value={user.email}
                    type="email" placeholder="Enter your Email"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
                />
                <input onChange={handler} name="password" value={user.password}
                    type="text" placeholder="Enter your Password"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
                    />
                    {/* <input onChange={handler} name="phone" value={user.phone}
                    type="phone" placeholder="Enter your Phone Number"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
                /> */}
                    <select name="role" value={user.role} onChange={handler} className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none
                         focus:ring-2 focus:ring-gray-300 transition 
                         ">
                    <option value="" >Select role</option>
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                </select>
                    <button className="w-full bg-[#1F4167] text-white mb-3 py-2 rounded-lg font-semibold hover:bg-amber-400 active:scale-95 transition duration-300">
                        Sign up</button>

            </form>
            <span className="text-[#A9A7A7]">Already have an Account?<Link to="/signin" className="text-blue-600 ml-1">Sign In</Link> </span>
            </div>


        </div>
    );
};

export default SignupPage;
