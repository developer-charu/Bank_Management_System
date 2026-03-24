import { NavLink, useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const navigate=useNavigate()
  const { user } = useAuthContext()
  
  return (
    <>
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div
        className={`
          fixed md:static top-0 left-0 h-full w-64 bg-[#1F4167] text-white
          transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 transition-transform duration-300 ease-in-out
          
        `}
      >
        <div className="p-4 text-xl font-bold border-b border-[#1F4167]">
          MyApp
        </div>

        <nav className="flex flex-col p-4 space-y-2">
          <NavLink
            to={user?.role === "admin" ? "/admin" : "/user"}
            className={({ isActive }) =>
               isActive? "text-amber-500 font-semibold":"hover:bg-[#27507E] p-2 rounded"}
          >
            Dashboard
          </NavLink>

          <NavLink
            to={user?.role === "admin" ? "/admin/all-account" : "/users/all-account"}
            className={({ isActive }) =>
               isActive? "text-amber-500 font-semibold":"hover:bg-[#27507E] p-2 rounded"}
          >
            Accounts
          </NavLink>

         {/* {user?.role === "admin" && ( */}
            <NavLink to={user?.role == "admin" ? "/create-account" : "/user/link-account"}
                className={({ isActive }) =>isActive? "text-amber-500 font-semibold": "hover:bg-[#27507E] p-2 rounded"
              }
              >
                {user?.role=="admin" ? "Create Account" :"Link Account"}
              </NavLink>
            {/* )} */}
          {/* <NavLink to="/" onClick={handleSignout}
            className={({ isActive }) =>
               isActive? "text-amber-500 font-semibold":"hover:bg-blue-700 p-2 rounded"}>
                Transactions
          </NavLink> */}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;