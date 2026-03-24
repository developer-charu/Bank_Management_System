import React, { useEffect, useState } from "react";
import Sidebar from "../Sidebar";
import { useAuthContext } from "../../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ToggleUserStatus = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const { adminUser } = useAuthContext()
    const [userId, setuserId] = useState();
    const [isActive, setisActive] = useState();
    const [loading, setLoading] = useState(false);
    
    const navigate=useNavigate()

    useEffect(() => {
        if (!userId) return;

        const selectedUser = adminUser?.user?.find(
            (user) => user._id === userId
        );

        if (selectedUser) {
            setisActive(selectedUser.isActive);
        }
        }, [userId, adminUser]);
    
    const handleToggle = async () => {
        try {
            setLoading(true);

            const res = await axios.post(
            `${import.meta.env.VITE_BASE_URL}/admin/user/status/${userId}`,{ isActive: !isActive },{ withCredentials: true });
            setisActive(!isActive);
            setLoading(false)
            navigate("/admin")
        } catch (error) {
            console.error(error);
           toast.error(error.message)
        }
};

return (
    <div className="flex h-screen bg-gray-100">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <div className="bg-white mt-15 shadow-md rounded-xl p-6 overflow-x-auto">
                    <h2 className="text-lg font-semibold mb-4">Change User Status</h2>
                        <div className="flex flex-col w-full sm:w-1/2">
                            <label className="font-medium mb-1">Select User</label>
                            <select value={userId}
                                onChange={(e) => {setuserId(e.target.value);}}
                                className="border p-2 rounded">
                                <option value="">Select user</option>
                                {adminUser?.user?.map((user) => (
                                <option key={user._id} value={user._id}>{user.username}</option>))}
                            </select>
                            </div>
                            {userId && (
                            <div className="mt-6 flex items-center gap-4">
                                <span className="font-medium">
                                {isActive ? "Active" : "Deactive"}
                                </span>

                        <button
                        onClick={handleToggle}
                        disabled={loading}
                        className={`relative inline-flex h-6 w-12 items-center rounded-full 
                        ${isActive ? "bg-amber-400" : "bg-gray-400"}`}>
                        <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                            isActive ? "translate-x-6" : "translate-x-1"
                            }`}
                        />
                        </button>
                    </div>
                    )}
                   
                      </div>
                  
                  </div>
        </div>
        
    );
};

export default ToggleUserStatus;
