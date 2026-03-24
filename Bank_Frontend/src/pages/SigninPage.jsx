import React, { useContext, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {  useAuthContext } from "../context/AuthContext";
const SigninPage = () => {

    const navigate=useNavigate()

    const context= useAuthContext()

    const [user, setuser] = useState(
        {
            username:"",
            email: "",
            password: "",
        }
    );
    
    const handler = (e) => {
        setuser((prevState) => ({
            ...prevState,
            [e.target.name]:e.target.value
        }))
    }

    const submitHandler = async(e) => {
        e.preventDefault()
        try {
            const response =await axios.post(`${import.meta.env.VITE_BASE_URL}/users/signin`,
            user,
            {withCredentials:true}
        )
        
        if (response.data.success) {
            toast.success('User Signed in Successfully')
            context.Signin({
                ...response.data.user,
                token:response.data.token
            })
           
           if (response.data.user.role === "admin") {
                navigate("/admin");
                } else {
                navigate("/user");
                }
        } else {
            toast.error(response.data.message || "Signin failed")
        }

        setuser(
            {
            username:"",
            email: "",
            password: "",
            }
        )
        } catch (error) {
            toast.error(error.response.data.message)
            navigate("/signup")
        }
        
        
    }
    
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-l bg-[#27507E] from-[#1F4167] px-4">
            <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-center text-amber-400 mb-6">Sign In</h2>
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
                    <button className="w-full bg-[#1F4167] text-white py-2 rounded-lg font-semibold hover:bg-amber-400 active:scale-95 transition duration-300">
                        Sign In</button>

            </form>
            </div>
        </div>
    );
};

export default SigninPage;
