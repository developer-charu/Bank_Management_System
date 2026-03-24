import {createContext,useState,useEffect,useContext,} from "react";
import { jwtDecode } from "jwt-decode";
import { toast } from "react-toastify";
import axios from "axios";

const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [adminUser,setadminUser]=useState(null)
  const [accountData, setaccountData] = useState();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [linkedAccounts, setLinkedAccounts] = useState([]);
  const [loading, setloading] = useState(true);

  useEffect(() => {
    try {
      const token = localStorage.getItem("accessToken");
      if (token) {
        const userData = jwtDecode(token);
        setIsAuthenticated(true);
        setloading(false);
        if (token && token !== "undefined") {
          setUser(userData);
        }
      } else {
        setloading(false);
        setIsAuthenticated(false);
      } 
    } catch (error) {
      console.error("Invalid user data in localStorage", error);
      localStorage.removeItem("user");
      setIsAuthenticated(false);
    }
  }, []);

  useEffect(() => {
      const fetchAccount = async () => {
        try {
          setloading(false)
          const res = await axios.get(
            `${import.meta.env.VITE_BASE_URL}/account/my-account`,
            { withCredentials: true }
          );
          setaccountData(res.data.accounts);
        } catch (error) {
          console.log(error);
          // toast.error("Please Login to Access");
        }
      };
  
      fetchAccount();
    }, [user]);
        
    useEffect(() => {
      const fetchAlluser = async () => {
        const res=await axios.get(`${import.meta.env.VITE_BASE_URL}/admin/all-users`, { withCredentials: true })
        // console.log(res.data);
        
        setadminUser(res.data)
        
      }
       fetchAlluser()     
    }, []);
    
    useEffect(() => {
    const fetchLinkAccounts = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/link/show/link-account`,
          { withCredentials: true }
        );
       
        setLinkedAccounts(res.data.accounts);
      } catch (err) {
        console.error(err);
      }
    };

    fetchLinkAccounts();
  }, []);

  const Signin = (data) => {
    localStorage.setItem("accessToken", JSON.stringify(data?.token));
    setUser(data);
    setloading(false);
    setIsAuthenticated(true);
  };

    const Signout = async() => {
      try {
        const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/signout`,{},{ withCredentials: true })
        if (res.data.success) {
          toast.success("User Signed out Successfully")
          localStorage.removeItem("accessToken");
          setUser(null)
        }
      } catch (error) {
        console.log(error);
      }
    };

  

  return (
    <AuthContext.Provider
      value={{
        user, Signin, Signout, loading, setloading, isAuthenticated, setIsAuthenticated, accountData,
        setaccountData, adminUser, setadminUser, linkedAccounts, setLinkedAccounts,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => useContext(AuthContext);
