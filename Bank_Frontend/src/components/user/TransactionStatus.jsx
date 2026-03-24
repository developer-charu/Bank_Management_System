// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import Sidebar from "../Sidebar";

// const TransactionStatus = () => {
//     const [transactions, setTransactions] = useState([]);
//     const [sidebarOpen, setSidebarOpen] = useState(false);

//   useEffect(() => {
//     const fetchTransactions = async () => {
//       const res = await axios.get(
//         `${import.meta.env.VITE_BASE_URL}/account/transactions/my-status`,
//         { withCredentials: true }
//         );
       
//         setTransactions(res.data.transactions);
//     };

//     fetchTransactions();
//   }, []);


//   return (
//     <div className="flex h-screen bg-gray-100">
//         <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
//       <div className="flex-1 flex flex-col overflow-hidden">
//         <div className="bg-white mt-15 shadow-md rounded-xl p-6 overflow-x-auto">
//         <h2 className="text-xl font-semibold mb-4">My Transactions</h2>
//         <table className="w-full text-left border-collapse">
//           <thead>
//             <tr className="border-b">
//               <th className="py-2">Amount</th>
//               <th className="py-2">Type</th>
//               <th className="py-2">Status</th>
//               <th className="py-2">Date</th>
//             </tr>
//           </thead>
//           <tbody>
//             { transactions.length>0 ?
//             (transactions?.map((txn) => (
//               <tr key={txn._id} className="border-b hover:bg-gray-50">
//                 <td className="py-2">₹{txn.amount}</td>
//                 <td className={`p-2 ${txn.transactionType === "DEPOSIT" ? "text-green-600" :
//                 txn.transactionType === "WITHDRAW" ? "text-red-500" :
//                 txn.transactionType === "TRANSFER" ? "text-blue-500" : "text-gray-600"}`}>{txn.transactionType}</td>
//                 <td className="py-2">
//                   <span
//                     className={`px-3 py-1 rounded-full text-sm font-medium ${txn.status==='COMPLETED'?"text-green-600" : 
//                         txn.status==='PENDING'? 'text-amber-400' : txn.status==='FAILED' ?'text-red-600' : 'text-gray-600'
//                      }`}
//                   >
//                     {txn.status}
//                   </span>
//                 </td>
//                 <td className="py-2">
//                   {new Date(txn.createdAt).toLocaleDateString()}
//                 </td>
//               </tr>
//             ))):(
//                 <tr className="border-b hover:bg-gray-100">
//                     <td className="p-2">-</td>
//                     <td className="p-2">-</td>
//                     <td className="p-2 text-green-600">-</td>
//                     <td className="p-2">-</td>
//                 </tr>
//             )}
//           </tbody>
//         </table>
            
//         </div>

//       </div>
//     </div>
//   );
// };

// export default TransactionStatus;