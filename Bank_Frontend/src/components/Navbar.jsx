import React, {  useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { LuMenu,LuX } from "react-icons/lu";
import { useAuthContext } from "../context/AuthContext";
import { assets } from "../assets/assets";

const Navbar = () => {

  const navigate=useNavigate()
  const [toggle, settoggle] = useState(false);
  
  const { user, Signout } = useAuthContext()
 
  const handleSignout = () => {
      Signout()
      navigate('/')
  }

  return (
    <div className="w-full bg-[#FFB900] fixed top-0 z-50  shadow-md ">
      <div className="h-[8vh] flex justify-between items-center px-4">
          <div className="flex justify-center items-center gap-2 sm:gap-3 md:gap-4">
            <img className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain" src={assets.banklogo} alt="" />
            <h1 onClick={()=>navigate('/')} className="font-bold text-lg sm:text-xl md:text-2xl text-[#1F4167]">FINBANK</h1>
        </div>
        
          <div className="hidden md:flex gap-4 items-center text-white">       
            <Link to="/" className="hover:text-[#1F4167] hover:border-b-2">Home</Link>
            <Link to="/about" className="hover:text-[#1F4167] hover:border-b-2">About</Link>
            <Link to="/help" className="hover:text-[#1F4167] hover:border-b-2">Help</Link>                          
          {
            !user ? (
              <>
              <button onClick={()=>navigate('/signup')}
              className="py-1 px-3 rounded-md border-2 border-white text-white active:scale-95 hover:bg-[#1F4167] ">
                Sign Up
            </button>
            <button onClick={() => navigate('/signin')}
              className="py-1 px-3 rounded-md border-2 border-white text-white active:scale-95 hover:bg-[#1F4167]">
                Sign In
              </button>           
               </>
            ) : (
                <>
                  <div onClick={() => navigate(user?.role === "admin" ? "/admin" : "/user")}
                    className="w-10 h-10 bg-amber-500 active:scale-95 hover:bg-[#1F4167] text-white rounded-full flex justify-center items-center">
                    <h2>{(user?.username && user.username.length > 0? user.username[0]: "U").toUpperCase()}</h2>
                  </div>
                   <button onClick={handleSignout}
                      className="py-1 px-3 rounded-lg border-2 border-white text-white active:scale-95 hover:bg-[#1F4167]">
                      Sign Out
                      </button>
                </>
              
              )
          }
            
          </div>  
            
           <div className="relative md:hidden">
            {toggle ? (
            <>
              <LuX size={26}  onClick={() => settoggle(false)} className="text-white cursor-pointer"/>
            <div className="absolute right-0 mt-3 w-40 bg-white text-black rounded-lg shadow-lg flex flex-col p-3 gap-3">
              <ul>
                <li>
                  <NavLink to="/"
                  className={({ isActive }) =>isActive? "text-amber-500 font-semibold":"hover:text-amber-500"}>
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/signup"
                    className={({ isActive }) =>
                    isActive? "text-amber-500 font-semibold":"hover:text-amber-500"}>
                    Sign Up
                  </NavLink>
              </li>
              <li>
                  <NavLink to="/signin"
                    className={({ isActive }) =>
                    isActive? "text-amber-500 font-semibold":"hover:text-amber-500"}>
                    Sign In
                  </NavLink>
              </li>
              <li>
                <NavLink to="/create-account"
                  className={({ isActive }) =>
                  isActive? "text-amber-500 font-semibold":"hover:text-amber-500"}>
                  Create Account
                </NavLink>
                </li>
                 <li>
                <NavLink to="/" onClick={handleSignout}
                  className={({ isActive }) =>
                  isActive? "text-amber-500 font-semibold":"hover:text-amber-500"}>
                  Sign Out
                </NavLink>
                </li>
              </ul>
          
            </div>
            </>
          ) : (
              user?(
              <div className="flex gap-2 items-center">
                 <div onClick={()=>{navigate('/user')}} className="w-10 h-10 bg-amber-500 active:scale-95 hover:bg-[#1F4167] text-white rounded-full flex justify-center items-center">
                    <h2>{(user?.username && user.username.length > 0? user.username[0]: "U").toUpperCase()}</h2>
                  </div>
                <LuMenu size={26} onClick={() => settoggle(true)} className="text-white cursor-pointer" />
              </div>
             
              ) : (<div>
                  <LuMenu size={26} onClick={() => settoggle(true)} className="text-white cursor-pointer" />
              </div>))}
          </div>            
          
      </div>
    </div>
  );
};

export default Navbar;
