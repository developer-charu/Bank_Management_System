import axios from "axios";
import { useEffect, useState } from "react";
import { useAuthContext } from "../../context/AuthContext";
import { assets } from "../../assets/assets";
import { toast } from "react-toastify";

const BalanceCard = () => {

  const [balance, setBalance] = useState();
  const [accountType, setaccountType] = useState()
  // const [totalaccount,settotalaccount]=useState()
  // const { accountData } = useAuthContext()
  // console.log(accountData);
  

  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/account/balance`, { withCredentials: true })
        setBalance(res.data.account.balance)
        setaccountType(res.data.account.accountType)
        // settotalaccount(res.data?.account.length) 
        
      } catch (err) {
        console.log(err);
        // toast.error("Please Sign to Access")
      }
    }

    fetchBalance()
  }, []);
  
 
  return (
    <div className="bg-white shadow-md rounded-xl p-4 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4">
      <div className="text-center sm:text-left">
        {/* <h2 className="text-base sm:text-lg font-semibold">
           Total accounts: {totalaccount}
        </h2> */}

            <h2 className="text-base sm:text-lg font-semibold my-5">
              Balance in {accountType}:
            </h2>

            <p className="text-2xl sm:text-3xl font-bold text-green-600 mt-2 sm:mt-4">
              ₹{balance ? balance : 0}
            </p>

         
      </div>

      <img src={assets.balance} alt="user" className="w-32 sm:w-20 md:w-24 object-contain"/>
      </div>
  );
};

export default BalanceCard;