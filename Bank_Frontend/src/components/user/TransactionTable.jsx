import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const TransactionTable = ({accountId}) => {
  const [transaction, settransaction] = useState([])

  const navigate = useNavigate()
  
 useEffect(() => {
   const fetchTransaction = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/account/transaction/${accountId}`,
        { withCredentials: true }
      );

      // console.log("DATA:", res.data);
      settransaction(res.data?.transaction);

    } catch (err) {
      console.error("ERROR:", err.response?.data || err.message);
    }
  };

  if (accountId) {
    fetchTransaction();
  }
}, [accountId]);
  
    // console.log(transaction);


  return (
    <div className="bg-white shadow-md rounded-xl p-6 overflow-x-auto">
      <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b">
            <th className="p-2">From</th>
             <th className="p-2">To</th>
            <th className="p-2">Type</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {transaction?.length > 0 ? (
            transaction?.slice(0, 1).map((item) => (
              <tr onClick={()=>navigate("/transactions-history")} key={item._id} className="border-b hover:bg-gray-100">
                <td className="p-2">{item.fromAccount?.user?.username}</td>
                <td className="p-2">{item.toAccount?.user?.username}</td>
                <td className="p-2">{item.transactionType}</td>
                <td className={`p-2 ${item.transactionType === "DEPOSIT" ? "text-green-600" : item.transactionType === "WITHDRAW" ? "text-red-500" :
                    item.transactionType === "TRANSFER" ? "text-blue-500" : "text-gray-600"}`}>₹{item.amount}</td>
                <td className="p-2">{item.status}</td>
              </tr>
            ))
          ):(
              <tr  className="border-b hover:bg-gray-100">
                <td className="p-2">-</td>
                <td className="p-2">-</td>
                <td className="p-2 text-green-600">-</td>
                <td className="p-2">-</td>
              </tr>
          )
          }
            
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;